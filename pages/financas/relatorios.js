// GERADO por financas-casal/scripts/sync-webhook.mjs — não edite aqui.
// A fonte e os testes ficam no projeto privado financas-casal.
// /financas/relatorios — o histórico. Primeiro a resposta (em média sobra ou
// falta?), depois entrou x saiu mês a mês, por grupo, o caminho do dinheiro
// de um mês e a planilha categoria x mês.
import { useRouter } from 'next/router';
import { autenticado } from '../../lib/financas/auth.js';
import { relatorios, mesValido } from '../../lib/financas/dados.js';
import { Layout, Portao, SeletorMes, brl, brl0, pct, rotuloMes, mesLongo } from '../../components/financas/base.js';
import { ReceitaDespesa, Empilhadas, Fluxo } from '../../components/financas/graficos.js';

export default function Relatorios({ ok, erro, d }) {
  const router = useRouter();
  if (!ok) return <Portao erro={erro} />;
  const { mes, mesAtual } = d;

  const meses = [...new Set(d.porTipo.map((r) => r.mes_ref))].sort();
  const primeiro = meses[0];
  const parcial = (m) => m === primeiro || m >= mesAtual;
  const soma = (m, tipo) => d.porTipo.filter((r) => r.mes_ref === m && r.tipo === tipo).reduce((a, r) => a + r.valor, 0);
  const serie = meses.map((m) => ({ mes: m, receita: soma(m, 'entrada'), despesa: soma(m, 'saida'), parcial: parcial(m) }));

  const empilhadas = meses.map((m) => {
    const grupos = {};
    for (const r of d.porGrupo.filter((x) => x.mes_ref === m)) grupos[r.slug ?? '_sem'] = (grupos[r.slug ?? '_sem'] ?? 0) + r.valor;
    return { mes: m, grupos, total: Object.values(grupos).reduce((a, v) => a + v, 0), parcial: parcial(m) };
  });

  // médias só sobre meses completos: o primeiro (parcial) e os em aberto distorcem
  const completos = serie.filter((s) => !s.parcial);
  const mediaRec = completos.reduce((a, s) => a + s.receita, 0) / (completos.length || 1);
  const mediaDesp = completos.reduce((a, s) => a + s.despesa, 0) / (completos.length || 1);

  // planilha categoria x mês
  const cats = {};
  for (const r of d.porCategoria) {
    cats[r.slug] ??= { slug: r.slug, nome: r.nome, grupo: r.grupo, por: {}, total: 0 };
    cats[r.slug].por[r.mes_ref] = (cats[r.slug].por[r.mes_ref] ?? 0) + r.valor;
    if (!parcial(r.mes_ref)) cats[r.slug].total += r.valor;
  }
  const linhasCat = Object.values(cats).sort((a, b) => b.total - a.total);
  const maxCel = Math.max(1, ...linhasCat.flatMap((c) => Object.values(c.por)));

  const catsMes = linhasCat.filter((c) => c.por[mes] > 0).map((c) => ({ slug: c.slug, nome: c.nome, grupo: c.grupo, valor: c.por[mes] }));

  const sobraMedia = mediaRec - mediaDesp;
  const vermelhos = completos.filter((x) => x.despesa > x.receita);
  const nomeMes = (m) => rotuloMes(m);
  const ultimoCompleto = completos.at(-1)?.mes;

  return (
    <Layout ativo="relatorios" titulo="Relatórios" largo
            sub={completos.length ? `Histórico de ${rotuloMes(completos[0].mes)} a ${rotuloMes(ultimoCompleto)}, só meses completos.` : 'Ainda não há um mês completo.'}>

      {/* 1. a resposta: está sobrando ou faltando? */}
      <section className="bloco" aria-labelledby="t-media">
        <h2 id="t-media">Em média, por mês</h2>
        <div className="medias">
          <div><span className="papel">Entrou</span><p className="grande tnum">R$ {brl0(mediaRec)}</p></div>
          <div><span className="papel">Saiu</span><p className="grande tnum">R$ {brl0(mediaDesp)}</p></div>
          <div><span className="papel">{sobraMedia >= 0 ? 'Sobrou' : 'Faltou'}</span>
            <p className={`grande tnum ${sobraMedia < 0 ? 'neg' : 'pos'}`}>R$ {brl0(Math.abs(sobraMedia))}</p></div>
        </div>
        <p className={`manchete m-${vermelhos.length === 0 ? 'ok' : vermelhos.length > completos.length / 3 ? 'critico' : 'atencao'}`}>
          {vermelhos.length === 0
            ? `✓ Em nenhum dos ${completos.length} meses saiu mais do que entrou.`
            : `⚠ Em ${vermelhos.length} de ${completos.length} meses saiu mais do que entrou: ${vermelhos.map((x) => nomeMes(x.mes)).join(', ')}.`}
        </p>
        <p className="papel">
          {mediaRec ? `Na média, sobram ${pct((sobraMedia / mediaRec) * 100)} do que entra. ` : ''}
          Mês que fica negativo é pago com saldo guardado ou com o limite do cartão. Transferências entre as suas contas não contam.
        </p>
      </section>

      {/* 2. mês a mês */}
      <div className="grade g-2-1">
        <section className="bloco" aria-labelledby="t-rd" style={{ marginBottom: 0 }}>
          <div className="bloco-topo"><h2 id="t-rd">Entrou e saiu, mês a mês</h2></div>
          <ReceitaDespesa meses={serie} destaque={mes} aoClicar={(m) => router.push(`/financas/relatorios?mes=${m.slice(0, 7)}`)} />
          <p className="nota">Clique num mês para ver, mais abaixo, para onde foi o dinheiro dele. Mês com * está incompleto.</p>
        </section>
        <section className="bloco" aria-labelledby="t-tab" style={{ marginBottom: 0 }}>
          <h2 id="t-tab">Quanto sobrou</h2>
          <div className="rolagem">
            <table className="mes-a-mes">
              <thead><tr><th scope="col">Mês</th><th scope="col" className="num">Entrou</th><th scope="col" className="num">Saiu</th><th scope="col" className="num">Sobrou</th></tr></thead>
              <tbody>
                {[...serie].reverse().map((x) => (
                  <tr key={x.mes} className={x.parcial ? 'muted' : undefined}>
                    <td>{rotuloMes(x.mes)}{x.parcial ? ' *' : ''}</td>
                    <td className="num tnum">{brl0(x.receita)}</td>
                    <td className="num tnum">{brl0(x.despesa)}</td>
                    <td className={`num tnum ${x.parcial ? '' : x.receita - x.despesa < 0 ? 'neg' : 'pos'}`}>{x.receita - x.despesa < 0 ? '−' : ''}{brl0(Math.abs(x.receita - x.despesa))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nota">* incompleto: o primeiro mês do histórico (começa em 27/11/2025) e os que ainda não fecharam.</p>
        </section>
      </div>

      {/* 3. por grupo */}
      <section className="bloco" aria-labelledby="t-grupo" style={{ marginTop: 16 }}>
        <h2 id="t-grupo">Para onde foi o dinheiro, mês a mês</h2>
        <p className="papel" style={{ marginBottom: 8 }}>Cada barra é o que saiu no mês, dividido pelos grupos do orçamento.</p>
        <Empilhadas meses={empilhadas} />
      </section>

      {/* 4. fluxo de um mês */}
      <section className="bloco" aria-labelledby="t-fluxo">
        <div className="bloco-topo">
          <h2 id="t-fluxo">O caminho do dinheiro em {mesLongo(mes).split(' de ')[0]}</h2>
          <SeletorMes mes={mes} base="/financas/relatorios" />
        </div>
        <Fluxo entradas={d.entradasMes} categorias={catsMes} />
        <p className="nota">De onde veio, à esquerda; os grupos, no meio; as categorias, à direita. Se saiu mais do que entrou,
          a diferença aparece como “Déficit”: foi paga com saldo guardado ou com o limite do cartão.</p>
      </section>

      {/* 5. planilha */}
      <section className="bloco" aria-labelledby="t-heat" style={{ padding: 0 }}>
        <div style={{ padding: '20px 22px 6px' }}>
          <h2 id="t-heat">Cada categoria, mês a mês</h2>
          <p className="papel">Quanto mais forte a cor, maior o gasto. Clique num valor para ver as compras. A média usa só meses completos.</p>
        </div>
        <div className="rolagem">
          <table className="heat">
            <thead>
              <tr>
                <th scope="col">Categoria</th>
                {meses.map((m) => <th scope="col" key={m} className="num">{rotuloMes(m)}{parcial(m) ? '*' : ''}</th>)}
                <th scope="col" className="num">Média</th>
              </tr>
            </thead>
            <tbody>
              {linhasCat.map((c) => (
                <tr key={c.slug}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <span className="chip" style={{ background: `var(--s-${c.slug === '_sem' ? '_sem' : c.grupo ?? '_sem'})`, marginRight: 8 }} />{c.nome}
                  </td>
                  {meses.map((m) => {
                    const v = c.por[m] ?? 0;
                    return (
                      <td key={m} className="num tnum cel"
                          style={{ background: v > 0 ? `color-mix(in srgb, var(--s-custo_fixo) ${Math.round(6 + (v / maxCel) * 50)}%, transparent)` : undefined }}
                          title={`${c.nome}, ${rotuloMes(m)}: R$ ${brl(v)}`}
                          onClick={() => v && router.push(`/financas/transacoes?mes=${m.slice(0, 7)}&categoria=${c.slug}`)}>
                        {v ? brl0(v) : ''}
                      </td>
                    );
                  })}
                  <td className="num tnum"><strong>{brl0(c.total / (completos.length || 1))}</strong></td>
                </tr>
              ))}
              <tr className="total">
                <td>Total</td>
                {meses.map((m) => <td key={m} className="num tnum">{brl0(soma(m, 'saida'))}</td>)}
                <td className="num tnum">{brl0(mediaDesp)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <style jsx global>{`
        .viz-root .medias { display: flex; gap: 12px 48px; flex-wrap: wrap; margin: 10px 0 6px; }
        .viz-root .medias .grande { font-size: 1.7rem; margin: 0; }
        .viz-root .mes-a-mes td { padding: 6px 6px; }
        .viz-root .heat td.cel { cursor: pointer; min-width: 62px; }
        .viz-root .heat th:first-child, .viz-root .heat td:first-child { position: sticky; left: 0; background: var(--surface); z-index: 1; }
        .viz-root .heat tr.total td { font-weight: 600; border-top: 2px solid var(--linha); }
        .viz-root tr.muted td { color: var(--ink-3); }
      `}</style>
    </Layout>
  );
}

export async function getServerSideProps({ req, query }) {
  if (!process.env.FINANCAS_SENHA || !autenticado(req)) return { props: { ok: false, erro: null } };
  try {
    return { props: { ok: true, d: await relatorios(mesValido(query.mes)) } };
  } catch (e) {
    console.error('relatórios falhou:', e);
    return { props: { ok: false, erro: 'Não consegui ler o banco agora.' } };
  }
}
