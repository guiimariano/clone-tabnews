// GERADO por financas-casal/scripts/sync-webhook.mjs — não edite aqui.
// A fonte e os testes ficam no projeto privado financas-casal.
// /financas/transacoes — o extrato de tudo, com cara de app de banco:
// agrupado por dia, detalhes numa linha só, categoria editável.
//
// O período inteiro vem do servidor de uma vez; busca, filtros e
// ordenação rodam no navegador (instantâneo para ~1.500 linhas). Trocar a
// categoria grava na hora e oferece "aplicar a todas iguais", que vira
// regra para as próximas sincronizações da Pluggy.
import { useMemo, useState } from 'react';
import { autenticado } from '../../lib/financas/auth.js';
import { transacoes, cadastros, mesValido } from '../../lib/financas/dados.js';
import { Layout, Portao, SeletorMes, brl, dataCurta, rotuloMes, mesLongo, NOME_GRUPO, padraoSugerido } from '../../components/financas/base.js';

const POR_PAGINA = 250;

// A lista de categorias só é montada na linha que está sendo editada:
// com ela em todas, a planilha de 12 meses passava de 800 KB.
function CelulaCategoria({ l, catPor, opcoes, aoTrocar }) {
  const [editando, setEditando] = useState(false);
  const nome = catPor[l.categoria_id]?.nome;
  if (!editando) {
    return (
      <button type="button" className={nome ? 'cel-cat' : 'cel-cat vazio-cat'} onClick={() => setEditando(true)}
              aria-label={`categoria de ${l.descricao}: ${nome ?? 'sem categoria'} — trocar`}>
        {nome ?? 'escolher categoria'}
      </button>
    );
  }
  return (
    <select autoFocus value={l.categoria_id ?? ''} aria-label={`categoria de ${l.descricao}`}
            className="sel-cat" onBlur={() => setEditando(false)}
            onChange={(e) => { setEditando(false); if (e.target.value) aoTrocar(l, Number(e.target.value)); }}>
      <option value="">sem categoria</option>
      {opcoes}
    </select>
  );
}

function csv(linhas, cats) {
  const nome = Object.fromEntries(cats.map((c) => [c.id, c.nome]));
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const cab = ['data', 'competencia', 'descricao', 'categoria', 'tipo', 'valor', 'conta', 'pessoa', 'parcela', 'pendente'];
  const corpo = linhas.map((l) => [
    l.data_compra, l.mes_ref.slice(0, 7), l.descricao, nome[l.categoria_id] ?? '', l.tipo,
    String(l.tipo === 'entrada' ? l.valor : -l.valor).replace('.', ','), l.conta ?? '', l.pessoa ?? '',
    l.parcela_total > 1 ? `${l.parcela_num}/${l.parcela_total}` : '', l.conciliado === false ? 'sim' : '',
  ].map(esc).join(';'));
  return '﻿' + [cab.join(';'), ...corpo].join('\r\n'); // BOM + ; para o Excel pt-BR abrir certo
}

// Trocar de mês é navegação no cliente: o Next reaproveita o componente e
// só troca as props, então o estado copiado delas (linhas, filtros, página)
// ficaria com o mês anterior. A chave por período força uma planilha nova.
export default function Transacoes(props) {
  return <Planilha key={`${props.periodo}:${props.mes}:${JSON.stringify(props.filtroInicial ?? {})}`} {...props} />;
}

