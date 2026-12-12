// /rubinot — wiki de Druid no RubinOT, gerada a partir de docs/rubinot/*.md.
import Link from "next/link";
import Layout from "../../components/rubinot/Layout.js";
import { carregarDoc, menuComRotas, slugs } from "../../lib/rubinot/docs.js";

export default function PaginaRubinot({ doc, menu }) {
  return (
    <Layout menu={menu} atual={doc.rota} titulo={doc.titulo}>
      <article className="doc" dangerouslySetInnerHTML={{ __html: doc.html }} />
      <nav className="navegacao" aria-label="páginas vizinhas">
        {doc.anterior ? (
          <Link href={doc.anterior.href}>
            <small>← anterior</small>
            {doc.anterior.rotulo}
          </Link>
        ) : (
          <span />
        )}
        {doc.proximo ? (
          <Link href={doc.proximo.href} className="prox">
            <small>próxima →</small>
            {doc.proximo.rotulo}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </Layout>
  );
}

export function getStaticPaths() {
  return {
    paths: [
      { params: { slug: [] } },
      ...slugs().map((s) => ({ params: { slug: s.split("/") } })),
    ],
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const doc = carregarDoc(params.slug ?? []);
  if (!doc) return { notFound: true };
  return { props: { doc, menu: menuComRotas() } };
}
