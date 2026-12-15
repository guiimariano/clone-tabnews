// GERADO por financas-casal/scripts/sync-webhook.mjs — não edite aqui.
// A fonte e os testes ficam no projeto privado financas-casal.
// /financas/orcamento — o plano do mês.
//
// Responde, nesta ordem:
//   1. o plano fecha? (entra − fixos − metas − dia a dia = sobra), com o
//      que já aconteceu ao lado do planejado;
//   2. quanto ainda dá para gastar em cada categoria do dia a dia, com o
//      valor planejado editável;
//   3. contas fixas e eventuais, que não têm valor planejado por categoria;
//   4. as metas e quanto cada uma pede por mês;
//   5. como o gasto se divide entre os grupos, contra a referência.
// O histórico não tinha plano: o que se costumava gastar aparece como
// referência, nunca como "estourou".
import { useState } from 'react';
import { autenticado } from '../../lib/financas/auth.js';
import { orcamento, mesValido } from '../../lib/financas/dados.js';
import { Layout, Portao, SeletorMes, brl, brl0, pct, mesLongo, estado, NOME_GRUPO, rotuloMes } from '../../components/financas/base.js';

const reais = (v) => `R$ ${brl(v)}`;
const reais0 = (v) => `R$ ${brl0(v)}`;
const mesNome = (iso) => mesLongo(iso).split(' de ')[0];

function Planejado({ c, aoSalvar }) {
  const [v, setV] = useState(c.limite === null || c.limite === undefined ? '' : brl0(c.limite));
  const [st, setSt] = useState(null);
  async function salvar() {
    const n = Number(String(v).replace(/\./g, '').replace(',', '.'));
    if (String(v).trim() === '' || !Number.isFinite(n) || n < 0 || n === c.limite) return;
    setSt('salvando…');
    const r = await fetch('/api/financas/teto', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ categoria_id: c.id, valor: n }),
    });
    if (r.ok) { setSt('salvo ✓'); aoSalvar(n); setTimeout(() => setSt(null), 1500); } else setSt('não salvou');
  }
  return (
    <span className="planejado">
      de R$ <input className="in-teto tnum" inputMode="decimal" value={v} aria-label={`valor planejado para ${c.nome}`}
                   title="Clique para mudar o valor planejado"
                   onChange={(e) => setV(e.target.value)} onBlur={salvar}
                   onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
      {st && <span className={st === 'não salvou' ? 'neg' : 'muted'} style={{ fontSize: '0.75rem' }}>{st}</span>}
    </span>
  );
}

// Chave pelo mês: na navegação entre meses o Next só troca as props, e o
// estado copiado delas (categorias, valores digitados) ficaria velho.
export default function Orcamento(props) {
  return <Tela key={props.d?.mes ?? '-'} {...props} />;
}

