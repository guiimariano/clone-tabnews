// GERADO por financas-casal/scripts/sync-webhook.mjs — não edite aqui.
// A fonte e os testes ficam no projeto privado financas-casal.
// /financas — Início. Renderizado no servidor: os dados nunca chegam ao
// cliente sem o cookie de sessão válido.
//
// Responde, nesta ordem, o que um app de banco responde ao abrir:
//   1. quanto dinheiro há em conta hoje, e para que serve cada conta;
//   2. o que vai sair e entrar nos próximos dias, com o saldo depois de
//      cada passo (o "extrato do futuro");
//   3. as faturas dos cartões: a fechada a pagar e a aberta;
//   4. como está o mês: gasto contra o planejado, sem percentuais que
//      assustam no meio do mês;
//   5. análise (para onde foi, ritmo, últimas transações).
import Link from 'next/link';
import { useRouter } from 'next/router';
import { autenticado } from '../lib/financas/auth.js';
import { dashboard, mesValido } from '../lib/financas/dados.js';
import {
  Layout, Portao, SeletorMes, brl, brl0, pct, rotuloMes, mesLongo, dataCurta, estado,
} from '../components/financas/base.js';
import { Rosca, fatiasPorGrupo, Acumulado } from '../components/financas/graficos.js';

const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const diasAte = (de, ate) => Math.round((Date.parse(ate) - Date.parse(de)) / 86400000);
const semana = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
function quando(iso, hoje) {
  const n = diasAte(hoje, iso);
  if (n === 0) return 'Hoje';
  if (n === 1) return 'Amanhã';
  return `${SEM[semana(iso)]}, ${dataCurta(iso)}`;
}
const emDias = (iso, hoje) => {
  const n = diasAte(hoje, iso);
  return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n < 0 ? `há ${-n} dias` : `em ${n} dias`;
};
const reais = (v) => `R$ ${brl(v)}`;

// Papel de cada conta corrente, na língua de quem usa
const CONTAS = {
  santander_cc: { nome: 'Santander', papel: 'Conta do dia a dia. Os salários entram aqui.' },
  outra_conta: { nome: 'Bradesco', papel: 'Separado para a fatura do cartão Bradesco.' },
  caixa_cc: { nome: 'Caixa', papel: 'Separado para a parcela do apartamento.' },
};
const CARTAO = { bradesco_cartao: 'Cartão Bradesco', santander_cartao: 'Cartão Santander' };

