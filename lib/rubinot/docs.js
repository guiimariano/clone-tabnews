// Wiki /rubinot — lê os .md de docs/rubinot no build e converte para HTML.
// Só roda no servidor (getStaticProps/getStaticPaths).
import fs from "fs";
import path from "path";
import { Marked, Renderer } from "marked";

const RAIZ = path.join(process.cwd(), "docs", "rubinot");

// Ordem e rótulos do menu. `arquivo` é relativo a docs/rubinot.
export const MENU = [
  { grupo: "Início", itens: [{ arquivo: "README.md", rotulo: "Visão geral" }] },
  {
    grupo: "Servidor",
    itens: [{ arquivo: "01-servidor-rubinot.md", rotulo: "RubinOT" }],
  },
  {
    grupo: "Druid",
    itens: [
      { arquivo: "02-druid-visao-geral.md", rotulo: "Magias e stances" },
      { arquivo: "05-equipamentos.md", rotulo: "Equipamentos" },
      { arquivo: "06-hunts.md", rotulo: "Hunts" },
    ],
  },
  {
    grupo: "Roda do Destino",
    itens: [
      { href: "/rubinot/simulador", rotulo: "Simulador da roda" },
      { arquivo: "03-roda-do-destino.md", rotulo: "Resumo" },
      { arquivo: "wheel/01-mecanica.md", rotulo: "Mecânica" },
      { arquivo: "wheel/02-mapa-druid.md", rotulo: "Mapa das fatias" },
      { arquivo: "wheel/03-valor-relativo.md", rotulo: "D&H × gemas (FAQ)" },
      { arquivo: "wheel/04-gemas-e-mods-druid.md", rotulo: "Mods do druid" },
      { arquivo: "wheel/05-builds.md", rotulo: "Builds" },
      { arquivo: "04-gemas.md", rotulo: "Gem Atelier" },
    ],
  },
  {
    grupo: "Sobre",
    itens: [
      { arquivo: "07-fontes-e-pendencias.md", rotulo: "Fontes e pendências" },
      { arquivo: "08-esqueleto-da-pagina.md", rotulo: "Esqueleto da página" },
    ],
  },
];

// Só os itens que são docs .md (o simulador é uma página própria).
const TODOS = MENU.flatMap((g) => g.itens).filter((i) => i.arquivo);

// 'wheel/01-mecanica.md' -> '/rubinot/wheel/01-mecanica'; README -> '/rubinot'
export function rotaDe(arquivo) {
  const semExt = arquivo.replace(/\.md$/, "");
  return semExt === "README" ? "/rubinot" : `/rubinot/${semExt}`;
}

export function slugs() {
  return TODOS.map((i) => i.arquivo.replace(/\.md$/, "")).filter(
    (s) => s !== "README",
  );
}

function arquivoDoSlug(slug = []) {
  const alvo = slug.length ? `${slug.join("/")}.md` : "README.md";
  return TODOS.find((i) => i.arquivo === alvo)?.arquivo ?? null;
}

// Link relativo dentro dos docs -> rota do site.
function resolverLink(href, arquivoAtual) {
  if (!href || /^(https?:|mailto:|#)/.test(href)) return href;
  const [alvo, ancora] = href.split("#");
  let rel = path.posix.normalize(
    path.posix.join(path.posix.dirname(arquivoAtual), alvo),
  );
  if (rel.endsWith("/") || !rel.endsWith(".md")) {
    // link para pasta: vai para o primeiro doc dela no menu
    const pasta = rel.replace(/\/$/, "") + "/";
    rel = TODOS.find((i) => i.arquivo.startsWith(pasta))?.arquivo ?? rel;
  }
  if (!TODOS.some((i) => i.arquivo === rel)) return href;
  return rotaDe(rel) + (ancora ? `#${ancora}` : "");
}

export function carregarDoc(slug) {
  const arquivo = arquivoDoSlug(slug);
  if (!arquivo) return null;
  const md = fs.readFileSync(path.join(RAIZ, arquivo), "utf8");

  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      link({ href, title, tokens }) {
        const texto = this.parser.parseInline(tokens);
        const destino = resolverLink(href, arquivo);
        const externo = /^https?:/.test(destino);
        const t = title ? ` title="${title}"` : "";
        return externo
          ? `<a href="${destino}"${t} target="_blank" rel="noopener noreferrer">${texto}</a>`
          : `<a href="${destino}"${t}>${texto}</a>`;
      },
      table(token) {
        // envolve tabelas para rolar no celular
        const html = Renderer.prototype.table.call(this, token);
        return `<div class="tabela">${html}</div>`;
      },
    },
  });

  const titulo = (md.match(/^#\s+(.+)$/m)?.[1] ?? "RubinOT").trim();
  const idx = TODOS.findIndex((i) => i.arquivo === arquivo);
  const vizinho = (i) =>
    TODOS[i]
      ? { rotulo: TODOS[i].rotulo, href: rotaDe(TODOS[i].arquivo) }
      : null;

  return {
    arquivo,
    rota: rotaDe(arquivo),
    titulo,
    html: marked.parse(md),
    anterior: vizinho(idx - 1),
    proximo: vizinho(idx + 1),
  };
}

export function menuComRotas() {
  return MENU.map((g) => ({
    grupo: g.grupo,
    itens: g.itens.map((i) => ({
      rotulo: i.rotulo,
      href: i.href ?? rotaDe(i.arquivo),
      arquivo: i.arquivo ?? null,
    })),
  }));
}