function Tela({ ok, erro, d }) {
  const [cats, setCats] = useState(d?.categorias ?? []);
  if (!ok) return <Portao erro={erro} />;

  const { mes, mesAtual, hoje, diasMes, plano, metas, grupos, receita } = d;
  const corrente = mes === mesAtual;
  const futuro = mes > mesAtual;
  const fracao = corrente ? hoje / diasMes : 1;
  const faltamDias = corrente ? diasMes - hoje + 1 : 0;

  const variaveis = cats.filter((c) => c.tipo === 'variavel');
  const outras = cats.filter((c) => c.tipo !== 'variavel' && (c.gasto > 0 || c.mediana > 0 || c.limite > 0));
  const planejadoVar = variaveis.reduce((a, c) => a + (c.limite ?? 0), 0);
  const gastoVar = variaveis.reduce((a, c) => a + c.gasto, 0);
  const pedemMetas = metas.reduce((a, m) => a + (m.aporte_mensal_necessario ?? 0), 0);
  const sobra = plano.renda_prevista - plano.fixos_previstos - plano.aporte_metas - planejadoVar;
  const sobraReal = receita - (plano.gasto_fixo_real ?? 0) - (plano.aportado_no_mes ?? 0) - gastoVar;

  const conta = [
    { nome: 'Entra', papel: 'Salários e outras entradas previstas', plan: plano.renda_prevista, real: receita, sinal: '' },
    { nome: 'Contas fixas', papel: 'Parcela do apê, condomínio, luz, telefone, assinaturas', plan: plano.fixos_previstos, real: plano.gasto_fixo_real ?? 0, sinal: '−' },
    { nome: 'Guardar para as metas', papel: `${metas.length} metas, detalhes abaixo`, plan: plano.aporte_metas, real: plano.aportado_no_mes ?? 0, sinal: '−' },
    { nome: 'Gastos do dia a dia', papel: 'Soma do planejado por categoria, abaixo', plan: planejadoVar, real: gastoVar, sinal: '−' },
  ];

  let manchete;
  if (sobra < 0) manchete = { tom: 'critico', texto: `O plano de ${mesNome(mes)} não fecha: faltam ${reais(-sobra)}.` };
  else if (sobra < 300) manchete = { tom: 'atencao', texto: `O plano de ${mesNome(mes)} fecha, mas sem folga: sobram ${reais(sobra)}.` };
  else manchete = { tom: 'ok', texto: `O plano de ${mesNome(mes)} fecha e sobram ${reais(sobra)}.` };

  const renda = plano.renda_prevista || 0;
  const mesesRef = [-3, -2, -1].map((n) => {
    const [a, m] = mesAtual.split('-').map(Number);
    return rotuloMes(new Date(Date.UTC(a, m - 1 + n, 1)).toISOString().slice(0, 10)).split('/')[0];
  });

  return (
    <Layout ativo="orcamento" titulo="Orçamento" sub="O plano do mês e quanto ainda dá para gastar em cada coisa."
            acoes={<SeletorMes mes={mes} base="/financas/orcamento" />}>

      {/* 1. a conta do mês */}
      <section className="bloco" aria-labelledby="t-plano">
        <h2 id="t-plano" className="visual-oculto">O plano de {mesNome(mes)}</h2>
        <p className={`manchete m-${manchete.tom}`}>{manchete.tom === 'ok' ? '✓ ' : '⚠ '}{manchete.texto}</p>
        {sobra < 0 && (
          <p className="papel">Para fechar: baixe o planejado de alguma categoria abaixo, guarde menos para as metas por enquanto, ou estenda o prazo de alguma meta.</p>
        )}

        <table className="conta-mes">
          <thead>
            <tr><th scope="col"><span className="visual-oculto">Item</span></th><th scope="col" className="num">Planejado</th>
              <th scope="col" className="num">{futuro ? '' : corrente ? 'Até agora' : 'Aconteceu'}</th></tr>
          </thead>
          <tbody>
            {conta.map((l) => (
              <tr key={l.nome}>
                <td><strong>{l.nome}</strong><div className="detalhe">{l.papel}</div></td>
                <td className="num tnum">{l.plan ? l.sinal : ''}{brl(l.plan)}</td>
                <td className="num tnum muted">{futuro ? '' : `${l.real ? l.sinal : ''}${brl(l.real)}`}</td>
              </tr>
            ))}
            <tr className="igual">
              <td><strong>Sobra</strong><div className="detalhe">O que fica livre depois de tudo</div></td>
              <td className={`num tnum ${sobra < 0 ? 'neg' : 'pos'}`}><strong>{sobra < 0 ? '−' : ''}{brl(Math.abs(sobra))}</strong></td>
              <td className="num tnum muted">{futuro ? '' : `${sobraReal < 0 ? '−' : ''}${brl(Math.abs(sobraReal))}`}</td>
            </tr>
          </tbody>
        </table>
        {corrente && (
          <p className="nota">“Até agora” é o que já aconteceu no mês. A sobra de agora ainda vai mudar: faltam salários
            {receita >= renda * 0.9 ? ' (já entraram quase todos)' : ''} e {faltamDias} dias de gastos.</p>
        )}
        {pedemMetas > plano.aporte_metas + 1 && (
          <p className="aviso-metas">
            As metas pedem {reais(pedemMetas)} por mês para chegar no prazo, e o plano guarda {reais(plano.aporte_metas)}.
            {' '}Nesse ritmo, elas atrasam.
          </p>
        )}
      </section>

      {/* 2. dia a dia por categoria */}
      <section className="bloco" aria-labelledby="t-cats">
        <div className="bloco-topo">
          <h2 id="t-cats">Gastos do dia a dia</h2>
          <span className="tnum"><strong>{reais(gastoVar)}</strong> <span className="muted">de {reais(planejadoVar)} planejados</span></span>
        </div>
        <p className="papel" style={{ marginBottom: 6 }}>
          Clique no valor planejado para mudar; salva sozinho.
          {corrente && ' A marca tracejada é onde o gasto deveria estar hoje, se fosse igual todo dia.'}
        </p>
        <ul className="cats">
          {variaveis.map((c) => {
            const proj = corrente && hoje ? (c.gasto / hoje) * diasMes : c.gasto;
            const e = estado(c.limite ? ((corrente ? proj : c.gasto) / c.limite) * 100 : null);
            const max = Math.max(c.limite ?? 0, c.gasto, 1);
            const resta = (c.limite ?? 0) - c.gasto;
            let frase;
            if (!c.limite) frase = 'Sem valor planejado.';
            else if (c.gasto > c.limite) frase = `Passou ${reais(c.gasto - c.limite)} do planejado.`;
            else if (corrente && c.gasto > 0 && proj > c.limite) frase = `Restam ${reais(resta)}, mas no ritmo de hoje fecha em ${reais0(proj)}.`;
            else if (corrente) frase = `Restam ${reais(resta)}.`;
            else frase = futuro ? '' : `Sobraram ${reais(resta)}.`;
            return (
              <li key={c.id}>
                <div className="cat-topo">
                  <span className="cat-nome"><span className="chip" style={{ background: `var(--s-${c.grupo ?? '_sem'})` }} />{c.nome}</span>
                  <span className="cat-num tnum">{brl(c.gasto)} <Planejado c={c} aoSalvar={(n) => setCats((cs) => cs.map((x) => (x.id === c.id ? { ...x, limite: n } : x)))} /></span>
                </div>
                <div className="trilha">
                  <div className={`preench est-${e.chave}`} style={{ width: `${(c.gasto / max) * 100}%` }} />
                  {c.limite > 0 && c.gasto > c.limite && <div className="marca-teto" style={{ left: `${(c.limite / max) * 100}%` }} />}
                  {corrente && c.limite > 0 && <div className="marca-hoje" style={{ left: `${((c.limite * fracao) / max) * 100}%` }} />}
                </div>
                <p className="papel">
                  <span className={`est est-${e.chave}`}>{e.icone}</span> {frase}
                  {c.mediana > 0 && <span className="muted"> Antes costumava ser {reais0(c.mediana)} por mês.</span>}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grade g2">
        {/* 3. fixos e eventuais */}
        <section className="bloco" aria-labelledby="t-fixos" style={{ marginBottom: 0 }}>
          <h2 id="t-fixos">Contas fixas e eventuais</h2>
          <p className="papel" style={{ marginBottom: 8 }}>Não têm valor planejado por categoria: não dá para controlar no dia a dia. Entram no plano pelo total de contas fixas.</p>
          {outras.length === 0 ? <p className="vazio">Nada neste mês.</p> : (
            <table>
              <thead><tr><th scope="col">Conta</th><th scope="col" className="num">{futuro ? '' : 'Neste mês'}</th><th scope="col" className="num">Costuma</th></tr></thead>
              <tbody>
                {outras.map((c) => (
                  <tr key={c.id}>
                    <td><span className="chip" style={{ background: `var(--s-${c.grupo ?? '_sem'})`, marginRight: 8 }} />{c.nome}
                      {c.tipo === 'eventual' && <div className="detalhe">eventual: não vem todo mês</div>}</td>
                    <td className="num tnum">{futuro ? '' : brl(c.gasto)}</td>
                    <td className="num tnum muted">{c.mediana ? brl0(c.mediana) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        {/* 4. metas */}
        <section className="bloco" aria-labelledby="t-metas" style={{ marginBottom: 0 }}>
          <h2 id="t-metas">Metas</h2>
          <p className="papel" style={{ marginBottom: 4 }}>Juntas, pedem {reais(pedemMetas)} por mês{renda ? ` (${pct((pedemMetas / renda) * 100)} do que entra)` : ''}.</p>
          {metas.map((m) => (
            <div key={m.slug} className="meta">
              <div className="meta-topo">
                <strong>{m.nome}</strong>
                <span className="tnum">{reais0(m.acumulado)} <span className="muted">de {reais0(m.valor_alvo)}</span></span>
              </div>
              <div className="trilha"><div className="preench" style={{ background: 'var(--s-metas)', width: `${Math.min(100, m.pct ?? 0)}%` }} /></div>
              <p className="papel">
                {m.aporte_mensal_necessario
                  ? <>Guardar {reais(m.aporte_mensal_necessario)} por mês{m.data_alvo ? ` até ${rotuloMes(m.data_alvo)} (${m.meses_restantes} meses)` : ''}.</>
                  : 'Sem prazo definido.'}
                {m.status === 'atrasada' && <span className="est est-atencao"> Atrasada.</span>}
                {m.status === 'concluida' && <span className="est est-ok"> ✓ Concluída.</span>}
              </p>
            </div>
          ))}
        </section>
      </div>

      {/* 5. grupos */}
      <section className="bloco" aria-labelledby="t-grupos" style={{ marginTop: 16 }}>
        <h2 id="t-grupos">Como o gasto se divide</h2>
        <p className="papel" style={{ marginBottom: 10 }}>
          Média de {mesesRef.join(', ')} em cada grupo, como parte do que entra por mês ({reais0(renda)}).
          O traço vertical é a referência do método: quanto da renda cada grupo deveria levar.
        </p>
        <ul className="grupos">
          {grupos.map((g) => {
            const p = renda ? (g.real / renda) * 100 : 0;
            const guardar = g.slug === 'metas' || g.slug === 'liberdade';
            const acima = p > g.pct_ref + 0.5;
            return (
              <li key={g.slug}>
                <span className="cat-nome"><span className="chip" style={{ background: `var(--s-${g.slug})` }} />{NOME_GRUPO[g.slug] ?? g.nome}</span>
                <div className="trilha">
                  <div className="preench" style={{ width: `${Math.min(100, p)}%`, background: `var(--s-${g.slug})` }} />
                  <div className="marca-teto" style={{ left: `${Math.min(100, g.pct_ref)}%` }} title={`referência ${g.pct_ref}%`} />
                </div>
                <span className="grupo-num tnum">
                  {g.real > 0
                    ? <><strong className={acima && !guardar ? 'neg' : undefined}>{pct(p)}</strong> <span className="muted">· {reais0(g.real)}</span></>
                    : <span className="muted">nada {guardar ? 'guardado' : 'gasto'}</span>}
                  <span className="muted"> · ref. {g.pct_ref}%</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <style jsx global>{`
        .viz-root .visual-oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
        .viz-root .conta-mes { margin-top: 14px; font-size: 0.92rem; max-width: 640px; }
        .viz-root .conta-mes td { padding: 9px 8px; }
        .viz-root .conta-mes td.num { white-space: nowrap; width: 1%; padding-left: 24px; }
        .viz-root .conta-mes tr.igual td { border-top: 2px solid var(--ink); border-bottom: 0; }
        .viz-root .aviso-metas { margin: 14px 0 0; padding: 10px 14px; border-radius: 9px; font-size: 0.88rem;
          background: color-mix(in srgb, var(--atencao) 12%, transparent); color: var(--ink); max-width: 75ch; }

        .viz-root .cats, .viz-root .grupos { list-style: none; margin: 0; padding: 0; }
        .viz-root .cats li { padding: 12px 0 10px; border-top: 1px solid var(--linha); }
        .viz-root .cats li:first-child { border-top: 0; }
        .viz-root .cat-topo { display: flex; justify-content: space-between; align-items: baseline; gap: 12px;
          margin-bottom: 7px; flex-wrap: wrap; }
        .viz-root .cat-nome { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 0.92rem; }
        .viz-root .cat-num { font-size: 0.92rem; font-weight: 600; }
        .viz-root .planejado { font-weight: 400; color: var(--ink-2); display: inline-flex; gap: 4px; align-items: baseline; }
        .viz-root .in-teto { width: 78px; text-align: right; padding: 2px 5px; font-size: 0.9rem;
          border: 0; border-bottom: 1px dashed var(--ink-3); border-radius: 0; background: transparent; color: var(--ink-2); }
        .viz-root .in-teto:hover, .viz-root .in-teto:focus { border: 1px solid var(--linha); border-radius: 6px;
          background: var(--plano); color: var(--ink); }
        .viz-root .cats .papel { margin-top: 7px; }

        .viz-root .grupos li { display: grid; grid-template-columns: 190px 1fr 220px; gap: 14px; align-items: center; padding: 8px 0; }
        .viz-root .grupo-num { font-size: 0.85rem; }
        .viz-root .meta { padding: 12px 0; border-bottom: 1px solid var(--linha); }
        .viz-root .meta:last-of-type { border-bottom: 0; }
        .viz-root .meta-topo { display: flex; justify-content: space-between; gap: 12px; font-size: 0.9rem; margin-bottom: 7px; }
        .viz-root .meta-topo .tnum { white-space: nowrap; }
        @media (max-width: 700px) {
          .viz-root .grupos li { grid-template-columns: 1fr; gap: 5px; padding: 10px 0; }
          .viz-root .conta-mes td.num { padding-left: 10px; }
        }
      `}</style>
    </Layout>
  );
}

export async function getServerSideProps({ req, query }) {
  if (!process.env.FINANCAS_SENHA || !autenticado(req)) return { props: { ok: false, erro: null } };
  try {
    return { props: { ok: true, d: await orcamento(mesValido(query.mes)) } };
  } catch (e) {
    console.error('orçamento falhou:', e);
    return { props: { ok: false, erro: 'Não consegui ler o banco agora.' } };
  }
}
