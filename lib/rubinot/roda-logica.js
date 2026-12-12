// Regras da Wheel of Destiny (puro, sem React): pontos, caminho entre fatias,
// stages, gemas e o código de compartilhamento. Usado pelo SimuladorRoda.
import {
  ORDEM_DOMINIOS,
  DEDICATION,
  FATIAS,
  FATIA,
  VIZINHOS,
  STAGES,
  QUALIDADE_VESSEL,
  GRADES,
  BASIC,
  SUPREME,
  RM_VALOR,
} from "./roda.js";

export function totalPontos(s) {
  return (
    Math.max(0, s.level - 50) + Number(s.extras || 0) + Number(s.gradeIV || 0)
  );
}
export const cheia = (pontos, id) => (pontos[id] || 0) === FATIA[id].max;

// Fatias com pontos precisam estar ligadas ao centro por fatias cheias.
export function conectadas(pontos) {
  const validas = new Set();
  let mudou = true;
  while (mudou) {
    mudou = false;
    for (const f of FATIAS) {
      if (validas.has(f.id) || !(pontos[f.id] > 0)) continue;
      const ok =
        f.pos === "C" ||
        [...VIZINHOS[f.id]].some((v) => validas.has(v) && cheia(pontos, v));
      if (ok) {
        validas.add(f.id);
        mudou = true;
      }
    }
  }
  return FATIAS.every((f) => !(pontos[f.id] > 0) || validas.has(f.id));
}
export function liberada(pontos, id) {
  const f = FATIA[id];
  return f.pos === "C" || [...VIZINHOS[id]].some((v) => cheia(pontos, v));
}

export function calcular(s) {
  const p = s.pontos;
  const total = totalPontos(s);
  const gasto = FATIAS.reduce((a, f) => a + (p[f.id] || 0), 0);

  const ded = { hp: 0, mana: 0, cap: 0, mit: 0 };
  const conv = {};
  const porDominio = Object.fromEntries(ORDEM_DOMINIOS.map((d) => [d, 0]));
  const rmFatia = {};
  for (const f of FATIAS) {
    const n = p[f.id] || 0;
    porDominio[f.dom] += n;
    const d = DEDICATION[f.ded];
    for (const k of ["hp", "mana", "cap", "mit"]) ded[k] += (d[k] || 0) * n;
    if (n === f.max) {
      conv[f.conv] = (conv[f.conv] || 0) + 1;
      if (f.conv === "rm") rmFatia[f.dom] = true;
    }
  }

  const vessels = Math.min(8, conv.vessel || 0);
  const g = (chave) => s.grades[chave] || 0;

  // gemas ativas (só nos vessels liberados)
  const gem = { hp: 0, mana: 0, cap: 0, mitGema: 0, res: {}, supremes: [] };
  const rmGema = {};
  s.gemas.slice(0, vessels).forEach((gm, i) => {
    if (!gm) return;
    const q = QUALIDADE_VESSEL[i];
    const basics = [gm.b1, q !== "Lesser" ? gm.b2 : null].filter(Boolean);
    for (const id of basics) {
      const m = BASIC.find((b) => b.id === id);
      if (!m) continue;
      const ef = m.ef(g(`b:${id}`));
      for (const k of ["hp", "mana", "cap", "mitGema"]) gem[k] += ef[k] || 0;
      for (const [e, v] of Object.entries(ef.res || {}))
        gem.res[e] = (gem.res[e] || 0) + v;
    }
    if (q === "Greater" && gm.s) {
      const m = SUPREME.find((x) => x.id === gm.s);
      if (m) {
        const gr = g(`s:${m.id}`);
        gem.supremes.push({ nome: m.nome, txt: m.txt(gr), grade: GRADES[gr] });
        if (m.rm) rmGema[m.rm] = (rmGema[m.rm] || 0) + RM_VALOR[gr];
      }
    }
  });

  const revel = ORDEM_DOMINIOS.map((d) => {
    const progresso = porDominio[d] + (rmFatia[d] ? 125 : 0) + (rmGema[d] || 0);
    let stage = 0;
    STAGES.forEach((st, i) => {
      if (progresso >= st.pts) stage = i + 1;
    });
    const prox = STAGES[stage];
    return {
      dom: d,
      gasto: porDominio[d],
      progresso,
      stage,
      dh: stage ? STAGES[stage - 1].dh : 0,
      falta: prox ? prox.pts - progresso : 0,
    };
  });
  const dhRevel = revel.reduce((a, r) => a + r.dh, 0);

  return {
    total,
    gasto,
    livre: total - gasto,
    ded,
    conv,
    vessels,
    gem,
    revel,
    dhRevel,
    dh: dhRevel + vessels,
  };
}

export function codificar(s) {
  const j = JSON.stringify({ v: 1, ...s });
  return btoa(unescape(encodeURIComponent(j)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}
export function decodificar(c) {
  try {
    const b = c.replace(/-/g, "+").replace(/_/g, "/");
    const j = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (j.v !== 1) return null;
    return {
      level: Number(j.level) || 0,
      extras: Number(j.extras) || 0,
      gradeIV: Number(j.gradeIV) || 0,
      pontos: Object.fromEntries(
        Object.entries(j.pontos || {}).filter(
          ([id, n]) => FATIA[id] && n > 0 && n <= FATIA[id].max,
        ),
      ),
      gemas: Array.from({ length: 8 }, (_, i) => (j.gemas || [])[i] || null),
      grades: j.grades || {},
    };
  } catch {
    return null;
  }
}