export default function Inicio({ ok, erro, d }) {
  const router = useRouter();
  if (!ok) return <Portao erro={erro} />;

  const { mes, mesAtual, hoje, diasMes, plano, agenda: ag } = d;
  const hojeIso = ag.hoje;
  const corrente = mes === mesAtual;
  const ateDia = corrente ? hoje : mes > mesAtual ? 0 : diasMes;

  /* ---------------------------------------------- 1. dinheiro em conta */
  const bancos = d.contas.filter((c) => c.tipo === 'BANK' && CONTAS[c.slug])
    .sort((a, b) => Object.keys(CONTAS).indexOf(a.slug) - Object.keys(CONTAS).indexOf(b.slug));
  const emConta = bancos.reduce((a, c) => a + (c.saldo ?? 0), 0);
  const atualizado = d.contas.map((c) => c.saldo_em).filter(Boolean).sort().at(-1);

  // a conta separada cobre o que vem? (Caixa: parcela; Bradesco: fatura)
  const cobertura = (slug) => {
    if (slug === 'caixa_cc' && d.caixa) {
      const prox = d.caixa.proximos[0];
      if (d.caixa.etapas.length) {
        const e = d.caixa.etapas[0];
        return { ok: false, texto: `Faltam ${reais(e.valor)} para ${e.nome.toLowerCase()} de ${dataCurta(e.ate)}. Mande do Santander até ${dataCurta(e.ate)}.` };
      }
      return prox ? { ok: true, texto: `Cobre ${prox.nome.toLowerCase()} de ${dataCurta(prox.data)} (${reais(prox.valor)}).` } : null;
    }
    if (slug === 'outra_conta' && ag.bradesco?.saldo !== null && ag.bradesco?.itens.length) {
      const prox = ag.bradesco.itens[0];
      const e = ag.bradesco.etapas[0];
      if (e && e.ate === prox.data) {
        return { ok: false, texto: `Faltam ${reais(e.valor)} para a fatura de ${dataCurta(e.ate)}. Mande do Santander até a véspera.` };
      }
      return { ok: true, texto: `Cobre a fatura de ${dataCurta(prox.data)} (${reais(prox.valor)}).` };
    }
    return null;
  };

  /* ------------------------------------------------- 2. o que vem aí */
  const s = ag.santander;
  const reservas = ag.itens.filter((i) => i.conta === 'caixa_cc' || i.conta === 'outra_conta')
    .map((i) => ({ ...i, valor: -i.valor, reserva: i.conta === 'caixa_cc' ? 'Caixa' : 'Bradesco', saldo: null,
                   coberto: i.conta === 'caixa_cc' ? !d.caixa?.etapas?.length : i.coberto }));
  const passos = [...(s?.linha ?? []), ...reservas]
    .sort((a, b) => a.data.localeCompare(b.data) || (a.reserva ? 1 : 0) - (b.reserva ? 1 : 0) || b.valor - a.valor);
  const porDia = [];
  for (const p of passos) {
    const g = p.atrasada ? 'Atrasado' : quando(p.data, hojeIso);
    if (porDia.at(-1)?.g !== g) porDia.push({ g, itens: [] });
    porDia.at(-1).itens.push(p);
  }
  const aSair = ag.itens.reduce((a, i) => a + i.valor, 0);
  const aEntrar = (s?.entradas ?? []).reduce((a, e) => a + e.valor, 0);

  let manchete;
  if (!s) manchete = { tom: 'neutro', texto: 'O saldo do Santander ainda não foi sincronizado.' };
  else if (s.negativoEm) {
    manchete = { tom: 'critico',
      texto: s.saldo < 0
        ? `O Santander está negativo agora: ${reais(s.saldo)}. O cheque especial cobra juros todo dia.`
        : `O Santander fica negativo ${emDias(s.negativoEm, hojeIso)} (${dataCurta(s.negativoEm)}). Faltam ${reais(s.falta)} no pior dia, ${dataCurta(s.menorEm)}.` };
  } else {
    manchete = { tom: 'ok',
      texto: `Dá para pagar tudo até ${dataCurta(ag.ate)} sem entrar no vermelho.`,
      detalhe: `O ponto mais baixo do Santander é ${reais(s.menor)}, ${s.menorEm === hojeIso ? 'hoje' : `em ${dataCurta(s.menorEm)}`}. Até lá, é o que dá para gastar no débito ou no Pix sem faltar para as contas da lista.` };
  }

  /* --------------------------------------------------------- 3. cartões */
  const cartoes = d.contas.filter((c) => c.tipo === 'CREDIT').map((c) => {
    const faturas = ag.itens.filter((i) => i.tipo === 'fatura' && i.slug === c.slug);
    return {
      ...c, nomeCartao: CARTAO[c.slug] ?? c.nome,
      fechada: faturas.find((f) => !f.aberta),
      aberta: faturas.find((f) => f.aberta),
    };
  });

  /* -------------------------------------------------------- 4. o mês */
  const doMes = (tipo) => d.totais.filter((t) => t.mes_ref === mes && t.tipo === tipo).reduce((a, t) => a + t.valor, 0);
  const receita = doMes('entrada'), despesa = doMes('saida');
  const { gasto: gastoVar, limite: tetoVar } = d.ritmo;
  const projecao = corrente && hoje > 0 ? (gastoVar / hoje) * diasMes : gastoVar;
  const eVar = estado(tetoVar ? ((corrente ? projecao : gastoVar) / tetoVar) * 100 : null);
  const esperadoHoje = corrente ? (tetoVar * hoje) / diasMes : tetoVar;
  const fatias = fatiasPorGrupo(d.porCategoria);
  const topCats = d.porCategoria.slice(0, 8);

  const agora = new Date(`${hojeIso}T12:00:00Z`);
  return (
    <Layout ativo="dashboard">
      <div className="inicio">
        <header className="saudacao">
          <h1>{SEMANA[agora.getUTCDay()][0].toUpperCase() + SEMANA[agora.getUTCDay()].slice(1)}, {Number(hojeIso.slice(8, 10))} de {mesLongo(hojeIso).split(' de ')[0]}</h1>
          {atualizado && (
            <p className="sub">Saldos dos bancos de {new Date(atualizado).toLocaleString('pt-BR', {
              timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}, pelo Open Finance.</p>
          )}
        </header>

        {/* 1 + 3: dinheiro em conta e cartões */}
        <div className="topo-grade">
          <section className="bloco conta" aria-labelledby="t-conta">
            <h2 id="t-conta">Dinheiro em conta</h2>
            <p className="saldo-total tnum">{reais(emConta)}</p>
            <ul className="contas">
              {bancos.map((c) => {
                const cob = cobertura(c.slug);
                return (
                  <li key={c.slug}>
                    <div className="linha-conta">
                      <strong>{CONTAS[c.slug].nome}</strong>
                      <span className={`tnum ${(c.saldo ?? 0) < 0 ? 'neg' : ''}`}>{c.saldo === null ? '—' : reais(c.saldo)}</span>
                    </div>
                    <p className="papel">{CONTAS[c.slug].papel}</p>
                    {cob && <p className={`cobre ${cob.ok ? 'sim' : 'nao'}`}>{cob.ok ? '✓ ' : '⚠ '}{cob.texto}</p>}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="bloco" aria-labelledby="t-cartoes">
            <h2 id="t-cartoes">Cartões de crédito</h2>
            {cartoes.length === 0 && <p className="vazio">Nenhum cartão sincronizado.</p>}
            {cartoes.map((c) => (
              <div key={c.slug} className="cartao-cc">
                <h3>{c.nomeCartao}</h3>
                {c.fechada && (
                  <div className="fatura">
                    <div className="linha-conta">
                      <span>Fatura fechada, vence {emDias(c.fechada.data, hojeIso)} ({dataCurta(c.fechada.data)})</span>
                      <strong className="tnum">{reais(c.fechada.valor)}</strong>
                    </div>
                    <p className="papel">{c.fechada.conta === 'outra_conta'
                      ? (c.fechada.coberto ? '✓ Paga pela conta Bradesco, que já tem o dinheiro.' : 'Paga pela conta Bradesco: veja quanto mandar ao lado.')
                      : 'Débito automático no Santander.'}</p>
                  </div>
                )}
                {c.aberta && (
                  <div className="fatura">
                    <div className="linha-conta">
                      <span>Fatura atual, ainda aberta</span>
                      <span className="tnum">{reais(c.aberta.valor)}</span>
                    </div>
                    <p className="papel">Até agora. Fecha em {dataCurta(c.aberta.fecha)} e vence em {dataCurta(c.aberta.data)}. Compra depois de {dataCurta(c.aberta.fecha)} vai para a fatura seguinte.</p>
                  </div>
                )}
                {!c.fechada && !c.aberta && <p className="papel">Nada a pagar nos próximos dias.</p>}
                {c.limite ? (
                  <p className="limite">Limite comprometido: {reais(c.limite - (c.limite_livre ?? c.limite))} de {reais(c.limite)}.
                    {' '}Inclui as parcelas que ainda vão cair nas próximas faturas, por isso é maior que a fatura.</p>
                ) : null}
              </div>
            ))}
          </section>
        </div>

        {/* 2: extrato do futuro */}
        <section className="bloco futuro" aria-labelledby="t-futuro">
          <div className="bloco-topo">
            <h2 id="t-futuro">O que vai sair e entrar até {dataCurta(ag.ate)}</h2>
            <span className="muted">sai {reais(aSair)} · entra {reais(aEntrar)}</span>
          </div>
          <p className={`manchete m-${manchete.tom}`}>{manchete.tom === 'critico' ? '⚠ ' : manchete.tom === 'ok' ? '✓ ' : ''}{manchete.texto}</p>
          {manchete.detalhe && <p className="nota-manchete">{manchete.detalhe}</p>}

          {porDia.length === 0 ? <p className="vazio">Nada a pagar nem a receber nos próximos dias.</p> : (
            <table className="extrato">
              <thead>
                <tr><th scope="col">O quê</th><th scope="col" className="num">Valor</th><th scope="col" className="num" title="Saldo do Santander depois deste passo">Saldo depois</th></tr>
              </thead>
              {porDia.map(({ g, itens }) => (
                <tbody key={g}>
                  <tr className="dia"><th colSpan={3} scope="rowgroup">{g}</th></tr>
                  {itens.map((p, i) => (
                    <tr key={`${p.nome}-${i}`} className={p.reserva ? 'reserva' : ''}>
                      <td>
                        {p.nome}
                        <div className="detalhe">{detalhe(p)}</div>
                      </td>
                      <td className={`num tnum ${p.valor > 0 ? 'pos' : ''}`}>{p.valor > 0 ? '+' : '−'}{brl(Math.abs(p.valor))}</td>
                      <td className={`num tnum ${p.saldo !== null && p.saldo < 0 ? 'neg forte' : ''}`}>
                        {p.saldo === null ? <span className="muted">não mexe</span> : brl(p.saldo)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          )}
          <p className="nota">Salários pelo valor previsto. Contas fixas pelo último valor pago. Faturas abertas ainda podem subir.
            Gastos do dia a dia que ainda vão acontecer (mercado, Pix) não estão na lista: o saldo real vai ser menor.
            Boleto avulso entra pelo bot: <code>/boleto IPTU 350,00 10/01</code>.</p>
        </section>

        {/* 4: o mês */}
        <section className="bloco mes" aria-labelledby="t-mes">
          <div className="bloco-topo">
            <h2 id="t-mes">{corrente ? `${mesLongo(mes).split(' de ')[0][0].toUpperCase()}${mesLongo(mes).split(' de ')[0].slice(1)} até agora` : mesLongo(mes)}</h2>
            <SeletorMes mes={mes} base="/financas" />
          </div>
          <div className="mes-grade">
            <div>
              <h3>Gastos do dia a dia</h3>
              <p className="grande tnum">{reais(gastoVar)} <span className="muted">de {reais(tetoVar)} planejados</span></p>
              <div className="trilha">
                <div className={`preench est-${eVar.chave}`} style={{ width: `${Math.min(100, tetoVar ? (gastoVar / tetoVar) * 100 : 0)}%` }} />
                {corrente && tetoVar > 0 && <div className="marca-hoje" style={{ left: `${Math.min(100, (esperadoHoje / tetoVar) * 100)}%` }} />}
              </div>
              <p className="papel">
                {corrente
                  ? (projecao <= tetoVar
                      ? `No ritmo de hoje, o mês fecha em ${reais(projecao)}: dentro do planejado. A marca tracejada é onde o gasto deveria estar no dia ${hoje}.`
                      : `No ritmo de hoje, o mês fecha em ${reais(projecao)}, ${reais(projecao - tetoVar)} acima do planejado. Para fechar no plano, sobram ${reais(Math.max(0, tetoVar - gastoVar))} para os ${diasMes - hoje + 1} dias que faltam.`)
                  : `${pct(tetoVar ? (gastoVar / tetoVar) * 100 : 0)} do planejado.`}
                {' '}Mercado, transporte, lazer, comer fora e afins. <Link href={`/financas/orcamento?mes=${mes.slice(0, 7)}`}>Ver por categoria</Link>
              </p>
            </div>
            <div>
              <h3>Contas fixas</h3>
              <p className="grande tnum">{reais(plano.gasto_fixo_real ?? 0)} <span className="muted">de {reais(plano.fixos_previstos ?? 0)}</span></p>
              <p className="papel">Parcela do apê, condomínio, luz, telefone e assinaturas.</p>
            </div>
            <div>
              <h3>Entradas</h3>
              <p className="grande tnum">{reais(receita)} <span className="muted">de {reais(plano.renda_prevista ?? 0)} previstos</span></p>
              <p className="papel">{corrente && receita < (plano.renda_prevista ?? 0) * 0.9
                ? 'Os salários ainda não caíram todos: é normal o mês parecer negativo antes disso.'
                : `Total gasto no mês: ${reais(despesa)}. ${receita - despesa >= 0 ? `Sobraram ${reais(receita - despesa)}.` : `Faltaram ${reais(despesa - receita)}.`}`}</p>
            </div>
          </div>
          {d.pendentes.n > 0 && (
            <p className="pendencia">
              <Link href={`/financas/transacoes?mes=${mes.slice(0, 7)}&categoria=_sem`}>
                Classificar {d.pendentes.n} {d.pendentes.n === 1 ? 'compra sem categoria' : 'compras sem categoria'} ({reais(d.pendentes.valor)})
              </Link>
              <span className="muted"> Enquanto isso, elas ficam fora do planejado por categoria.</span>
            </p>
          )}
          <p className="nota">Compras no cartão contam no mês em que a fatura fecha, não no mês em que ela vence.</p>
        </section>

        {/* 5: análise */}
        <div className="grade g-2-1">
          <section className="cartao">
            <div className="cartao-topo">
              <h2>Para onde foi o dinheiro</h2>
              <Link href={`/financas/transacoes?mes=${mes.slice(0, 7)}`}>Ver transações</Link>
            </div>
            <div className="para-onde">
              <Rosca fatias={fatias} />
              <table>
                <tbody>
                  {topCats.map((c) => (
                    <tr key={c.slug} className="clicavel" style={{ cursor: 'pointer' }}
                        onClick={() => router.push(`/financas/transacoes?mes=${mes.slice(0, 7)}&categoria=${c.slug}`)}>
                      <td><span className="chip" style={{ background: `var(--s-${c.slug === '_sem' ? '_sem' : c.grupo ?? '_sem'})`, marginRight: 8 }} />{c.nome}</td>
                      <td className="num tnum">{brl0(c.valor)}</td>
                      <td className="num muted">{despesa ? pct((c.valor / despesa) * 100) : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {topCats.some((c) => c.valor < 0) && (
              <p className="nota">Valor negativo é venda ou estorno que voltou mais do que se gastou na categoria.</p>
            )}
          </section>

          <section className="cartao">
            <div className="cartao-topo">
              <h2>Últimas transações</h2>
              <Link href={`/financas/transacoes?mes=${mes.slice(0, 7)}`}>Ver todas</Link>
            </div>
            {d.ultimas.length === 0 ? <p className="vazio">Nenhuma no mês.</p> : (
              <table>
                <tbody>
                  {d.ultimas.map((t) => (
                    <tr key={t.id}>
                      <td className="muted tnum" style={{ whiteSpace: 'nowrap' }}>{dataCurta(t.data_compra)}</td>
                      <td>
                        {t.descricao}
                        <div className="detalhe">{t.categoria ?? 'sem categoria'}{t.pessoa ? `, ${t.pessoa}` : ''}{t.conciliado === false ? ', ainda pendente no banco' : ''}</div>
                      </td>
                      <td className={`num tnum ${t.tipo === 'entrada' || t.valor < 0 ? 'pos' : ''}`}>
                        {t.tipo === 'entrada' || t.valor < 0 ? '+' : ''}{brl(Math.abs(t.valor))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </div>

        {d.mesesBase.length > 0 && (
          <section className="cartao">
            <div className="cartao-topo">
              <h2>Gasto acumulado no mês, comparado aos anteriores</h2>
              <span className="muted tnum">{reais(despesa)}</span>
            </div>
            <Acumulado curva={d.curva} ateDia={ateDia} diasMes={diasMes} />
            {corrente && (() => {
              const ponto = d.curva[hoje - 1];
              if (!ponto || ponto.mediana === null) return null;
              const dif = ponto.mes - ponto.mediana;
              return (
                <p className="nota">No dia {hoje}, o mês está {reais(Math.abs(dif))} {dif > 0 ? 'acima' : 'abaixo'} do
                  {' '}normal (mediana de {d.mesesBase.map(rotuloMes).join(', ')}).</p>
              );
            })()}
          </section>
        )}
      </div>

      <style jsx global>{`
        .viz-root .inicio { --f-num: "Segoe UI", -apple-system, Roboto, sans-serif; }
        .viz-root .inicio .tnum { font-family: var(--f-num); font-variant-numeric: tabular-nums; }
        .viz-root .inicio h1 { font-size: 1.6rem; }
        .viz-root .inicio h2 { font-size: 1.05rem; margin: 0; }
        .viz-root .inicio h3 { font-size: 0.92rem; margin: 0 0 4px; font-weight: 600; }
        .viz-root .saudacao { margin-bottom: 18px; }
        .viz-root .bloco { background: var(--surface); border: 1px solid var(--linha); border-radius: 12px;
          padding: 20px 22px; margin-bottom: 16px; min-width: 0; }
        .viz-root .bloco-topo { display: flex; justify-content: space-between; align-items: center; gap: 12px;
          flex-wrap: wrap; margin-bottom: 10px; }
        .viz-root .topo-grade { display: grid; gap: 16px; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); }
        @media (max-width: 860px) { .viz-root .topo-grade { grid-template-columns: 1fr; } }
        .viz-root .topo-grade .bloco { margin-bottom: 16px; }

        .viz-root .saldo-total { font-size: 2.6rem; font-weight: 650; letter-spacing: -0.02em; margin: 6px 0 14px; line-height: 1.1; }
        .viz-root .contas { list-style: none; margin: 0; padding: 0; }
        .viz-root .contas li { padding: 10px 0; border-top: 1px solid var(--linha); }
        .viz-root .linha-conta { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; }
        .viz-root .contas .linha-conta strong { font-size: 1rem; }
        .viz-root .contas .linha-conta span { font-size: 1.05rem; font-weight: 600; }
        .viz-root .papel { margin: 3px 0 0; font-size: 0.83rem; color: var(--ink-2); line-height: 1.45; }
        .viz-root .cobre { margin: 4px 0 0; font-size: 0.83rem; font-weight: 500; }
        .viz-root .cobre.sim { color: var(--entrada); }
        .viz-root .cobre.nao { color: var(--critico); }

        .viz-root .cartao-cc { padding: 12px 0 4px; border-top: 1px solid var(--linha); }
        .viz-root .cartao-cc:first-of-type { border-top: 0; padding-top: 6px; }
        .viz-root .fatura { margin: 8px 0; font-size: 0.9rem; }
        .viz-root .fatura strong { font-size: 1.05rem; }
        .viz-root .limite { margin: 8px 0 4px; font-size: 0.78rem; color: var(--ink-3); line-height: 1.45; }

        .viz-root .manchete { margin: 4px 0 4px; font-size: 1.02rem; font-weight: 600; }
        .viz-root .manchete.m-ok { color: var(--entrada); }
        .viz-root .manchete.m-critico { color: var(--critico); }
        .viz-root .nota-manchete { margin: 0 0 14px; font-size: 0.86rem; color: var(--ink-2); max-width: 75ch; }
        .viz-root .extrato { margin-top: 8px; }
        .viz-root .extrato thead th { font-size: 0.78rem; text-transform: none; letter-spacing: 0; }
        .viz-root .extrato tr.dia th { padding: 14px 8px 4px; font-size: 0.82rem; font-weight: 600;
          color: var(--ink); text-transform: none; letter-spacing: 0; border-bottom: 1px solid var(--linha); }
        .viz-root .extrato td { padding: 8px; }
        .viz-root .extrato td.num { white-space: nowrap; width: 1%; padding-left: 18px; }
        @media (max-width: 560px) {
          .viz-root .bloco { padding: 16px 14px; }
          .viz-root .extrato td { padding: 7px 4px; font-size: 0.84rem; }
          .viz-root .extrato td.num { padding-left: 8px; }
          .viz-root .saldo-total { font-size: 2.2rem; }
        }
        .viz-root .extrato tr.reserva td:first-child { color: var(--ink-2); }
        .viz-root .detalhe { font-size: 0.76rem; color: var(--ink-3); margin-top: 1px; }
        .viz-root .forte { font-weight: 700; }

        .viz-root .mes-grade { display: grid; gap: 20px 28px; grid-template-columns: 1.4fr 1fr 1fr; margin-top: 6px; }
        @media (max-width: 860px) { .viz-root .mes-grade { grid-template-columns: 1fr; } }
        .viz-root .grande { font-size: 1.35rem; font-weight: 600; margin: 2px 0 8px; }
        .viz-root .grande .muted { font-size: 0.85rem; font-weight: 400; }
        .viz-root .mes .trilha { margin: 10px 0 8px; }
        .viz-root .pendencia { margin: 18px 0 0; padding-top: 14px; border-top: 1px solid var(--linha); font-size: 0.9rem; }
        .viz-root .pendencia a { font-weight: 600; color: var(--atencao-texto); }
        .viz-root .para-onde { display: grid; grid-template-columns: 180px 1fr; gap: 16px; align-items: center; }
        @media (max-width: 560px) { .viz-root .para-onde { grid-template-columns: 1fr; justify-items: center; } }
      `}</style>
    </Layout>
  );
}

function detalhe(p) {
  const x = [];
  if (p.reserva === 'Caixa') x.push(p.coberto ? 'sai da Caixa, que já tem o dinheiro separado' : 'sai da Caixa');
  else if (p.reserva === 'Bradesco') x.push(p.coberto ? 'sai da conta Bradesco, que já tem o dinheiro' : 'sai da conta Bradesco');
  else if (p.tipo === 'entrada') x.push('entrada prevista');
  else if (p.tipo === 'pix') x.push('transferência entre as suas contas');
  else if (p.tipo === 'fatura') x.push('fatura do cartão');
  else if (p.tipo === 'boleto') x.push('boleto avulso');
  if (p.aberta && p.fecha) x.push(`ainda aberta, fecha em ${dataCurta(p.fecha)}`);
  if (p.automatico) x.push('débito automático');
  if (p.estimado) x.push('valor estimado pelo último pagamento');
  if (p.atrasada) x.push(`venceu em ${dataCurta(p.data)}`);
  return x.join(', ');
}

export async function getServerSideProps({ req, query }) {
  if (!process.env.FINANCAS_SENHA) {
    return { props: { ok: false, erro: 'FINANCAS_SENHA não configurada no servidor.' } };
  }
  if (!autenticado(req)) {
    return { props: { ok: false, erro: query.erro === '1' ? 'Senha incorreta.' : null } };
  }
  try {
    return { props: { ok: true, d: await dashboard(mesValido(query.mes)) } };
  } catch (e) {
    console.error('dashboard financas falhou:', e);
    return { props: { ok: false, erro: 'Não consegui ler o banco agora.' } };
  }
}
