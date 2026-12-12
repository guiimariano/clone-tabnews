# Wheel of Destiny — mecânica completa

Estado: **Winter Update 2026 (client 15.40, 30/11/2026)** + rebalance de vocações de 2026.

Legenda de confiança:

- ✅ **oficial**: texto do planner oficial da CipSoft (strings que o TibiaPal espelha no
  repositório público dele)
- 🧩 **código**: código-fonte do Canary (servidor open source em que OTs como o RubinOT
  se baseiam). Foi atualizado em set/2026, então reflete a mecânica, mas alguns números
  são de antes do Winter Update.
- 🔎 **derivado**: deduzido cruzando fontes; ver a justificativa
- ⚠️ **não confirmado**

---

## 1. Pontos de promoção

| Regra                    | Valor                                                                                                                    | Conf.    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------ | -------- |
| Requisito                | promotion (20k gp, premium), level 51+                                                                                   | ✅       |
| Pontos por level         | **1 por level acima do 50** (`level − 50`)                                                                               | 🧩       |
| Extras permanentes       | até **+160**: 50 de Promotion Scrolls + 10 da Way of the Monk + 50 do Task Board (HTP) + 50 do Task Board (Elite Bounty) | tibia.gg |
| Scrolls                  | Abridged +3, Basic +5, Revised +9, Extended +13, Advanced +20 (total 50)                                                 | tibia.gg |
| Mods de gema em Grade IV | **+1 ponto por mod maxado**                                                                                              | ✅ / 🧩  |
| Reset                    | grátis, ilimitado, em qualquer protection zone; presets salvos como código                                               | tibia.gg |

**Fórmula do total:** `pontos = (level − 50) + extras + nº de mods em Grade IV`

> 🧩 No Canary, cada mod em Grade IV soma +1 aos pontos livres **e também** +1 no
> progresso de revelation de **cada** domínio. ⚠️ Não confirmei se o global faz o mesmo.

## 2. Estrutura

- **4 domínios × 9 fatias = 36 fatias.** ✅
- Fatias por domínio, do centro pra fora: 1×50, 2×75, 3×100, 2×150, 1×200.
  **Total por domínio = 1000 pontos**; a roda inteira tem 4000. 🧩
- **Regra de caminho:** uma fatia só libera quando uma fatia **vizinha** está cheia. As
  quatro fatias de 50 (centro) sempre estão liberadas. 🧩✅
- Há vizinhança **entre domínios**: as fatias de 75 e as de 100 "de borda" encostam no
  domínio ao lado. Dá pra entrar num domínio vindo do vizinho. 🧩
- Ponto parcial numa fatia dá só a Dedication proporcional. A Conviction só vem quando a
  fatia **enche**. ✅

### Os 4 domínios do druid

| Posição                | Cor (código) | Revelation                           |
| ---------------------- | ------------ | ------------------------------------ |
| Superior esquerdo (NW) | green        | **Gift of Life** (todas as vocações) |
| Superior direito (NE)  | red          | **Blessing of the Grove**            |
| Inferior direito (SE)  | purple       | **Avatar of Nature**                 |
| Inferior esquerdo (SW) | blue         | **Twin Bursts**                      |

Vizinhança: NW↔NE (topo), NE↔SE (direita), SE↔SW (baixo), SW↔NW (esquerda).

## 3. Os três tipos de perk

### Dedication (por ponto gasto, mesmo com a fatia incompleta) ✅

Cada fatia tem **um** tipo de Dedication. "+1 HP +6 mana +2 cap por ponto" é só a
lista dos tipos possíveis, não um bônus somado em cada fatia.

| Tipo                  | Druid, por ponto                           |
| --------------------- | ------------------------------------------ |
| Hit Points            | +1 HP                                      |
| Mana                  | +6 mana                                    |
| Hit Points e Mana     | +1 HP e +6 mana (só nas fatias de 200)     |
| Capacity              | +2 cap                                     |
| Mitigation Multiplier | **+0,075%** (era 0,03% antes do rebalance) |

### Conviction (quando a fatia enche) ✅

- **Augments de magia:** sempre existem **duas fatias iguais**. A primeira que você
  completa dá o bônus **I**; a segunda dá o **II**, em qualquer ordem.
- Life Leech / Mana Leech / Magic Level +1: se repetem e **somam**.
- **Gem Vessel:** **+1 Damage & Healing** e libera um encaixe de gema.
- **Revelation Mastery:** **+125 pontos de progresso** na revelation do domínio.
- Passivas: Healing Link e Runic Mastery.

### Revelation (por pontos no domínio) ✅

| Stage | Progresso no domínio | Bônus de Damage & Healing          |
| ----- | -------------------- | ---------------------------------- |
| 1     | 250                  | **+4**                             |
| 2     | 500                  | **+9** (não soma com o do stage 1) |
| 3     | 1000                 | **+20**                            |