function Planilha({ ok, erro, linhas: inicial, cad, mes, periodo, filtroInicial }) {
  const [linhas, setLinhas] = useState(inicial ?? []);
  const [f, setF] = useState(filtroInicial ?? {});
  const [ordem, setOrdem] = useState({ campo: 'data_compra', dir: -1 });
  const [pagina, setPagina] = useState(1);
  const [oferta, setOferta] = useState(null); // { linha, padrao, categoria_id }
  const [aviso, setAviso] = useState(null);
  const [mais, setMais] = useState(false);

  const cats = cad?.categorias ?? [];
  const catPor = useMemo(() => Object.fromEntries(cats.map((c) => [c.id, c])), [cats]);
  const catSlug = useMemo(() => Object.fromEntries(cats.map((c) => [c.slug, c.id])), [cats]);
  const contaNome = useMemo(() => Object.fromEntries((cad?.contas ?? []).map((c) => [c.slug, c.nome])), [cad]);

  const filtradas = useMemo(() => {
    const busca = (f.q ?? '').toLowerCase().trim();
    let r = linhas.filter((l) => {
      // "retorno" = dinheiro que voltou (venda de item, estorno): saída negativa
      if (f.tipo === 'retorno') { if (!(l.tipo === 'saida' && l.valor < 0)) return false; }
      else if (f.tipo && l.tipo !== f.tipo) return false;
      if (f.conta && l.conta !== f.conta) return false;
      if (f.pessoa && (l.pessoa ?? '_') !== f.pessoa) return false;
      if (f.categoria === '_sem') { if (l.categoria_id || l.tipo !== 'saida') return false; }
      else if (f.categoria && l.categoria_id !== catSlug[f.categoria]) return false;
      if (f.grupo && catPor[l.categoria_id]?.grupo !== f.grupo) return false;
      if (busca && !l.descricao.toLowerCase().includes(busca)) return false;
      return true;
    });
    const { campo, dir } = ordem;
    const val = (l) => campo === 'categoria' ? (catPor[l.categoria_id]?.nome ?? '~')
      : campo === 'valor' ? (l.tipo === 'entrada' ? l.valor : -l.valor) : (l[campo] ?? '');
    r = [...r].sort((a, b) => (val(a) < val(b) ? -1 : val(a) > val(b) ? 1 : 0) * dir);
    return r;
  }, [linhas, f, ordem, catPor, catSlug]);

  if (!ok) return <Portao erro={erro} />;

  const tot = filtradas.reduce((a, l) => {
    if (l.tipo === 'entrada') a.ent += l.valor; else if (l.tipo === 'saida') a.sai += l.valor; else a.tr += l.valor;
    return a;
  }, { ent: 0, sai: 0, tr: 0 });

  const muda = (campo, v) => { setF((x) => ({ ...x, [campo]: v || undefined })); setPagina(1); };

  async function trocar(l, categoriaId) {
    const antes = l.categoria_id;
    setLinhas((ls) => ls.map((x) => (x.id === l.id ? { ...x, categoria_id: categoriaId } : x)));
    const r = await fetch('/api/financas/lancamento', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: l.id, categoria_id: categoriaId }),
    });
    if (!r.ok) {
      setLinhas((ls) => ls.map((x) => (x.id === l.id ? { ...x, categoria_id: antes } : x)));
      setAviso({ tom: 'erro', texto: 'Não consegui salvar a categoria.' });
      return;
    }
    setOferta({ linha: l, padrao: padraoSugerido(l.descricao), categoria_id: categoriaId });
  }

  const iguais = oferta
    ? linhas.filter((x) => x.id !== oferta.linha.id && !x.categoria_id && x.tipo === 'saida' &&
        x.descricao.toLowerCase().replace(/\s+/g, ' ').includes(oferta.padrao)).length
    : 0;

  async function criarRegra() {
    const r = await fetch('/api/financas/regra', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ padrao: oferta.padrao, categoria_id: oferta.categoria_id }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setAviso({ tom: 'erro', texto: j.erro ?? 'Não consegui criar a regra.' }); return; }
    const p = j.padrao;
    setLinhas((ls) => ls.map((x) => (!x.categoria_id && x.tipo === 'saida' &&
      x.descricao.toLowerCase().replace(/\s+/g, ' ').includes(p) ? { ...x, categoria_id: oferta.categoria_id } : x)));
    setAviso({ tom: 'ok', texto: `Regra criada: “${p}” → ${catPor[oferta.categoria_id]?.nome}. ${j.aplicadas} lançamento(s) classificados agora, e as próximas sincronizações já chegam assim.` });
    setOferta(null);
  }

  function exportar() {
    const blob = new Blob([csv(filtradas, cats)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `transacoes-${periodo === '12m' ? 'ultimos-12-meses' : mes.slice(0, 7)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const grupos = [...new Set(cats.map((c) => c.grupo ?? '_'))];
  const opcoesCat = (
    <>
      {grupos.map((g) => (
        <optgroup key={g} label={NOME_GRUPO[g] ?? 'Outras'}>
          {cats.filter((c) => (c.grupo ?? '_') === g && c.tipo !== 'entrada').map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
        </optgroup>
      ))}
      <optgroup label="Entradas">
        {cats.filter((c) => c.tipo === 'entrada').map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
      </optgroup>
    </>
  );

  const visiveis = filtradas.slice(0, pagina * POR_PAGINA);
  const doze = periodo === '12m';
  const semCat = linhas.filter((l) => l.tipo === 'saida' && !l.categoria_id && l.valor > 0);
  const semCatValor = semCat.reduce((a, l) => a + l.valor, 0);
  const chaveOrdem = `${ordem.campo}:${ordem.dir}`;
  const porDia = ordem.campo === 'data_compra';
  const temFiltro = Object.values(f).some(Boolean);
  const maisAberto = mais || f.grupo || f.tipo || f.pessoa;

  // linhas da tabela, com cabeçalho de dia quando a ordem é por data
  const corpo = [];
  let diaAnt = null;
  for (const l of visiveis) {
    if (porDia && l.data_compra !== diaAnt) {
      diaAnt = l.data_compra;
      corpo.push(<tr key={`d-${l.data_compra}-${corpo.length}`} className="dia"><th colSpan={3} scope="rowgroup">{diaSemana(l.data_compra)}</th></tr>);
    }
    const retorno = l.tipo === 'saida' && l.valor < 0;
    const detalhes = [
      !porDia && dataCurta(l.data_compra),
      contaNome[l.conta] ?? l.conta,
      l.pessoa,
      l.parcela_total > 1 && `parcela ${l.parcela_num} de ${l.parcela_total}`,
      l.automatico || (l.conciliado === false && 'ainda pendente no banco'),
      l.tipo === 'transferencia' && 'entre as suas contas, não é gasto',
      retorno && 'dinheiro que voltou (venda ou estorno)',
      doze && `conta em ${rotuloMes(l.mes_ref)}`,
    ].filter(Boolean);
    const cat = l.tipo === 'transferencia' ? null
      : <CelulaCategoria l={l} catPor={catPor} opcoes={opcoesCat} aoTrocar={trocar} />;
    corpo.push(
      <tr key={l.id} className={l.categoria_id || l.tipo !== 'saida' ? undefined : 'sem-cat'}>
        <td>
          {l.descricao}
          <div className="detalhe">{detalhes.join(' · ')}</div>
          {cat && <div className="cat-movel">{cat}</div>}
        </td>
        <td className="c-cat">{cat ?? <span className="muted">—</span>}</td>
        <td className={`num tnum ${l.tipo === 'entrada' || retorno ? 'pos' : l.tipo === 'transferencia' ? 'muted' : ''}`}>
          {/* retorno (venda de item, estorno): saída negativa, abate o gasto */}
          {l.tipo === 'entrada' || retorno ? '+' : l.tipo === 'saida' ? '−' : ''}{brl(Math.abs(l.valor))}
        </td>
      </tr>,
    );
  }

  return (
    <Layout ativo="transacoes" titulo="Transações" largo
            sub={doze ? 'Últimos 12 meses.' : `Tudo que entrou e saiu em ${mesLongo(mes).split(' de ')[0]}, de todas as contas e cartões.`}
            acoes={
              <div className="acoes-tr">
                <nav className="alterna" aria-label="período">
                  <a href={`/financas/transacoes?mes=${mes.slice(0, 7)}`} className={doze ? undefined : 'ativa'} aria-current={doze ? undefined : 'page'}>Um mês</a>
                  <a href="/financas/transacoes?periodo=12m" className={doze ? 'ativa' : undefined} aria-current={doze ? 'page' : undefined}>12 meses</a>
                </nav>
                {!doze && <SeletorMes mes={mes} base="/financas/transacoes" />}
              </div>
            }>

      <section className="bloco resumo-tr" aria-label="totais">
        <div><span className="papel">Saiu</span><p className="grande tnum">R$ {brl(tot.sai)}</p></div>
        <div><span className="papel">Entrou</span><p className="grande tnum pos">R$ {brl(tot.ent)}</p></div>
        <div><span className="papel">Entre as suas contas</span><p className="grande tnum muted">R$ {brl(tot.tr)}</p>
          <span className="detalhe">Pix de uma conta sua para outra. Não é gasto.</span></div>
        <p className="papel quantos">{temFiltro ? `${filtradas.length} de ${linhas.length} lançamentos, com os filtros abaixo.` : `${linhas.length} lançamentos.`}</p>
      </section>

      {semCat.length > 0 && f.categoria !== '_sem' && (
        <p className="pendente-tr">
          {semCat.length} {semCat.length === 1 ? 'compra está' : 'compras estão'} sem categoria (R$ {brl(semCatValor)}) e {semCat.length === 1 ? 'fica' : 'ficam'} fora do orçamento.{' '}
          <button type="button" className="bt" onClick={() => { setF({ categoria: '_sem' }); setPagina(1); }}>Mostrar só elas</button>
        </p>
      )}
      {f.categoria === '_sem' && (
        <p className="pendente-tr">Mostrando só as compras sem categoria. Clique em “escolher categoria” em cada uma; dá para criar uma regra para as próximas iguais.</p>
      )}

      {aviso && (
        <div className={`aviso aviso-${aviso.tom}`} role="status">
          {aviso.texto} <button className="bt" onClick={() => setAviso(null)} aria-label="fechar">×</button>
        </div>
      )}
      {oferta && (
        <div className="aviso aviso-oferta" role="dialog" aria-label="criar regra">
          <div>✓ Categoria salva. Usar <strong>{catPor[oferta.categoria_id]?.nome}</strong> também em tudo que tiver no nome</div>
          <input value={oferta.padrao} onChange={(e) => setOferta((o) => ({ ...o, padrao: e.target.value.toLowerCase() }))}
                 aria-label="texto que a descrição precisa ter" style={{ minWidth: 220 }} />
          <span className="muted">{iguais === 0 ? 'nenhuma outra sem categoria agora' : `${iguais} sem categoria agora`}, e as próximas que chegarem</span>
          <button className="bt prim" onClick={criarRegra} disabled={oferta.padrao.trim().length < 3}>Criar regra</button>
          <button className="bt" onClick={() => setOferta(null)}>Só esta</button>
        </div>
      )}

      <section className="bloco" style={{ padding: 0 }}>
        <div className="filtros">
          <input type="search" placeholder="Buscar pela descrição" value={f.q ?? ''} onChange={(e) => muda('q', e.target.value)}
                 aria-label="buscar pela descrição" className="busca" />
          <select value={f.categoria ?? ''} onChange={(e) => muda('categoria', e.target.value)} aria-label="categoria">
            <option value="">Todas as categorias</option>
            <option value="_sem">Sem categoria</option>
            {cats.map((c) => <option key={c.slug} value={c.slug}>{c.nome}</option>)}
          </select>
          <select value={f.conta ?? ''} onChange={(e) => muda('conta', e.target.value)} aria-label="conta">
            <option value="">Todas as contas e cartões</option>
            {(cad?.contas ?? []).filter((c) => linhas.some((l) => l.conta === c.slug))
              .map((c) => <option key={c.slug} value={c.slug}>{c.nome}</option>)}
          </select>
          <select value={chaveOrdem} onChange={(e) => { const [campo, dir] = e.target.value.split(':'); setOrdem({ campo, dir: Number(dir) }); }} aria-label="ordem">
            <option value="data_compra:-1">Mais recentes primeiro</option>
            <option value="data_compra:1">Mais antigas primeiro</option>
            <option value="valor:1">Maiores gastos primeiro</option>
            <option value="valor:-1">Maiores entradas primeiro</option>
            <option value="descricao:1">Descrição, de A a Z</option>
          </select>
          {maisAberto ? (
            <>
              <select value={f.grupo ?? ''} onChange={(e) => muda('grupo', e.target.value)} aria-label="grupo">
                <option value="">Todos os grupos</option>
                {(cad?.grupos ?? []).map((g) => <option key={g.slug} value={g.slug}>{g.nome}</option>)}
              </select>
              <select value={f.tipo ?? ''} onChange={(e) => muda('tipo', e.target.value)} aria-label="tipo">
                <option value="">Entradas, saídas e transferências</option>
                <option value="saida">Só saídas</option>
                <option value="entrada">Só entradas</option>
                <option value="retorno">Só dinheiro que voltou (vendas e estornos)</option>
                <option value="transferencia">Só transferências entre as suas contas</option>
              </select>
              <select value={f.pessoa ?? ''} onChange={(e) => muda('pessoa', e.target.value)} aria-label="pessoa">
                <option value="">Todas as pessoas</option>
                {(cad?.pessoas ?? []).map((p) => <option key={p.apelido} value={p.apelido}>{p.apelido}</option>)}
                <option value="_">Sem pessoa</option>
              </select>
            </>
          ) : (
            <button type="button" className="bt" onClick={() => setMais(true)}>Mais filtros</button>
          )}
          {temFiltro && <button type="button" className="bt" onClick={() => { setF({}); setPagina(1); }}>Limpar filtros</button>}
          <button type="button" className="bt" onClick={exportar} disabled={!filtradas.length}>Baixar planilha (CSV)</button>
        </div>
        <table className="planilha">
          <thead>
            <tr><th scope="col">Descrição</th><th scope="col" className="c-cat">Categoria</th><th scope="col" className="num">Valor</th></tr>
          </thead>
          <tbody>
            {corpo}
            {!visiveis.length && <tr><td colSpan="3" className="vazio" style={{ padding: 20 }}>Nada com esses filtros.</td></tr>}
          </tbody>
        </table>
        {filtradas.length > visiveis.length && (
          <div style={{ padding: 14, textAlign: 'center' }}>
            <button className="bt" onClick={() => setPagina((p) => p + 1)}>
              Mostrar mais ({filtradas.length - visiveis.length} restantes)
            </button>
          </div>
        )}
      </section>

      <style jsx global>{`
        .viz-root .acoes-tr { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
        .viz-root .alterna { display: inline-flex; border: 1px solid var(--linha); border-radius: 8px; overflow: hidden; }
        .viz-root .alterna a { text-decoration: none; padding: 6px 12px; font-size: 0.86rem; color: var(--ink-2); background: var(--surface); }
        .viz-root .alterna a.ativa { background: var(--ink); color: var(--surface); font-weight: 600; }
        .viz-root .resumo-tr { display: flex; gap: 10px 48px; flex-wrap: wrap; align-items: flex-start; }
        .viz-root .resumo-tr .grande { margin: 2px 0 0; }
        .viz-root .resumo-tr .quantos { flex-basis: 100%; margin: 0; }
        .viz-root .pendente-tr { margin: 0 0 16px; padding: 10px 14px; border-radius: 9px; font-size: 0.9rem;
          background: color-mix(in srgb, var(--atencao) 12%, transparent); display: flex; gap: 10px;
          align-items: center; flex-wrap: wrap; }
        .viz-root .filtros { display: flex; flex-wrap: wrap; gap: 8px; padding: 14px; border-bottom: 1px solid var(--linha); }
        .viz-root .filtros .busca { flex: 2 1 220px; }
        .viz-root .filtros select { flex: 1 1 170px; }
        .viz-root .planilha thead th { padding: 9px 14px; }
        .viz-root .planilha td { padding: 8px 14px; }
        .viz-root .planilha td.num { white-space: nowrap; width: 1%; font-size: 0.92rem; }
        .viz-root .planilha td.c-cat { width: 1%; white-space: nowrap; }
        .viz-root .planilha tr.dia th { padding: 14px 14px 5px; font-size: 0.82rem; font-weight: 600; color: var(--ink);
          background: var(--surface); }
        .viz-root .planilha tr.sem-cat td { background: color-mix(in srgb, var(--atencao) 8%, transparent); }
        .viz-root .cat-movel { display: none; margin-top: 4px; }
        .viz-root .sel-cat { padding: 3px 6px; font-size: 0.82rem; max-width: 210px; }
        .viz-root .cel-cat { font: inherit; font-size: 0.82rem; background: var(--plano); border: 1px solid transparent;
          border-radius: 999px; padding: 3px 10px; cursor: pointer; color: var(--ink); text-align: left; }
        .viz-root .cel-cat:hover { border-color: var(--ink-3); }
        .viz-root .cel-cat.vazio-cat { background: transparent; color: var(--atencao-texto); border: 1px dashed var(--atencao); font-weight: 600; }
        .viz-root .aviso { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; padding: 10px 14px;
          border-radius: 9px; margin-bottom: 14px; font-size: 0.88rem; border: 1px solid var(--linha); background: var(--surface); }
        .viz-root .aviso-ok { box-shadow: inset 4px 0 0 var(--ok); }
        .viz-root .aviso-erro { box-shadow: inset 4px 0 0 var(--critico); }
        .viz-root .aviso-oferta { box-shadow: inset 4px 0 0 var(--s-custo_fixo); }
        @media (max-width: 640px) {
          .viz-root .planilha .c-cat { display: none; }
          .viz-root .cat-movel { display: block; }
          .viz-root .planilha td { padding: 8px 10px; }
          .viz-root .resumo-tr { gap: 8px 28px; }
        }
      `}</style>
    </Layout>
  );
}

const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const diaSemana = (iso) => `${SEM[new Date(`${iso}T12:00:00Z`).getUTCDay()]}, ${dataCurta(iso)}`;

export async function getServerSideProps({ req, query }) {
  if (!process.env.FINANCAS_SENHA || !autenticado(req)) return { props: { ok: false, erro: null } };
  try {
    const hoje = new Date();
    const atual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-01`;
    const mes = mesValido(query.mes) ?? atual;
    const periodo = query.periodo === '12m' ? '12m' : 'mes';
    // 12 meses de verdade: os 11 anteriores + o atual. Antes pegava todos os
    // meses com dado, e o primeiro, incompleto (só salário, sem o cartão),
    // inflava a sobra.
    const menos11 = (() => { const [a, m] = atual.split('-').map(Number); const d = new Date(Date.UTC(a, m - 12, 1)); return d.toISOString().slice(0, 10); })();
    const de = periodo === '12m' ? menos11 : mes;
    const ate = periodo === '12m' ? atual : mes;
    const [linhas, cad] = await Promise.all([transacoes({ de, ate }), cadastros()]);
    const filtroInicial = {};
    for (const k of ['categoria', 'conta', 'pessoa', 'tipo', 'grupo', 'q']) {
      if (typeof query[k] === 'string' && query[k].length <= 60) filtroInicial[k] = query[k];
    }
    return { props: { ok: true, linhas, cad, mes, periodo, filtroInicial } };
  } catch (e) {
    console.error('transações falhou:', e);
    return { props: { ok: false, erro: 'Não consegui ler o banco agora.' } };
  }
}
