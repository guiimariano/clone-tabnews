// /rubinot/simulador — simulador da Wheel of Destiny do Druid.
import Layout from "../../components/rubinot/Layout.js";
import SimuladorRoda from "../../components/rubinot/SimuladorRoda.js";
import { menuComRotas } from "../../lib/rubinot/docs.js";

export default function Simulador({ menu }) {
  return (
    <Layout menu={menu} atual="/rubinot/simulador" titulo="Simulador da Roda">
      <div className="doc">
        <h1>Simulador da Roda do Destino — Druid</h1>
        <p>
          Monte a roda, escolha as gemas e veja Dedication, Conviction, stages
          das revelations e o Damage &amp; Healing total. A build fica no link
          da página: é só copiar e mandar.
        </p>
      </div>
      <SimuladorRoda />
    </Layout>
  );
}

export function getStaticProps() {
  return { props: { menu: menuComRotas() } };
}
