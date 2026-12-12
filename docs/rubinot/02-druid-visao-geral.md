# Druid — visão geral (estado de dez/2026)

O druid passou por um **rebalance grande em 2026** no Tibia global
(notícias de 02/06/2026 e ajustes de 07/07/2026). Antes dele, o druid solo era a vocação
mais fraca: na faixa 400–600, fazia ~40% da raw XP/h da melhor vocação (monk); depois
do rebalance, ~72% (dado de guia de terceiros, tratar como aproximado).

> ⚠️ Confirmar no RubinOT se o rebalance está aplicado com esses mesmos números.

## Identidade

- Elementos: **Ice** e **Earth** (o druid não usa fire/energy/death de ataque).
- Melhor healer do jogo: Heal Friend, Nature's Embrace, Mass Healing, Ultimate Healing Rune.
- Forte em party (heal + suporte) e, desde 2026, competitivo em solo com as Forked.

## Stances (desbloqueiam na promotion)

Só uma ativa por vez, persiste entre logins, pode ficar sem nenhuma.

| Stance                  | Efeito                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Shared Conservation** | Heal Friend e Nature's Embrace curam também um 2º alvo da party (na tela) com 30% da cura. Self-heal +10%. → **party** |
| **Elemental Synthesis** | +10% do magic level como ice e earth magic level. → **solo/dano**                                                      |

## Mana Buffer (druid e sorcerer)

Mecânica de sobrevivência dos mages:

- Dano excedente (overkill) é **multiplicado por 10** e descontado da mana
  (era 8 no lançamento, subiu para 10 em 07/07/2026).
- Também consome 25% da mana máxima, no máximo 1x a cada 2s.
- Se a mana acabar, morre.

## Magias novas

| Magia                     | Palavras          | Lvl | Mana | CD  | Base         | Alvos        |
| ------------------------- | ----------------- | --- | ---- | --- | ------------ | ------------ |
| **Forked Thorns** (earth) | `exevo fur tera`  | 80  | 180  | 6s  | 97 (era 105) | alvo + até 5 |
| **Forked Glacier** (ice)  | `exevo fur frigo` | 90  | 180  | 6s  | 90 (era 97)  | alvo + até 6 |

Premium. São o "core" do druid solo agora — dano em área no alvo, sem depender de wave
direcional.

## Magias alteradas no rebalance

| Magia                          | Mudança                                  |
| ------------------------------ | ---------------------------------------- |
| Strong Terra Strike            | base 90 → 115, alcance 3 → 7             |
| Strong Ice Strike              | base 90 → 115, alcance 3 → 7             |
| Ultimate Terra Strike          | base 150 → 195, alcance 3 → 7            |
| Ultimate Ice Strike            | base 150 → 195, alcance 3 → 7            |
| Strong Ice Wave                | CD 4s, área maior, base 150 → 140 (jul)  |
| Wrath of Nature                | base 150 → 175, mais consistente         |
| Nature's Embrace               | cura base 650 → **2000**                 |
| Heal Friend / Nature's Embrace | curas mais consistentes (menos variação) |

Mudanças gerais que afetam druid:

- Curas podem dar **crítico** (via Blessing of the Grove, ver wheel).
- Nova **Superior Mana Potion**: 254 gp, 240–360 mana, lvl 100.
- Ultimate Healing Rune não pode mais ser usada em outros personagens.
- Combat modes removidos; spellbooks com +60% de defesa.
- Energy ring: 2 de mana por ponto de dano (era 1).
- Winter Update 2026: waves direcionais podem mirar na direção, no alvo ou no cursor.

## Lista de magias e runas (⚠️ de memória — conferir level/mana)

### Ataque

| Magia                                     | Palavras                               | Elemento    |
| ----------------------------------------- | -------------------------------------- | ----------- |
| Ice Strike / Terra Strike                 | `exori frigo` / `exori tera`           | ice / earth |
| Strong Ice / Terra Strike                 | `exori gran frigo` / `exori gran tera` |             |
| Ultimate Ice / Terra Strike               | `exori max frigo` / `exori max tera`   |             |
| Ice Wave                                  | `exevo frigo hur`                      | ice         |
| Strong Ice Wave                           | `exevo gran frigo hur`                 | ice         |
| Terra Wave                                | `exevo tera hur`                       | earth       |
| Eternal Winter (ultimate)                 | `exevo gran mas frigo`                 | ice         |
| Wrath of Nature (ultimate)                | `exevo gran mas tera`                  | earth       |
| Ice Burst / Terra Burst (via Twin Bursts) | `exevo ulus frigo` / `exevo ulus tera` |             |

### Cura e suporte

| Magia                        | Palavras             |
| ---------------------------- | -------------------- |
| Heal Friend                  | `exura sio`          |
| Nature's Embrace             | `exura gran sio`     |
| Mass Healing                 | `exura gran mas res` |
| Avatar of Nature (via wheel) | `uteta res dru`      |

### Runas úteis

Avalanche (ice, área), Stone Shower (earth, área), Ultimate Healing Rune, Paralyze,
Magic Wall, Wild Growth.

## Rotação típica de hunt solo (síntese)

1. Forked Thorns / Forked Glacier no CD (conforme fraqueza do bicho).
2. Strong Ice Wave / Terra Wave quando o box estiver alinhado.
3. Twin Bursts (Ice/Terra Burst) se a wheel estiver em SW.
4. Avalanche/Stone Shower para preencher.
5. Ultimate (Eternal Winter / Wrath of Nature) com o box completo.
6. Stance **Elemental Synthesis**.
