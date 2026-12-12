// Dados da Wheel of Destiny do Druid para o simulador em /rubinot/simulador.
// Puro (sem fs): pode ir para o navegador.
//
// Fontes: strings oficiais do planner (valores de perks e mods) e código do
// Canary (estrutura, vizinhança, D&H). O LAYOUT (que perk fica em qual fatia)
// foi conferido fatia a fatia contra a roda do jogo (print do RubinOT,
// 12/12/2026): selo de Dedication + ícone do Conviction das 36 fatias.

export const DOMINIOS = {
  NW: { nome: "Gift of Life", cor: "#3f8f52", inicio: 270 },
  NE: { nome: "Blessing of the Grove", cor: "#b8394f", inicio: 0 },
  SE: { nome: "Avatar of Nature", cor: "#8a45b3", inicio: 90 },
  SW: { nome: "Twin Bursts", cor: "#2f8c8f", inicio: 180 },
};
export const ORDEM_DOMINIOS = ["NW", "NE", "SE", "SW"];

// Anéis: índice -> pontos máximos de cada fatia daquele anel
export const ANEIS = [50, 75, 100, 150, 200];

// Dedication por ponto (druid)
export const DEDICATION = {
  hp: { nome: "Hit Points", hp: 1 },
  mana: { nome: "Mana", mana: 6 },
  cap: { nome: "Capacity", cap: 2 },
  mit: { nome: "Mitigation", mit: 0.075 },
  hpmana: { nome: "Hit Points e Mana", hp: 1, mana: 6 },
};

// Convictions possíveis
export const CONVICTIONS = {
  vessel: {
    nome: "Gem Vessel",
    curto: "Gema",
    desc: "+1 Damage & Healing e libera um encaixe de gema",
  },
  rm: {
    nome: "Revelation Mastery",
    curto: "RM",
    desc: "+125 de progresso na revelation do domínio",
  },
  ml: { nome: "Magic Level +1", curto: "ML", desc: "+1 magic level" },
  manaleech: {
    nome: "Mana Leech",
    curto: "MLe",
    desc: "+0,25% mana leech (valor pré-Winter, a confirmar)",
  },
  lifeleech: {
    nome: "Life Leech",
    curto: "LLe",
    desc: "+0,75% life leech (valor pré-Winter, a confirmar)",
  },
  healinglink: {
    nome: "Healing Link",
    curto: "HLink",
    desc: "Ao curar alguém com Nature's Embrace ou Heal Friend, você se cura em 25% da cura aplicada",
  },
  runic: {
    nome: "Runic Mastery",
    curto: "Runic",
    desc: "Ao usar runa, 25% de chance de +10% de magic level (+20% em runas que o druid cria)",
  },
  forked: {
    nome: "Aug. Forked Spells",
    curto: "Fork",
    aug: [
      "−2s de cooldown em Forked Thorns e Forked Glacier",
      "+1 alvo em Forked Thorns e Forked Glacier",
    ],
  },
  siw: {
    nome: "Aug. Strong Ice Wave",
    curto: "SIW",
    aug: ["+6% dano base", "Área maior"],
  },
  tw: {
    nome: "Aug. Terra Wave",
    curto: "TW",
    aug: ["+6,5% dano base", "10% de life leech na magia"],
  },
  hf: {
    nome: "Aug. Heal Friend",
    curto: "HF",
    aug: ["+4% cura base", "+6% cura base"],
  },
  mh: {
    nome: "Aug. Mass Healing",
    curto: "MH",
    aug: ["+4% cura base", "Área maior"],
  },
};

// Layout por domínio: posição -> [dedication, conviction, incerto?]
// Posições: C (centro 50), 75T/75B, 100T/100M/100B, 150T/150B, 200.
// T = lado que encosta no domínio vizinho "de cima/direita" no sentido horário
// oposto; ver ANGULOS abaixo para onde cada uma fica desenhada.
const LAYOUT = {
  NW: {
    C: ["cap", "vessel"],
    "75T": ["mana", "rm"],
    "75B": ["mana", "ml"],
    "100T": ["hp", "lifeleech"],
    "100M": ["hp", "mh"],
    "100B": ["hp", "tw"],
    "150T": ["mit", "manaleech"],
    "150B": ["mit", "vessel"],
    200: ["hpmana", "healinglink"],
  },
  NE: {
    C: ["mit", "siw"],
    "75T": ["cap", "vessel"],
    "75B": ["cap", "rm"],
    "100T": ["mana", "ml"],
    "100M": ["mana", "hf"],
    "100B": ["mana", "lifeleech"],
    "150T": ["hp", "vessel"],
    "150B": ["hp", "manaleech"],
    200: ["hpmana", "forked"],
  },
  SE: {
    C: ["hp", "vessel"],
    "75T": ["mit", "ml"],
    "75B": ["mit", "rm"],
    "100T": ["cap", "tw"],
    "100M": ["cap", "mh"],
    "100B": ["cap", "manaleech"],
    "150T": ["mana", "vessel"],
    "150B": ["mana", "lifeleech"],
    200: ["hpmana", "runic"],
  },
  SW: {
    C: ["mana", "forked"],
    "75T": ["hp", "rm"],
    "75B": ["hp", "vessel"],
    "100T": ["mit", "manaleech"],
    "100M": ["mit", "hf"],
    "100B": ["mit", "ml"],
    "150T": ["cap", "lifeleech"],
    "150B": ["cap", "vessel"],
    200: ["hpmana", "siw"],
  },
};

