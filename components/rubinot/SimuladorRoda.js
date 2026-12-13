import { useEffect, useMemo, useState } from "react";
import {
  calcular,
  codificar,
  decodificar,
  conectadas,
  liberada,
} from "../../lib/rubinot/roda-logica.js";
import {
  DOMINIOS,
  ORDEM_DOMINIOS,
  DEDICATION,
  CONVICTIONS,
  FATIAS,
  FATIA,
  REVELATION_TXT,
  QUALIDADE_VESSEL,
  GRADES,
  BASIC,
  SUPREME,
  fmt,
} from "../../lib/rubinot/roda.js";
import { BUILDS } from "../../lib/rubinot/builds.js";

const R = [46, 102, 158, 214, 270, 326];
const CHAVE_PRESETS = "rubinot-roda-presets";
const VAZIO = {
  level: 600,
  extras: 0,
  gradeIV: 0,
  pontos: {},
  gemas: Array(8).fill(null),
  grades: {},
};

// ---------- geometria ----------
function ponto(r, graus) {
  const a = (graus * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)];
}
function setor(r1, r2, a1, a2) {
  const [x1, y1] = ponto(r2, a1);
  const [x2, y2] = ponto(r2, a2);
  const [x3, y3] = ponto(r1, a2);
  const [x4, y4] = ponto(r1, a1);
  const grande = a2 - a1 > 180 ? 1 : 0;
  return `M${x1},${y1} A${r2},${r2} 0 ${grande} 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 ${grande} 0 ${x4},${y4} Z`;
}

// ícones recortados da roda do jogo (public/rubinot/roda)
function iconeConv(f) {
  const nome = f.conv === "rm" ? `rm_${f.dom}` : f.conv;
  return `/rubinot/roda/${nome}.png`;
}

