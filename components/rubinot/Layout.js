import Head from "next/head";
import Link from "next/link";

function Menu({ menu, atual }) {
  return (
    <nav aria-label="Wiki RubinOT">
      {menu.map((g) => (
        <div className="grupo" key={g.grupo}>
          <div className="grupo-titulo">{g.grupo}</div>
          <ul>
            {g.itens.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className={i.href === atual ? "ativo" : undefined}
                  aria-current={i.href === atual ? "page" : undefined}
                >
                  {i.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function Layout({ menu, atual, titulo, children }) {
  const rotuloAtual = menu
    .flatMap((g) => g.itens)
    .find((i) => i.href === atual)?.rotulo;
  return (
    <div className="rb-root">
      <Head>
        <title>{`${titulo} · RubinOT Druid Wiki`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Wiki de Druid no RubinOT: Roda do Destino, gemas, equipamentos e hunts."
        />
      </Head>

      <header className="rb-topo">
        <Link href="/rubinot" className="rb-marca">
          <span className="rb-gema" aria-hidden="true" />
          RubinOT <span className="sub">· Druid Wiki</span>
        </Link>
      </header>

      <div className="rb-corpo">
        <aside className="rb-lateral">
          <Menu menu={menu} atual={atual} />
        </aside>

        <details className="rb-menu-mobile">
          <summary>Menu · {rotuloAtual ?? titulo}</summary>
          <Menu menu={menu} atual={atual} />
        </details>

        <main className="rb-conteudo">{children}</main>
      </div>

      <style jsx global>{`
        :root {
          --rb-fundo: #fbfaf8;
          --rb-painel: #ffffff;
          --rb-texto: #1f2328;
          --rb-suave: #5b6169;
          --rb-borda: #e3e0db;
          --rb-ruby: #b4234b;
          --rb-ruby-suave: #fbe9ee;
          --rb-codigo: #f3f1ee;
        }
        @media (prefers-color-scheme: dark) {
          :root {
            --rb-fundo: #14161a;
            --rb-painel: #1b1e23;
            --rb-texto: #e7e9ec;
            --rb-suave: #a0a6ae;
            --rb-borda: #2e333a;
            --rb-ruby: #f0688e;
            --rb-ruby-suave: #3a1e28;
            --rb-codigo: #23272d;
          }
        }
        html,
        body {
          margin: 0;
          background: var(--rb-fundo);
        }
        .rb-root {
          color: var(--rb-texto);
          font:
            16px/1.6 system-ui,
            -apple-system,
            "Segoe UI",
            Roboto,
            sans-serif;
          min-height: 100vh;
        }
        .rb-topo {
          position: sticky;
          top: 0;
          z-index: 10;
          background: var(--rb-painel);
          border-bottom: 1px solid var(--rb-borda);
          padding: 12px 24px;
        }
        .rb-marca {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 18px;
          color: var(--rb-texto);
          text-decoration: none;
        }
        .rb-marca .sub {
          font-weight: 400;
          color: var(--rb-suave);
        }
        .rb-gema {
          width: 14px;
          height: 14px;
          background: var(--rb-ruby);
          transform: rotate(45deg);
          border-radius: 2px;
        }
        .rb-corpo {
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr);
          max-width: 1280px;
          margin: 0 auto;
        }
        .rb-lateral {
          position: sticky;
          top: 53px;
          align-self: start;
          height: calc(100vh - 53px);
          overflow-y: auto;
          padding: 24px 16px 40px 24px;
          border-right: 1px solid var(--rb-borda);
        }
        .rb-menu-mobile {
          display: none;
        }
        .grupo {
          margin-bottom: 20px;
        }
        .grupo-titulo {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--rb-suave);
          margin: 0 0 6px 8px;
        }
        .grupo ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .grupo a {
          display: block;
          padding: 5px 8px;
          border-radius: 6px;
          color: var(--rb-texto);
          text-decoration: none;
          font-size: 14.5px;
        }
        .grupo a:hover {
          background: var(--rb-codigo);
        }
        .grupo a.ativo {
          background: var(--rb-ruby-suave);
          color: var(--rb-ruby);
          font-weight: 600;
        }

        .rb-conteudo {
          padding: 32px 48px 80px;
          min-width: 0;
        }
        .doc {
          max-width: 860px;
        }
        .doc h1 {
          font-size: 32px;
          line-height: 1.2;
          margin: 0 0 20px;
        }
        .doc h2 {
          font-size: 23px;
          margin: 40px 0 12px;
          padding-top: 8px;
          border-top: 1px solid var(--rb-borda);
        }
        .doc h3 {
          font-size: 18px;
          margin: 28px 0 8px;
        }
        .doc a {
          color: var(--rb-ruby);
        }
        .doc hr {
          border: 0;
          border-top: 1px solid var(--rb-borda);
          margin: 32px 0;
        }
        .doc blockquote {
          margin: 16px 0;
          padding: 10px 16px;
          border-left: 3px solid var(--rb-ruby);
          background: var(--rb-ruby-suave);
          border-radius: 0 6px 6px 0;
        }
        .doc blockquote p {
          margin: 4px 0;
        }
        .doc code {
          font:
            13.5px/1.4 ui-monospace,
            SFMono-Regular,
            Consolas,
            monospace;
          background: var(--rb-codigo);
          padding: 1px 5px;
          border-radius: 4px;
        }
        .doc pre {
          background: var(--rb-codigo);
          padding: 14px 16px;
          border-radius: 8px;
          overflow-x: auto;
        }
        .doc pre code {
          background: none;
          padding: 0;
        }
        .doc .tabela {
          overflow-x: auto;
          margin: 16px 0;
          border: 1px solid var(--rb-borda);
          border-radius: 8px;
        }
        .doc table {
          border-collapse: collapse;
          width: 100%;
          font-size: 14.5px;
        }
        .doc th,
        .doc td {
          padding: 8px 12px;
          border-bottom: 1px solid var(--rb-borda);
          text-align: left;
          vertical-align: top;
        }
        .doc th {
          background: var(--rb-codigo);
          font-weight: 600;
          white-space: nowrap;
        }
        .doc tr:last-child td {
          border-bottom: 0;
        }
        .doc li {
          margin: 3px 0;
        }

        .navegacao {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          max-width: 860px;
          margin-top: 56px;
          padding-top: 20px;
          border-top: 1px solid var(--rb-borda);
        }
        .navegacao a {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid var(--rb-borda);
          border-radius: 8px;
          color: var(--rb-texto);
          text-decoration: none;
          background: var(--rb-painel);
        }
        .navegacao a:hover {
          border-color: var(--rb-ruby);
        }
        .navegacao small {
          display: block;
          color: var(--rb-suave);
          font-size: 12px;
        }
        .navegacao .prox {
          text-align: right;
        }

        @media (max-width: 860px) {
          .rb-corpo {
            display: block;
          }
          .rb-lateral {
            display: none;
          }
          .rb-menu-mobile {
            display: block;
            margin: 0;
            padding: 0 16px;
            background: var(--rb-painel);
            border-bottom: 1px solid var(--rb-borda);
          }
          .rb-menu-mobile summary {
            padding: 12px 0;
            cursor: pointer;
            font-weight: 600;
          }
          .rb-menu-mobile nav {
            padding-bottom: 12px;
          }
          .rb-conteudo {
            padding: 20px 16px 60px;
          }
          .doc h1 {
            font-size: 26px;
          }
        }
      `}</style>
    </div>
  );
}