// Ângulos (graus, sentido horário a partir do topo) relativos ao início do
// quadrante. Para NE/SE o "T" fica no começo do quadrante; para SW/NW o "T"
// fica no fim (é o lado que encosta no domínio anterior no sentido horário).
function angulos(dom, pos) {
  const ini = DOMINIOS[dom].inicio;
  const tNoInicio = dom === "NE" || dom === "SE";
  const meia = (t) => (t === tNoInicio ? [0, 45] : [45, 90]);
  const terco = {
    T: tNoInicio ? [0, 30] : [60, 90],
    M: [30, 60],
    B: tNoInicio ? [60, 90] : [0, 30],
  };
  let a;
  if (pos === "C" || pos === "200") a = [0, 90];
  else if (pos.startsWith("100")) a = terco[pos.slice(3)];
  else a = meia(pos.endsWith("T"));
  return [ini + a[0], ini + a[1]];
}

const ANEL_DE = {
  C: 0,
  "75T": 1,
  "75B": 1,
  "100T": 2,
  "100M": 2,
  "100B": 2,
  "150T": 3,
  "150B": 3,
  200: 4,
};

export const FATIAS = ORDEM_DOMINIOS.flatMap((dom) =>
  Object.entries(LAYOUT[dom]).map(([pos, [ded, conv, incerto]]) => {
    const anel = ANEL_DE[pos];
    return {
      id: `${dom}_${pos}`,
      dom,
      pos,
      anel,
      max: ANEIS[anel],
      ded,
      conv,
      incerto: !!incerto,
      angulos: angulos(dom, pos),
    };
  }),
);
export const FATIA = Object.fromEntries(FATIAS.map((f) => [f.id, f]));

// Vizinhança (código do Canary, IOWheel/PlayerWheel::canPlayerSelectPointOnSlot)
const INTERNA = {
  "75T": ["C", "75B", "100T", "100M"],
  "75B": ["C", "75T", "100M", "100B"],
  "100T": ["75T", "100M", "150T"],
  "100M": ["75T", "75B", "100T", "100B", "150T", "150B"],
  "100B": ["75B", "100M", "150B"],
  "150T": ["100T", "100M", "150B", "200"],
  "150B": ["100M", "100B", "150T", "200"],
  200: ["150T", "150B"],
  C: ["75T", "75B"],
};
const CRUZADAS = [
  ["NW_75T", "NE_75T"],
  ["NE_75B", "SE_75T"],
  ["SE_75B", "SW_75B"],
  ["SW_75T", "NW_75B"],
  ["NW_100T", "NE_100T"],
  ["NE_100B", "SE_100T"],
  ["SE_100B", "SW_100B"],
  ["SW_100T", "NW_100B"],
];
export const VIZINHOS = Object.fromEntries(
  FATIAS.map((f) => [
    f.id,
    new Set(INTERNA[f.pos].map((p) => `${f.dom}_${p}`)),
  ]),
);
for (const [a, b] of CRUZADAS) {
  VIZINHOS[a].add(b);
  VIZINHOS[b].add(a);
}