- Progresso = pontos gastos no domínio + Revelation Mastery da fatia (125) +
  Revelation Mastery de gema (150/165/180/225 por grade) [+ mods grade IV 🧩].
- O bônus de D&H vale **por domínio**. 4 domínios no stage 3 = +80 (confirmado pelos
  testes do planner: roda cheia = 80 de grid + 8 dos vessels = **88 D&H**).

### Breakpoints de level (só pontos de level, sem extras)

| Stage | Pontos gastos no domínio (com a fatia de Mastery) | Level |
| ----- | ------------------------------------------------- | ----- |
| 1     | 125 (50 + 75 da Mastery)                          | 175   |
| 2     | 375                                               | 425   |
| 3     | 875                                               | 925   |

Com gema Revelation Mastery grade IV (+225) no mesmo domínio: Stage 2 com **150** gastos
e Stage 3 com **650** gastos. Os extras (até 160) adiantam tudo.

## 4. Damage & Healing (D&H): como funciona de verdade 🧩

Pelo código do Canary (`Game::applyWheelOfDestinyEffectsToDamage` e `applyWheelOfDestinyHealing`):

1. O valor é **fixo**: soma +N em **cada hit, em cada alvo**, de qualquer magia de
   ataque, runa ou cura (incluindo curas em outros).
2. Ordem do cálculo de dano:
   `fórmula da magia → crítico → resistência/fraqueza do monstro e armor → bônus de prey → multiplicadores % da wheel → **+D&H fixo** → bônus % do Twin Bursts → buffs`
   Ou seja, o D&H **não** é multiplicado por crítico nem por fraqueza.
3. Na cura: `fórmula → % da wheel → **+D&H** → Healing Link (porcentagem da cura já com D&H) → Blessing of the Grove %`.

**Consequência:** o D&H rende mais quanto **mais hits** você dá (muitos alvos, magias de
área) e quanto **menor** é o dano por hit (level baixo). Em level alto, +1 D&H
representa cerca de 0,05–0,15% do dano.

## 5. Limites globais ✅

- Cooldown de magia nunca cai abaixo de **50% do cooldown base**.
- **Resistências vindas de gemas: no máximo 30% somadas.**
- Alcance de magia: no máximo 10.
- Alvos de chain: no máximo 12.
- Cooldown augments em grade II–IV não reduzem mais o cooldown; dão chance de
  **Momentum** (+0,33% / +0,66% / +1%).

## 6. Revelations do druid: números oficiais ✅

| Perk                      | Stage 1 / 2 / 3                                                                                                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Gift of Life**          | Se um golpe (exceto agony) fosse te matar e o overkill for < 20/25/30% da vida máx., cura 20/25/30% da vida, reduz em 60s o cooldown de todas as magias e restaura 20/25/30% da mana. CD **30h / 20h / 10h**, que só corre com battle sign |
| **Blessing of the Grove** | Curas podem dar **crítico** (usa sua chance e dano crítico). +5% / 7,5% / 10% de cura em alvos abaixo de 60% HP; **dobra** abaixo de 30%                                                                                                   |
| **Twin Bursts**           | Libera **Ice Burst** (`exevo ulus frigo`) e **Terra Burst** (`exevo ulus tera`), anel em volta de você, com CD compartilhado. +20% / 40% / 60% de dano em alvos com **mais de 60% HP**. CD **22s / 18s / 14s**                             |
| **Avatar of Nature**      | `uteta res dru`. Avatar por 15s: −5/10/15% de dano recebido, **todos os ataques críticos** com +5/10/15% de dano crítico extra. CD **120 / 90 / 60 min**                                                                                   |

Detalhes do código 🧩:

- Ice/Terra Burst: lvl 300, 230 mana, fórmula `lvl/5 + ML×7` a `lvl/5 + ML×10,5`,
  área ring1-burst3.
- Avatar of Nature: lvl 300, 2200 mana.
- O bônus do Blessing of the Grove **não** vale pra cura em si mesmo. Twin Bursts **não**
  vale contra você (PvP self).

## 7. Passivas e leech

| Perk              | Efeito oficial ✅                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Healing Link**  | Ao curar alguém com Nature's Embrace ou Heal Friend, você se cura em **25%** da cura aplicada                                  |
| **Runic Mastery** | Ao usar runa, 25% de chance de +10% de magic level; **+20%** se for runa que sua vocação cria (Avalanche, Stone Shower, UH...) |
| Magic Skill Boost | +1 magic level por fatia (4 fatias → **+4 ML**)                                                                                |
| Mana Leech        | 🧩 +0,25% por fatia (4 fatias → **+1%**) ⚠️ valor pré-Winter                                                                   |
| Life Leech        | 🧩 +0,75% por fatia (4 fatias → **+3%**) ⚠️ valor pré-Winter                                                                   |