// ---------- componente ----------
export default function SimuladorRoda() {
  const [s, setS] = useState(VAZIO);
  const [sel, setSel] = useState(null);
  const [hover, setHover] = useState(null);
  const [aviso, setAviso] = useState("");
  const [presets, setPresets] = useState({});
  const [nomePreset, setNomePreset] = useState("");

  // carrega do link (#r=...) e os presets salvos
  useEffect(() => {
    const m = window.location.hash.match(/r=([\w-]+)/);
    const d = m && decodificar(m[1]);
    if (d) setS(d);
    try {
      setPresets(JSON.parse(localStorage.getItem(CHAVE_PRESETS) || "{}"));
    } catch {}
  }, []);

  // mantém o link sempre atualizado com a build
  useEffect(() => {
    const url = `${window.location.pathname}#r=${codificar(s)}`;
    window.history.replaceState(null, "", url);
  }, [s]);

  const c = useMemo(() => calcular(s), [s]);

  function mudarPontos(id, novo) {
    const f = FATIA[id];
    const atual = s.pontos[id] || 0;
    novo = Math.max(0, Math.min(f.max, novo));
    if (novo > atual) {
      if (!liberada(s.pontos, id))
        return setAviso(
          "Essa fatia ainda está bloqueada: encha uma fatia vizinha antes.",
        );
      novo = Math.min(novo, atual + c.livre);
      if (novo === atual) return setAviso("Sem pontos livres.");
    }
    const pontos = { ...s.pontos, [id]: novo };
    if (!novo) delete pontos[id];
    if (novo < atual && !conectadas(pontos))
      return setAviso(
        "Não dá para tirar esses pontos: outras fatias dependem desta estar cheia.",
      );
    setAviso("");
    setS({ ...s, pontos });
  }

  function clicar(id, e) {
    e.preventDefault();
    setSel(id);
    if (e.type === "contextmenu") return mudarPontos(id, 0);
    const atual = s.pontos[id] || 0;
    if (atual < FATIA[id].max) mudarPontos(id, FATIA[id].max);
  }

  function setGema(i, campo, valor) {
    const gemas = [...s.gemas];
    gemas[i] = { ...(gemas[i] || {}), [campo]: valor || null };
    setS({ ...s, gemas });
  }
  const setGrade = (chave, g) =>
    setS({ ...s, grades: { ...s.grades, [chave]: Number(g) } });

  function salvarPreset() {
    const nome = nomePreset.trim();
    if (!nome) return;
    const novo = { ...presets, [nome]: codificar(s) };
    setPresets(novo);
    localStorage.setItem(CHAVE_PRESETS, JSON.stringify(novo));
    setNomePreset("");
  }
  function apagarPreset(nome) {
    const novo = { ...presets };
    delete novo[nome];
    setPresets(novo);
    localStorage.setItem(CHAVE_PRESETS, JSON.stringify(novo));
  }
  function carregarBuild(b) {
    setS(structuredClone(b.s));
    setSel(null);
    setNomePreset(b.nome);
    setAviso(`Build "${b.nome}" carregada.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function carregarPreset(nome) {
    const d = decodificar(presets[nome]);
    if (d) setS(d);
  }
  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setAviso("Link da build copiado.");
    } catch {
      setAviso(
        "Copie o endereço da barra do navegador: ele já contém a build.",
      );
    }
  }

  const foco = FATIA[hover || sel];
  const resTotal = Object.values(c.gem.res).reduce(
    (a, v) => a + Math.max(0, v),
    0,
  );

  return (
    <div className="sim">
      <div className="barra">
        <label>
          Level
          <input
            type="number"
            min="1"
            value={s.level}
            onChange={(e) => setS({ ...s, level: Number(e.target.value) })}
          />
        </label>
        <label title="Promotion scrolls (até 50), Task Board (até 100), The Way of the Monk (10)">
          Pontos extras
          <input
            type="number"
            min="0"
            max="160"
            value={s.extras}
            onChange={(e) => setS({ ...s, extras: Number(e.target.value) })}
          />
        </label>
        <label title="Cada mod de gema em Grade IV dá +1 ponto">
          Mods em grade IV
          <input
            type="number"
            min="0"
            value={s.gradeIV}
            onChange={(e) => setS({ ...s, gradeIV: Number(e.target.value) })}
          />
        </label>
        <div className={`livres ${c.livre < 0 ? "neg" : ""}`}>
          <strong>{c.livre}</strong> livres de {c.total}
        </div>
        <button onClick={() => setS({ ...s, pontos: {} })}>Zerar roda</button>
        <button onClick={copiarLink}>Copiar link</button>
      </div>
      {aviso && (
        <p className="aviso" role="status">
          {aviso}
        </p>
      )}
      {c.livre < 0 && (
        <p className="aviso neg" role="alert">
          Você gastou mais pontos do que tem. Aumente o level ou tire pontos.
        </p>
      )}

      <div className="grade">
        <div className="roda-caixa">
          <svg
            viewBox="-370 -370 740 740"
            className="roda"
            role="img"
            aria-label="Roda do destino do druid"
          >
            {FATIAS.map((f) => {
              const n = s.pontos[f.id] || 0;
              const frac = n / f.max;
              const [a1, a2] = f.angulos;
              const r1 = R[f.anel];
              const r2 = R[f.anel + 1];
              const cor = DOMINIOS[f.dom].cor;
              const pode = n < f.max && liberada(s.pontos, f.id);
              const meio = (a1 + a2) / 2;
              const [tx, ty] = ponto((r1 + r2) / 2, meio);
              const ativo = sel === f.id;
              return (
                <g
                  key={f.id}
                  className={`fatia ${pode ? "pode" : ""} ${ativo ? "sel" : ""}`}
                  onClick={(e) => clicar(f.id, e)}
                  onContextMenu={(e) => clicar(f.id, e)}
                  onMouseEnter={() => setHover(f.id)}
                  onMouseLeave={() => setHover(null)}
                >
                  <path
                    d={setor(r1, r2, a1, a2)}
                    fill={cor}
                    fillOpacity={0.16}
                    className="fundo"
                  />
                  {n > 0 && (
                    <path
                      d={setor(r1, r1 + (r2 - r1) * frac, a1, a2)}
                      fill={cor}
                      fillOpacity={frac === 1 ? 0.95 : 0.6}
                    />
                  )}
                  <path
                    d={setor(r1, r2, a1, a2)}
                    fill="none"
                    className="borda"
                  />
                  <title>
                    {`${CONVICTIONS[f.conv].nome} · ${DEDICATION[f.ded].nome} · ${n}/${f.max}`}
                  </title>
                  <g className={`icone ${n === f.max ? "cheio" : ""}`}>
                    <image
                      href={iconeConv(f)}
                      x={tx - 22}
                      y={ty - 30}
                      width="44"
                      height="44"
                    />
                    <image
                      href={`/rubinot/roda/ded_${f.ded}.png`}
                      x={tx - 22}
                      y={ty - 6}
                      width="20"
                      height="20"
                    />
                  </g>
                  <text x={tx} y={ty + 26} className="num">
                    {n}/{f.max}
                  </text>
                </g>
              );
            })}
            <circle r={R[0]} className="miolo" />
            <text y={-4} className="miolo-n">
              {c.livre}
            </text>
            <text y={14} className="miolo-t">
              livres
            </text>
            {c.revel.map((r) => {
              const direita = r.dom === "NE" || r.dom === "SE";
              const x = direita ? 14 : -14;
              const y = r.dom === "NW" || r.dom === "NE" ? -342 : 358;
              return (
                <text
                  key={r.dom}
                  x={x}
                  y={y}
                  className="canto"
                  textAnchor={direita ? "start" : "end"}
                >
                  <tspan fill={DOMINIOS[r.dom].cor}>●</tspan>{" "}
                  {DOMINIOS[r.dom].nome} ·{" "}
                  {r.stage ? `Stage ${r.stage}` : "bloqueado"}
                </text>
              );
            })}
          </svg>
          <p className="dica">
            Clique: enche a fatia · Botão direito: esvazia · Use o painel ao
            lado para ajustar ponto a ponto. Layout conferido com a roda do
            jogo.
          </p>
        </div>

        <aside className="painel">
          <section>
            <h3>Fatia</h3>
            {foco ? (
              <div className="foco">
                <div
                  className="foco-tit"
                  style={{ color: DOMINIOS[foco.dom].cor }}
                >
                  <img src={iconeConv(foco)} alt="" width="36" height="36" />
                  {DOMINIOS[foco.dom].nome} · anel {foco.max}
                </div>
                <div>
                  <b>Dedication:</b> {DEDICATION[foco.ded].nome} (
                  {[
                    DEDICATION[foco.ded].hp && `+${DEDICATION[foco.ded].hp} HP`,
                    DEDICATION[foco.ded].mana &&
                      `+${DEDICATION[foco.ded].mana} mana`,
                    DEDICATION[foco.ded].cap &&
                      `+${DEDICATION[foco.ded].cap} cap`,
                    DEDICATION[foco.ded].mit &&
                      `+${fmt(DEDICATION[foco.ded].mit)}% mitigation`,
                  ]
                    .filter(Boolean)
                    .join(", ")}{" "}
                  por ponto)
                </div>
                <div>
                  <b>Conviction:</b> {CONVICTIONS[foco.conv].nome}
                  {CONVICTIONS[foco.conv].aug
                    ? ` — I: ${CONVICTIONS[foco.conv].aug[0]}; II: ${CONVICTIONS[foco.conv].aug[1]}`
                    : ` — ${CONVICTIONS[foco.conv].desc}`}
                </div>
                {foco.incerto && (
                  <div className="incerto">
                    Posição deste augment ainda não confirmada no jogo.
                  </div>
                )}
                {sel === foco.id && (
                  <div className="ajuste">
                    <button
                      onClick={() =>
                        mudarPontos(sel, (s.pontos[sel] || 0) - 10)
                      }
                    >
                      −10
                    </button>
                    <button
                      onClick={() => mudarPontos(sel, (s.pontos[sel] || 0) - 1)}
                    >
                      −1
                    </button>
                    <input
                      type="number"
                      value={s.pontos[sel] || 0}
                      min="0"
                      max={foco.max}
                      onChange={(e) => mudarPontos(sel, Number(e.target.value))}
                      aria-label="Pontos na fatia"
                    />
                    <button
                      onClick={() => mudarPontos(sel, (s.pontos[sel] || 0) + 1)}
                    >
                      +1
                    </button>
                    <button
                      onClick={() =>
                        mudarPontos(sel, (s.pontos[sel] || 0) + 10)
                      }
                    >
                      +10
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="suave">Passe o mouse ou clique numa fatia.</p>
            )}
          </section>

          <section>
            <h3>Revelation perks · +{c.dhRevel} D&H</h3>
            {c.revel.map((r) => (
              <div key={r.dom} className="rev">
                <div className="rev-cab">
                  <span style={{ color: DOMINIOS[r.dom].cor }}>●</span>{" "}
                  {DOMINIOS[r.dom].nome}
                  <span className="rev-st">
                    {r.stage ? `Stage ${r.stage}` : "bloqueado"}
                  </span>
                </div>
                <div className="barra-prog">
                  <div
                    style={{
                      width: `${Math.min(100, (r.progresso / 1000) * 100)}%`,
                      background: DOMINIOS[r.dom].cor,
                    }}
                  />
                  <i style={{ left: "25%" }} />
                  <i style={{ left: "50%" }} />
                </div>
                <div className="suave pq">
                  {r.progresso} de progresso ({r.gasto} gastos)
                  {r.falta
                    ? ` · faltam ${r.falta} para o Stage ${r.stage + 1}`
                    : " · máximo"}
                </div>
                {r.stage > 0 && (
                  <div className="pq">{REVELATION_TXT[r.dom][r.stage - 1]}</div>
                )}
              </div>
            ))}
          </section>

          <section>
            <h3>Resumo</h3>
            <table className="resumo">
              <tbody>
                <tr>
                  <td>Damage & Healing</td>
                  <td>
                    <b>+{c.dh}</b>{" "}
                    <span className="suave">
                      ({c.dhRevel} revelations + {c.vessels} vessels)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>Hit Points</td>
                  <td>+{fmt(c.ded.hp + c.gem.hp)}</td>
                </tr>
                <tr>
                  <td>Mana</td>
                  <td>+{fmt(c.ded.mana + c.gem.mana)}</td>
                </tr>
                <tr>
                  <td>Capacity</td>
                  <td>+{fmt(c.ded.cap + c.gem.cap)}</td>
                </tr>
                <tr>
                  <td>Mitigation mult.</td>
                  <td>
                    +{fmt(c.ded.mit)}% roda
                    {c.gem.mitGema ? ` · +${fmt(c.gem.mitGema)}% gemas` : ""}
                  </td>
                </tr>
                {Object.entries(c.gem.res).map(([e, v]) => (
                  <tr key={e}>
                    <td>Resist {e}</td>
                    <td>
                      {v >= 0 ? "+" : ""}
                      {fmt(v)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {resTotal > 30 && (
              <p className="aviso neg">
                Resistências de gemas somam {fmt(resTotal)}%: o jogo limita a
                30%.
              </p>
            )}
            <h4>Conviction perks</h4>
            <ul className="lista">
              {Object.entries(c.conv)
                .filter(([k]) => k !== "rm")
                .map(([k, n]) => {
                  const cv = CONVICTIONS[k];
                  let txt = cv.nome;
                  if (cv.aug) txt += n >= 2 ? " II" : " I";
                  else if (k === "ml") txt = `Magic Level +${n}`;
                  else if (k === "manaleech")
                    txt = `Mana Leech +${fmt(0.25 * n)}%`;
                  else if (k === "lifeleech")
                    txt = `Life Leech +${fmt(0.75 * n)}%`;
                  else if (k === "vessel") txt = `Gem Vessel ×${n}`;
                  return <li key={k}>{txt}</li>;
                })}
              {Object.keys(c.conv).length === 0 && (
                <li className="suave">nenhuma fatia cheia ainda</li>
              )}
            </ul>
          </section>
        </aside>
      </div>

      <section className="gemas">
        <h3>Gemas ({c.vessels}/8 vessels liberados)</h3>
        <p className="suave pq">
          A qualidade de cada encaixe segue a ordem fixa do jogo: Lesser,
          Regular, Greater, Lesser, Greater, Regular, Greater, Greater. A grade
          de cada mod vale para todas as gemas que usam aquele mod, como no
          jogo.
        </p>
        <div className="gemas-grade">
          {QUALIDADE_VESSEL.map((q, i) => {
            const gm = s.gemas[i] || {};
            const aberto = i < c.vessels;
            const sel1 = (campo, lista, prefixo, excluir) => (
              <div className="mod">
                <select
                  value={gm[campo] || ""}
                  onChange={(e) => setGema(i, campo, e.target.value)}
                  disabled={!aberto}
                >
                  <option value="">—</option>
                  {lista
                    .filter((m) => m.id !== excluir)
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nome}
                      </option>
                    ))}
                </select>
                {gm[campo] && (
                  <select
                    className="gr"
                    value={s.grades[`${prefixo}:${gm[campo]}`] || 0}
                    onChange={(e) =>
                      setGrade(`${prefixo}:${gm[campo]}`, e.target.value)
                    }
                    disabled={!aberto}
                    aria-label="Grade do mod"
                  >
                    {GRADES.map((g, gi) => (
                      <option key={g} value={gi}>
                        {g}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            );
            return (
              <div
                key={i}
                className={`encaixe ${aberto ? "" : "fechada"} q-${q}`}
              >
                <div className="encaixe-cab">
                  #{i + 1} · {q}
                  {!aberto && <span className="suave"> · bloqueado</span>}
                </div>
                {sel1("b1", BASIC, "b", gm.b2)}
                {q !== "Lesser" && sel1("b2", BASIC, "b", gm.b1)}
                {q === "Greater" && sel1("s", SUPREME, "s")}
              </div>
            );
          })}
        </div>
        {c.gem.supremes.length > 0 && (
          <ul className="lista">
            {c.gem.supremes.map((x, i) => (
              <li key={i}>
                {x.nome} ({x.grade}): {x.txt}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="presets">
        <h3>Builds recomendadas (1234 pontos)</h3>
        <p className="suave pq">
          Montadas para level 1272 com 11 pontos extras e 1 mod em grade IV.
          Clique em carregar, ajuste o que quiser e salve como preset.
        </p>
        <div className="builds">
          {BUILDS.map((b) => (
            <div key={b.id} className="build">
              <div className="build-cab">
                <b>{b.nome}</b>
                <button onClick={() => carregarBuild(b)}>Carregar</button>
              </div>
              <div className="pq">{b.pra}</div>
              <ul className="lista pq">
                {b.porque.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="presets">
        <h3>Presets salvos neste navegador</h3>
        <div className="linha">
          <input
            placeholder="Nome do preset"
            value={nomePreset}
            onChange={(e) => setNomePreset(e.target.value)}
          />
          <button onClick={salvarPreset} disabled={!nomePreset.trim()}>
            Salvar build atual
          </button>
        </div>
        <ul className="lista">
          {Object.keys(presets).map((nome) => (
            <li key={nome}>
              <button className="link" onClick={() => carregarPreset(nome)}>
                {nome}
              </button>{" "}
              <button
                className="link suave"
                onClick={() => apagarPreset(nome)}
                aria-label={`Apagar ${nome}`}
              >
                apagar
              </button>
            </li>
          ))}
          {Object.keys(presets).length === 0 && (
            <li className="suave">
              Nenhum preset salvo. O link da página também guarda a build.
            </li>
          )}
        </ul>
      </section>

      <style jsx>{`
        .sim {
          max-width: 1180px;
        }
        .barra {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 16px;
          align-items: end;
          margin-bottom: 12px;
        }
        .barra label {
          display: flex;
          flex-direction: column;
          font-size: 13px;
          color: var(--rb-suave);
          gap: 4px;
        }
        input,
        select,
        button {
          font: inherit;
          font-size: 14px;
          color: var(--rb-texto);
          background: var(--rb-painel);
          border: 1px solid var(--rb-borda);
          border-radius: 6px;
          padding: 6px 8px;
        }
        .barra input {
          width: 110px;
        }
        button {
          cursor: pointer;
        }
        button:hover:not(:disabled) {
          border-color: var(--rb-ruby);
        }
        button:disabled {
          opacity: 0.5;
          cursor: default;
        }
        button.link {
          border: 0;
          padding: 0;
          background: none;
          color: var(--rb-ruby);
          text-decoration: underline;
        }
        .livres {
          padding: 6px 12px;
          border-radius: 6px;
          background: var(--rb-ruby-suave);
        }
        .livres.neg,
        .aviso.neg {
          color: #d92d3a;
        }
        .aviso {
          margin: 4px 0 12px;
          font-size: 14px;
          color: var(--rb-ruby);
        }
        .grade {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 360px;
          gap: 24px;
          align-items: start;
        }
        .roda {
          width: 100%;
          max-width: 680px;
          display: block;
          margin: 0 auto;
          user-select: none;
        }
        .fatia {
          cursor: pointer;
        }
        .fatia .borda {
          stroke: var(--rb-fundo);
          stroke-width: 2.5;
        }
        .fatia.pode .fundo {
          fill-opacity: 0.32;
        }
        .fatia:hover .fundo {
          fill-opacity: 0.45;
        }
        .fatia.sel .borda {
          stroke: var(--rb-texto);
          stroke-width: 3;
        }
        .icone {
          pointer-events: none;
          image-rendering: pixelated;
          opacity: 0.55;
          filter: saturate(0.6);
        }
        .icone.cheio {
          opacity: 1;
          filter: none;
        }
        .fatia:hover .icone {
          opacity: 1;
        }
        .foco-tit {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .foco-tit img {
          image-rendering: pixelated;
        }
        .num {
          font-size: 11px;
          font-weight: 600;
          text-anchor: middle;
          fill: var(--rb-texto);
          opacity: 0.75;
          pointer-events: none;
        }
        .miolo {
          fill: var(--rb-painel);
          stroke: var(--rb-borda);
        }
        .miolo-n {
          font-size: 22px;
          font-weight: 700;
          text-anchor: middle;
          fill: var(--rb-texto);
        }
        .miolo-t {
          font-size: 11px;
          text-anchor: middle;
          fill: var(--rb-suave);
        }
        .canto {
          font-size: 15px;
          font-weight: 600;
          fill: var(--rb-texto);
        }
        .dica {
          font-size: 13px;
          color: var(--rb-suave);
          text-align: center;
        }
        .painel section,
        .gemas,
        .presets {
          background: var(--rb-painel);
          border: 1px solid var(--rb-borda);
          border-radius: 10px;
          padding: 12px 14px;
          margin-bottom: 14px;
        }
        h3 {
          font-size: 15px;
          margin: 0 0 8px;
        }
        h4 {
          font-size: 13px;
          margin: 12px 0 4px;
          color: var(--rb-suave);
        }
        .foco {
          font-size: 14px;
          display: grid;
          gap: 4px;
        }
        .foco-tit {
          font-weight: 700;
        }
        .incerto {
          color: #c47a00;
          font-size: 13px;
        }
        .ajuste {
          display: flex;
          gap: 4px;
          margin-top: 6px;
        }
        .ajuste input {
          width: 64px;
          text-align: center;
        }
        .rev {
          margin-bottom: 10px;
        }
        .rev-cab {
          font-size: 14px;
          font-weight: 600;
          display: flex;
          gap: 6px;
        }
        .rev-st {
          margin-left: auto;
          font-weight: 400;
          color: var(--rb-suave);
        }
        .barra-prog {
          position: relative;
          height: 6px;
          background: var(--rb-codigo);
          border-radius: 3px;
          margin: 4px 0;
          overflow: hidden;
        }
        .barra-prog div {
          height: 100%;
        }
        .barra-prog i {
          position: absolute;
          top: 0;
          width: 1px;
          height: 100%;
          background: var(--rb-suave);
        }
        .suave {
          color: var(--rb-suave);
        }
        .pq {
          font-size: 12.5px;
        }
        .resumo {
          width: 100%;
          font-size: 14px;
          border-collapse: collapse;
        }
        .resumo td {
          padding: 3px 0;
          border-bottom: 1px solid var(--rb-borda);
        }
        .resumo td:last-child {
          text-align: right;
        }
        .lista {
          margin: 4px 0;
          padding-left: 18px;
          font-size: 14px;
        }
        .gemas-grade {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 10px;
          margin-top: 10px;
        }
        .encaixe {
          border: 1px solid var(--rb-borda);
          border-radius: 8px;
          padding: 8px;
          display: grid;
          gap: 6px;
          align-content: start;
          min-width: 0;
        }
        .encaixe.q-Greater {
          border-color: var(--rb-ruby);
        }
        .encaixe.fechada {
          opacity: 0.5;
        }
        .encaixe-cab {
          font-size: 13px;
          font-weight: 600;
        }
        .mod {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 4px;
        }
        .mod select {
          width: 100%;
          min-width: 0;
        }
        .gr {
          width: 62px;
        }
        .builds {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 10px;
        }
        .build {
          border: 1px solid var(--rb-borda);
          border-radius: 8px;
          padding: 10px;
        }
        .build-cab {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 4px;
        }
        .build .lista {
          padding-left: 16px;
        }
        .linha {
          display: flex;
          gap: 8px;
        }
        .linha input {
          flex: 1;
        }
        @media (max-width: 1000px) {
          .grade {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
