# Mapa fatia a fatia — Druid (Winter Update 2026)

**Status: confirmado com a roda do jogo** (print do RubinOT, 12/12/2026). Cada uma das
36 fatias foi conferida pelo **selo de Dedication** (coração = HP, raio = mana,
peso = capacity, seta + escudo = mitigation, coração + raio = HP e mana) e pelo
**ícone do Conviction**.

A reconstrução a partir das fontes (código do Canary + mudança do Winter 15.40 descrita
no PR #110 do TibiaPal) já acertava Dedications, leech, ML, vessels, Masteries e
passivas. **Só os augments estavam trocados.** A print corrigiu isso. Os pares de
augment foram identificados pelo ícone, e o "Mass Healing II" e o "Forked I" do
personagem bateram com as fatias cheias.

Ícones dos augments na roda: Forked = bola partida gelo/terra · Strong Ice Wave =
cristais de gelo · Heal Friend = figura com escudo dourado · Mass Healing = figura
clara · Terra Wave = planta verde. Todos aparecem com um "+" verde.

Nomes: "topo" = lado que encosta no domínio vizinho de cima/da direita, "base" = lado
oposto. Anéis: 50 (centro) → 75 → 100 → 150 → 200 (borda).

---

## NW — Gift of Life

| Anel | Fatia                | Dedication | Conviction                        |
| ---- | -------------------- | ---------- | --------------------------------- |
| 50   | centro               | Capacity   | **Gem Vessel**                    |
| 75   | topo (encosta no NE) | Mana       | **Revelation Mastery (GoL) +125** |
| 75   | base (encosta no SW) | Mana       | Magic Level +1                    |
| 100  | topo (encosta no NE) | HP         | Life Leech                        |
| 100  | meio                 | HP         | **Aug. Mass Healing**             |
| 100  | base (encosta no SW) | HP         | **Aug. Terra Wave**               |
| 150  | topo                 | Mitigation | Mana Leech                        |
| 150  | base                 | Mitigation | **Gem Vessel**                    |
| 200  | borda                | HP + Mana  | **Healing Link**                  |

## NE — Blessing of the Grove

| Anel | Fatia                | Dedication | Conviction                         |
| ---- | -------------------- | ---------- | ---------------------------------- |
| 50   | centro               | Mitigation | **Aug. Strong Ice Wave**           |
| 75   | topo (encosta no NW) | Capacity   | **Gem Vessel**                     |
| 75   | base (encosta no SE) | Capacity   | **Revelation Mastery (BotG) +125** |
| 100  | topo (encosta no NW) | Mana       | Magic Level +1                     |
| 100  | meio                 | Mana       | **Aug. Heal Friend**               |
| 100  | base (encosta no SE) | Mana       | Life Leech                         |
| 150  | topo                 | HP         | **Gem Vessel**                     |
| 150  | base                 | HP         | Mana Leech                         |
| 200  | borda                | HP + Mana  | **Aug. Forked Spells**             |

## SE — Avatar of Nature

| Anel | Fatia                | Dedication | Conviction                           |
| ---- | -------------------- | ---------- | ------------------------------------ |
| 50   | centro               | HP         | **Gem Vessel**                       |
| 75   | topo (encosta no NE) | Mitigation | Magic Level +1                       |
| 75   | base (encosta no SW) | Mitigation | **Revelation Mastery (Avatar) +125** |
| 100  | topo (encosta no NE) | Capacity   | **Aug. Terra Wave**                  |
| 100  | meio                 | Capacity   | **Aug. Mass Healing**                |
| 100  | base (encosta no SW) | Capacity   | Mana Leech                           |
| 150  | topo                 | Mana       | **Gem Vessel**                       |
| 150  | base                 | Mana       | Life Leech                           |
| 200  | borda                | HP + Mana  | **Runic Mastery**                    |

## SW — Twin Bursts

| Anel | Fatia                | Dedication | Conviction                                |
| ---- | -------------------- | ---------- | ----------------------------------------- |
| 50   | centro               | Mana       | **Aug. Forked Spells**                    |
| 75   | topo (encosta no NW) | HP         | **Revelation Mastery (Twin Bursts) +125** |
| 75   | base (encosta no SE) | HP         | **Gem Vessel**                            |
| 100  | topo (encosta no NW) | Mitigation | Mana Leech                                |
| 100  | meio                 | Mitigation | **Aug. Heal Friend**                      |
| 100  | base (encosta no SE) | Mitigation | Magic Level +1                            |
| 150  | topo                 | Capacity   | Life Leech                                |
| 150  | base                 | Capacity   | **Gem Vessel**                            |
| 200  | borda                | HP + Mana  | **Aug. Strong Ice Wave**                  |

---

## Pares de augment (o 1º que você completa dá o I, o 2º dá o II)

| Augment         | Fatias                    | I                   | II                 |
| --------------- | ------------------------- | ------------------- | ------------------ |
| Forked Spells   | **SW 50** + **NE 200**    | −2s CD nas 2 Forked | +1 alvo nas Forked |
| Strong Ice Wave | **NE 50** + **SW 200**    | +6% dano base       | área maior         |
| Heal Friend     | NE 100 meio + SW 100 meio | +4% cura            | +6% cura           |
| Mass Healing    | NW 100 meio + SE 100 meio | +4% cura            | área maior         |
| Terra Wave      | NW 100 base + SE 100 topo | +6,5% dano base     | 10% life leech     |

Consequência prática: **Forked I e SIW I saem barato** (fatias de 50, no centro), mas o
**Forked II e o SIW II ficam nas bordas de 200**, as fatias mais caras da roda.

## Resumos úteis

### Onde estão os 8 Gem Vessels

NW centro 50 · NW 150 base · NE 75 topo · NE 150 topo · SE centro 50 · SE 150 topo ·
SW 75 base · SW 150 base.

**Os mais baratos:** NW 50 e SE 50 (50 pts cada, sem pré-requisito) e SW 75 base / NE 75
topo (precisam só do centro do domínio; o NE 75 topo também abre pelo NW 75 topo).

A **ordem de qualidade é fixa**, qualquer que seja a fatia que você completa:
1º Lesser → 2º Regular → **3º Greater** → 4º Lesser → **5º Greater** → 6º Regular →
**7º Greater** → **8º Greater**.

### Onde está cada Revelation Mastery

Sempre no **anel 75 ao lado do centro**. Caminho mínimo pra Stage 1 de qualquer
revelation: **centro 50 + Mastery 75 = 125 pontos**.

### Contagem total do druid

- +4 Magic Level (NW 75 base, NE 100 topo, SE 75 topo, SW 100 base)
- 4× Mana Leech (NW 150 topo, NE 150 base, SE 100 base, SW 100 topo)
- 4× Life Leech (NW 100 topo, NE 100 base, SE 150 base, SW 150 topo)
- 2 passivas (Healing Link no NW 200, Runic Mastery no SE 200)
- 10 fatias de augment (5 magias × 2)
- 8 vessels + 4 Masteries

## Pendência

A Dedication de **mana** da roda do Guiizao aparece no jogo como **+3.300**. Pelo mapa e
pelo valor oficial (+6/pt), a conta dá **+2.250**. HP, cap e mitigation batem exato.
Pode ser algo específico do RubinOT ou um bônus que entra nesse campo. Vale conferir com
o tooltip de uma fatia de mana no jogo (quanto ela mostra "por ponto").
