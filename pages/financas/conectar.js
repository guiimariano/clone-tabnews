// GERADO por financas-casal/scripts/sync-webhook.mjs — não edite aqui.
// A fonte e os testes ficam no projeto privado financas-casal.
// /financas/conectar — conecta bancos via Pluggy Connect (Open Finance).
//
// O widget roda no navegador mas não vê credencial nenhuma: pede ao
// nosso servidor um connect token de curta duração (rota autenticada),
// e no fim devolve só o id da conexão, que o servidor confirma na Pluggy.
import { useState } from 'react';
import Script from 'next/script';
import { Layout, Portao } from '../../components/financas/base.js';
import { autenticado } from '../../lib/financas/auth.js';
import { configurado } from '../../lib/financas/pluggy.js';
import { q } from '../../lib/financas/pg.js';

const ROTULO_STATUS = {
  UPDATED: 'em dia',
  UPDATING: 'atualizando agora',
  LOGIN_ERROR: 'precisa autorizar de novo',
  OUTDATED: 'desatualizada',
  WAITING_USER_INPUT: 'esperando você no app do banco',
};
const OK_STATUS = new Set(['UPDATED', 'UPDATING']);

export default function Conectar({ ok, pluggy, itens }) {
  const [carregado, setCarregado] = useState(false);
  const [msg, setMsg] = useState(null);
  const [lista, setLista] = useState(itens ?? []);
  const [ocupado, setOcupado] = useState(false);

  if (!ok) return <Portao />;

  async function abrir(itemId) {
    setOcupado(true);
    setMsg(null);
    try {
      const r = await fetch('/api/financas/pluggy/connect-token', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(itemId ? { itemId } : {}),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.erro ?? 'falhou');

      const widget = new window.PluggyConnect({
        connectToken: j.accessToken,
        // Sem o banco de teste da Pluggy: os bancos reais já estão conectados.
        includeSandbox: false,
        ...(itemId ? { updateItem: itemId } : {}),
        onSuccess: async (itemData) => {
          const s = await fetch('/api/financas/pluggy/item', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ itemId: itemData.item.id }),
          });
          const sj = await s.json();
          if (!s.ok) return setMsg({ tom: 'erro', texto: `Conectou, mas não consegui registrar: ${sj.erro}` });
          setMsg({ tom: 'ok', texto: `Conectado: ${sj.banco ?? 'banco'} (${ROTULO_STATUS[sj.status] ?? sj.status}).` });
          setLista((l) => [
            { item_id: itemData.item.id, conector: sj.banco, status: sj.status },
            ...l.filter((x) => x.item_id !== itemData.item.id),
          ]);
        },
        onError: (erro) => {
          console.error('Pluggy Connect:', erro);
          setMsg({ tom: 'erro', texto: `A conexão falhou: ${erro?.message ?? 'erro desconhecido'}` });
        },
      });
      widget.init();
    } catch (e) {
      setMsg({ tom: 'erro', texto: e.message });
    } finally {
      setOcupado(false);
    }
  }

  return (
    <Layout ativo="conectar" titulo="Bancos" sub="As contas e cartões que o painel lê pelo Open Finance.">
      <Script src="https://cdn.pluggy.ai/pluggy-connect/latest/pluggy-connect.js"
              strategy="afterInteractive" onLoad={() => setCarregado(true)} />

      <section className="bloco c" aria-labelledby="t-conex">
        <div className="bloco-topo">
          <h2 id="t-conex">Conexões</h2>
          {pluggy && (
            <button onClick={() => abrir()} disabled={!carregado || ocupado}>
              {carregado ? (ocupado ? 'Abrindo…' : 'Conectar outro banco') : 'Carregando…'}
            </button>
          )}
        </div>
        {!pluggy && (
          <p className="aviso">A Pluggy ainda não está configurada no servidor: faltam as variáveis
            {' '}<code>PLUGGY_CLIENT_ID</code> e <code>PLUGGY_CLIENT_SECRET</code>.</p>
        )}
        {msg && <p className={`msg ${msg.tom}`} role="status">{msg.texto}</p>}

        {lista.length === 0 ? <p className="vazio">Nenhum banco conectado ainda. Use o botão acima.</p> : (
          <ul className="conexoes">
            {lista.map((i) => {
              const bom = OK_STATUS.has(i.status);
              return (
                <li key={i.item_id}>
                  <div>
                    <strong>{i.conector ?? 'Banco'}</strong>
                    <p className={`cobre ${bom ? 'sim' : 'nao'}`}>{bom ? '✓ ' : '⚠ '}{ROTULO_STATUS[i.status] ?? i.status ?? 'situação desconhecida'}</p>
                  </div>
                  {pluggy && !bom && (
                    <button className="mini" onClick={() => abrir(i.item_id)} disabled={!carregado || ocupado}>Autorizar de novo</button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="bloco" aria-labelledby="t-como">
        <h2 id="t-como">Como funciona</h2>
        <ul className="como">
          <li>A autorização acontece no app do banco. Nenhuma senha passa por aqui.</li>
          <li>Os saldos e as compras são lidos todo dia às 7h. O painel só lê: não faz pagamento nem transferência.</li>
          <li>A autorização vale por até 12 meses. Quando vencer, a conexão aparece com ⚠ e o botão para autorizar de novo.</li>
        </ul>
      </section>
      <Estilo />
    </Layout>
  );
}

export async function getServerSideProps({ req }) {
  if (!process.env.FINANCAS_SENHA || !autenticado(req)) return { props: { ok: false } };
  let itens = [];
  try {
    const r = await q(`select item_id, conector, status from public.pluggy_items
                        where ativo order by created_at desc`);
    itens = r.rows;
  } catch (e) {
    console.error('pluggy_items:', e.message);
  }
  return { props: { ok: true, pluggy: configurado(), itens } };
}

function Estilo() {
  return (
    <style jsx global>{`
      .viz-root .c button { font: inherit; font-size: 0.9rem; padding: 8px 14px; border-radius: 8px; border: 0;
        background: var(--s-custo_fixo); color: #fff; cursor: pointer; }
      .viz-root .c button:disabled { opacity: 0.5; cursor: default; }
      .viz-root .c button.mini { padding: 5px 12px; font-size: 0.85rem; }
      .viz-root .c .msg { padding: 10px 12px; border-radius: 8px; border: 1px solid var(--linha); font-size: 0.9rem; }
      .viz-root .c .msg.ok { box-shadow: inset 4px 0 0 var(--ok); }
      .viz-root .c .msg.erro { box-shadow: inset 4px 0 0 var(--critico); }
      .viz-root .c .aviso { box-shadow: inset 4px 0 0 var(--atencao); padding: 10px 12px; border-radius: 8px; }
      .viz-root .conexoes { list-style: none; margin: 0; padding: 0; }
      .viz-root .conexoes li { display: flex; justify-content: space-between; align-items: center; gap: 12px;
        padding: 12px 0; border-top: 1px solid var(--linha); }
      .viz-root .conexoes li:first-child { border-top: 0; }
      .viz-root .cobre { margin: 3px 0 0; font-size: 0.85rem; font-weight: 500; }
      .viz-root .cobre.sim { color: var(--entrada); }
      .viz-root .cobre.nao { color: var(--critico); }
      .viz-root .como { margin: 8px 0 0; padding-left: 18px; font-size: 0.9rem; color: var(--ink-2); line-height: 1.55; max-width: 72ch; }
    `}</style>
  );
}
