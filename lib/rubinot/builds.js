// Builds recomendadas para o simulador (/rubinot/simulador).
// Feitas para 1234 pontos (level 1272 + 11 extras + 1 mod grade IV), o total
// do Guiizao em 12/12/2026. Todas foram conferidas com roda-logica.js
// (caminho válido, pontos e stages): ver scripts de teste no histórico.
//
// Gemas: os basic mods são sugestões (HP em todas, como na roda atual); as
// supremes indicadas são as que fazem a build funcionar. Grades: só o HP em
// IV, que é o que o personagem já tem; o resto em I (pior caso).

const BASE = { level: 1272, extras: 11, gradeIV: 1 };
const GRADES = { "b:hp": 3 };

// gemas na ordem dos encaixes: Lesser, Regular, Greater, Lesser, Greater,
// Regular, Greater, Greater
function gemas(...lista) {
  const g = Array(8).fill(null);
  lista.forEach((x, i) => (g[i] = x));
  return g;
}

export const BUILDS = [
  {
    id: "solo-tb",
    nome: "Solo XP: Twin Bursts Stage 3",
    pra: "Caçar sozinho e bater mais.",
    porque: [
      "Twin Bursts Stage 3: Ice Burst e Terra Burst com +60% de dano em bichos acima de 60% de vida, CD 14s. É o maior ganho de dano da roda pra quem puxa box.",
      "Forked I (−2s nas Forked), SIW I (+6% na Strong Ice Wave) e SIW II (área maior), Heal Friend I, ML +3.",
      "5 vessels, com 2 Greaters: RM Twin Bursts (fecha o Stage 3) e Strong Ice Wave dano base.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        SW_C: 50,
        SW_75T: 75,
        SW_75B: 75,
        SW_100T: 100,
        SW_100M: 100,
        SW_100B: 100,
        SW_150B: 150,
        SW_200: 200,
        SW_150T: 9,
        NE_C: 50,
        NE_75T: 75,
        NW_C: 50,
        NW_75B: 75,
        SE_C: 50,
        SE_75T: 75,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "mana" },
        { b1: "hp", b2: "mana", s: "rm_SW" },
        { b1: "hp" },
        { b1: "hp", b2: "mana", s: "siw_base" },
      ),
    },
  },
  {
    id: "sobrevivencia",
    nome: "Sobrevivência: Gift of Life Stage 3",
    pra: "Correr no meio dos bichos (ou com inimigo por perto) sem morrer.",
    porque: [
      "Gift of Life Stage 3: um golpe que ia te matar (sem passar muito da sua vida) é anulado e você cura 30% da vida e da mana, e todos os cooldowns caem 60s (recarga de 10h).",
      "Avatar of Nature Stage 1 (−5% de dano recebido no Avatar) e BotG Stage 1 (curas críticas e +5% de cura quando você está abaixo de 60%).",
      "Muito HP na Dedication, Life Leech, Mana Leech, Mass Healing I, Terra Wave I e SIW I; gemas com HP + Mitigation.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        NW_C: 50,
        NW_75T: 75,
        NW_75B: 75,
        NW_100T: 100,
        NW_100M: 100,
        NW_100B: 100,
        NW_150T: 150,
        NW_150B: 150,
        SE_C: 50,
        SE_75T: 75,
        SE_75B: 75,
        NE_C: 50,
        NE_75T: 75,
        NE_75B: 75,
        NE_100M: 34,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "mitig" },
        { b1: "hp", b2: "mitig", s: "rm_NW" },
        { b1: "hp" },
      ),
    },
  },
  {
    id: "healer-sio",
    nome: "Healer de party: BotG Stage 3",
    pra: "Curar mais no sio (Heal Friend) e no Mass Healing em party.",
    porque: [
      "Blessing of the Grove Stage 3: curas podem dar crítico e curam +10% em quem está abaixo de 60% de vida (+20% abaixo de 30%).",
      "Gift of Life Stage 2 de brinde (o caminho até os vessels do NW já passa pela Mastery).",
      "Heal Friend I, Mass Healing I, SIW I, ML +2, 5 vessels com 2 Greaters: RM BotG e Heal Friend +cura.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        NE_C: 50,
        NE_75T: 75,
        NE_75B: 75,
        NE_100T: 100,
        NE_100M: 100,
        NE_150T: 150,
        NE_150B: 150,
        NE_200: 25,
        NW_C: 50,
        NW_75T: 75,
        NW_100M: 100,
        NW_150B: 150,
        SE_C: 50,
        SE_75T: 75,
        SE_75B: 9,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "mana" },
        { b1: "hp", b2: "mana", s: "rm_NE" },
        { b1: "hp" },
        { b1: "hp", b2: "mana", s: "hf_heal" },
      ),
    },
  },
  {
    id: "duo-ek",
    nome: "Duo com EK: Healing Link",
    pra: "Duo/party em que você sia o EK e precisa se curar junto.",
    porque: [
      "Healing Link: todo sio (Heal Friend) ou Nature's Embrace em outra pessoa também cura você em 25% do valor. Resolve o self-heal sem gastar turno.",
      "Blessing of the Grove Stage 2 e Gift of Life Stage 2 sem gema de RM, Twin Bursts Stage 1 pra ajudar no dano.",
      "Heal Friend I, Mass Healing I, Forked I, SIW I, ML +2.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        NE_C: 50,
        NE_75T: 75,
        NE_75B: 75,
        NE_100T: 100,
        NE_100M: 100,
        NW_C: 50,
        NW_75T: 75,
        NW_100M: 100,
        NW_150B: 150,
        NW_200: 200,
        SE_C: 50,
        SE_75T: 75,
        SW_C: 50,
        SW_75T: 75,
        SW_75B: 9,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "mana" },
        { b1: "hp", b2: "mana", s: "hf_heal" },
        { b1: "hp" },
      ),
    },
  },
  {
    id: "boss",
    nome: "Boss: Avatar of Nature Stage 3",
    pra: "Bosses e Bosstiary, onde importa o burst curto.",
    porque: [
      "Avatar of Nature Stage 3: 15s com 100% de crítico, +15% de dano crítico e −15% de dano recebido, recarga de 60 min (menos com a supreme de cooldown).",
      "Twin Bursts Stage 1, Forked I, SIW I, Terra Wave I, Mass Healing I, ML +2.",
      "5 vessels com 2 Greaters: RM Avatar (fecha o Stage 3) e Avatar −cooldown.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        SE_C: 50,
        SE_75T: 75,
        SE_75B: 75,
        SE_100T: 100,
        SE_100M: 100,
        SE_150T: 150,
        SE_150B: 150,
        SE_100B: 25,
        SW_C: 50,
        SW_75B: 75,
        SW_75T: 75,
        SW_100B: 59,
        NE_C: 50,
        NE_75T: 75,
        NW_C: 50,
        NW_75B: 75,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "mana" },
        { b1: "hp", b2: "mana", s: "rm_SE" },
        { b1: "hp" },
        { b1: "hp", b2: "mana", s: "avatar_cd" },
      ),
    },
  },
  {
    id: "equilibrio",
    nome: "Equilíbrio: 3× Stage 2 (sua roda com gemas melhores)",
    pra: "Uso geral, misturando cura e dano: a sua roda atual.",
    porque: [
      "Mesmos pontos da sua roda: Gift of Life, BotG e Avatar em Stage 2 (+27 D&H), 7 vessels, Mass Healing II e Forked I.",
      "A mudança está nas gemas: as supremes Dodge e Ultimate Healing rendem pouco. Troque por Strong Ice Wave e Forked Thorns dano base.",
      "A gema RM BotG continua: é ela que segura o BotG no Stage 2.",
    ],
    s: {
      ...BASE,
      grades: GRADES,
      pontos: {
        NW_C: 50,
        NW_75T: 75,
        NW_100M: 100,
        NW_150B: 150,
        SE_C: 50,
        SE_75B: 75,
        SE_100M: 100,
        SE_150T: 150,
        NE_75T: 75,
        NE_100T: 100,
        NE_150T: 150,
        NE_75B: 25,
        NE_150B: 7,
        SW_C: 50,
        SW_75B: 75,
      },
      gemas: gemas(
        { b1: "hp" },
        { b1: "hp", b2: "forte_death_holy" },
        { b1: "hp", s: "rm_NE" },
        { b1: "hp" },
        { b1: "hp", s: "siw_base" },
        { b1: "hp" },
        { b1: "hp", s: "ft_base" },
      ),
    },
  },
];