// Revelation
export const STAGES = [
  { pts: 250, dh: 4 },
  { pts: 500, dh: 9 },
  { pts: 1000, dh: 20 },
];
export const REVELATION_TXT = {
  NW: [
    "Sobrevive a um golpe letal (overkill < 20%) curando 20% da vida e 20% da mana; −60s em todos os cooldowns. CD 30h",
    "Idem com 25% · CD 20h",
    "Idem com 30% · CD 10h",
  ],
  NE: [
    "Curas podem dar crítico; +5% de cura em alvos < 60% HP (dobra < 30%)",
    "+7,5% (dobra < 30%)",
    "+10% (dobra < 30%)",
  ],
  SE: [
    "Avatar por 15s: 100% crítico, +5% dano crítico, −5% dano recebido. CD 120 min",
    "+10% / −10% · CD 90 min",
    "+15% / −15% · CD 60 min",
  ],
  SW: [
    "Ice Burst / Terra Burst: +20% de dano em alvos > 60% HP. CD 22s",
    "+40% · CD 18s",
    "+60% · CD 14s",
  ],
};

// Gemas
export const QUALIDADE_VESSEL = [
  "Lesser",
  "Regular",
  "Greater",
  "Lesser",
  "Greater",
  "Regular",
  "Greater",
  "Greater",
];
export const GRADES = ["I", "II", "III", "IV"];
const G = (base) => [base, base * 1.1, base * 1.2, base * 1.5];

// efeitos: hp, mana, cap, mit (multiplicador %), res: {elemento: %}
export const BASIC = [
  { id: "hp", nome: "Hit Points", ef: (g) => ({ hp: G(100)[g] }) },
  { id: "mana", nome: "Mana", ef: (g) => ({ mana: G(600)[g] }) },
  { id: "cap", nome: "Capacity", ef: (g) => ({ cap: G(200)[g] }) },
  {
    id: "mitig",
    nome: "Mitigation Multiplier",
    ef: (g) => ({ mitGema: G(20)[g] }),
  },
  ...["fire", "earth", "ice", "energy"].map((e) => ({
    id: `res_${e}`,
    nome: `Resist ${e}`,
    ef: (g) => ({ res: { [e]: G(2)[g] } }),
  })),
  ...["physical", "holy", "death"].map((e) => ({
    id: `res_${e}`,
    nome: `Resist ${e}`,
    ef: (g) => ({ res: { [e]: G(1)[g] } }),
  })),
  ...["fire", "earth", "ice", "energy"].flatMap((e) => [
    {
      id: `hp_${e}`,
      nome: `HP + resist ${e}`,
      ef: (g) => ({ hp: G(50)[g], res: { [e]: G(1)[g] } }),
    },
    {
      id: `mana_${e}`,
      nome: `Mana + resist ${e}`,
      ef: (g) => ({ mana: G(300)[g], res: { [e]: G(1)[g] } }),
    },
    {
      id: `cap_${e}`,
      nome: `Cap + resist ${e}`,
      ef: (g) => ({ cap: G(100)[g], res: { [e]: G(1)[g] } }),
    },
  ]),
  ...[
    ["fire", "earth"],
    ["fire", "ice"],
    ["fire", "energy"],
    ["earth", "ice"],
    ["earth", "energy"],
    ["ice", "energy"],
  ].map(([a, b]) => ({
    id: `res_${a}_${b}`,
    nome: `Resist ${a} + ${b}`,
    ef: (g) => ({ res: { [a]: G(1)[g], [b]: G(1)[g] } }),
  })),
  ...["fire", "earth", "ice", "energy"].flatMap((a) =>
    ["fire", "earth", "ice", "energy"]
      .filter((b) => b !== a)
      .map((b) => ({
        id: `forte_${a}_${b}`,
        nome: `Resist ${a} forte, ${b} fraco`,
        ef: (g) => ({ res: { [a]: G(3)[g], [b]: -2 } }),
      })),
  ),
  {
    id: "forte_holy_death",
    nome: "Resist holy forte, death fraco",
    ef: (g) => ({ res: { holy: G(1.5)[g], death: -1 } }),
  },
  {
    id: "forte_death_holy",
    nome: "Resist death forte, holy fraco",
    ef: (g) => ({ res: { death: G(1.5)[g], holy: -1 } }),
  },
  {
    id: "drain_mana",
    nome: "Mana Drain",
    ef: (g) => ({ res: { manadrain: G(3)[g] } }),
  },
  {
    id: "drain_life",
    nome: "Life Drain",
    ef: (g) => ({ res: { lifedrain: G(3)[g] } }),
  },
  {
    id: "res_drains",
    nome: "Mana + Life Drain",
    ef: (g) => ({ res: { manadrain: G(1.5)[g], lifedrain: G(1.5)[g] } }),
  },
];

export const SUPREME = [
  {
    id: "siw_base",
    nome: "Strong Ice Wave +dano base",
    txt: (g) => `+${fmt(G(8)[g])}% dano base`,
  },
  {
    id: "siw_crit",
    nome: "Strong Ice Wave +crit",
    txt: (g) => `+${fmt(G(15)[g])}% dano crítico`,
  },
  {
    id: "fg_base",
    nome: "Forked Glacier +dano base",
    txt: (g) => `+${fmt(G(6)[g])}% dano base`,
  },
  {
    id: "fg_crit",
    nome: "Forked Glacier +crit",
    txt: (g) => `+${fmt(G(12)[g])}% dano crítico`,
  },
  {
    id: "ft_base",
    nome: "Forked Thorns +dano base",
    txt: (g) => `+${fmt(G(6)[g])}% dano base`,
  },
  {
    id: "ft_crit",
    nome: "Forked Thorns +crit",
    txt: (g) => `+${fmt(G(12)[g])}% dano crítico`,
  },
  {
    id: "tw_base",
    nome: "Terra Wave +dano base",
    txt: (g) => `+${fmt(G(5)[g])}% dano base`,
  },
  {
    id: "tw_crit",
    nome: "Terra Wave +crit",
    txt: (g) => `+${fmt(G(12)[g])}% dano crítico`,
  },
  {
    id: "ib_base",
    nome: "Ice Burst +dano base",
    txt: (g) => `+${fmt(G(7)[g])}% dano base`,
  },
  {
    id: "ib_crit",
    nome: "Ice Burst +crit",
    txt: (g) => `+${fmt(G(14)[g])}% dano crítico`,
  },
  {
    id: "tb_base",
    nome: "Terra Burst +dano base",
    txt: (g) => `+${fmt(G(7)[g])}% dano base`,
  },
  {
    id: "tb_crit",
    nome: "Terra Burst +crit",
    txt: (g) => `+${fmt(G(14)[g])}% dano crítico`,
  },
  {
    id: "ew_base",
    nome: "Eternal Winter +dano base",
    txt: (g) => `+${fmt(G(8)[g])}% dano base`,
  },
  {
    id: "ew_crit",
    nome: "Eternal Winter +crit",
    txt: (g) => `+${fmt(G(12)[g])}% dano crítico`,
  },
  {
    id: "hf_heal",
    nome: "Heal Friend +cura",
    txt: (g) => `+${fmt(G(5)[g])}% cura base`,
  },
  {
    id: "mh_heal",
    nome: "Mass Healing +cura",
    txt: (g) => `+${fmt(G(5)[g])}% cura base`,
  },
  {
    id: "uh_heal",
    nome: "Ultimate Healing +cura",
    txt: (g) => `+${fmt(G(5)[g])}% cura base`,
  },
  {
    id: "avatar_cd",
    nome: "Avatar of Nature −cooldown",
    txt: (g) => `−15 min${g ? `, +${[0, 0.33, 0.66, 1][g]}% Momentum` : ""}`,
  },
  {
    id: "ne_cd",
    nome: "Nature's Embrace −cooldown",
    txt: (g) => `−10s${g ? `, +${[0, 0.33, 0.66, 1][g]}% Momentum` : ""}`,
  },
  {
    id: "rm_NW",
    nome: "Revelation Mastery Gift of Life",
    rm: "NW",
    txt: (g) => `+${[150, 165, 180, 225][g]} Gift of Life`,
  },
  {
    id: "rm_NE",
    nome: "Revelation Mastery Blessing of the Grove",
    rm: "NE",
    txt: (g) => `+${[150, 165, 180, 225][g]} BotG`,
  },
  {
    id: "rm_SE",
    nome: "Revelation Mastery Avatar of Nature",
    rm: "SE",
    txt: (g) => `+${[150, 165, 180, 225][g]} Avatar`,
  },
  {
    id: "rm_SW",
    nome: "Revelation Mastery Twin Bursts",
    rm: "SW",
    txt: (g) => `+${[150, 165, 180, 225][g]} Twin Bursts`,
  },
  {
    id: "crit",
    nome: "Critical Extra Damage",
    txt: (g) => `+${fmt(G(2)[g])}% dano crítico`,
  },
  {
    id: "lifeleech",
    nome: "Life Leech",
    txt: (g) => `+${fmt(G(2)[g])}% life leech`,
  },
  {
    id: "manaleech",
    nome: "Mana Leech",
    txt: (g) => `+${fmt(G(0.8)[g])}% mana leech`,
  },
  { id: "dodge", nome: "Dodge", txt: (g) => `+${fmt(G(0.28)[g])}% dodge` },
];
export const RM_VALOR = [150, 165, 180, 225];

export function fmt(n) {
  return Number(n.toFixed(2)).toLocaleString("pt-BR");
}
