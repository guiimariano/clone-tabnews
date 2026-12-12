# Fontes e pendências

## Fontes lidas

| Fonte                                                                                                                                     | Usada em                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| https://tibiawatch.com/rubinot                                                                                                            | mundos, online, ranking                       |
| https://tibiawatch.com/rubinot/rates                                                                                                      | rates, party, stamina                         |
| https://otland.net/threads/france-13-30-rubinot-europe-version-february-21-at-19-00-cet-15-00-brt-biggest-brazilian-actual-server.287971/ | sistemas exclusivos, castle, versão EU (2024) |
| https://tibia.gg/en/articles/wheel-of-destiny-guide                                                                                       | wheel                                         |
| https://tibia.gg/en/articles/gem-atelier-and-mods-guide                                                                                   | gemas                                         |
| https://tibia.gg/en/wiki/gem-mods                                                                                                         | mods do druid                                 |
| https://tibia.gg/en/articles/winter-update-2026-guide                                                                                     | Winter Update 2026                            |
| https://tibia.gg/en/articles/druid-vocation-guide                                                                                         | magias novas                                  |
| https://tibia.gg/en/articles/best-solo-hunts-mage                                                                                         | hunts                                         |
| https://tibiaroute.com/news/Vocation-Adjustments-Release-State-8833-E95k                                                                  | rebalance (02/06/2026)                        |
| https://tibiaroute.com/news/Vocation-Adjustments-Changes-8872-J8pb                                                                        | ajustes (07/07/2026)                          |
| https://www.tibiaqa.com/39867/what-are-the-new-spell-implemented-for-druid                                                                | Forked spells                                 |
| https://www.tibiaqa.com/39847/what-are-all-changes-in-the-druids-skill-wheel-with-the-rebalacing                                          | wheel do druid                                |
| https://tibiapal.com/wheels                                                                                                               | progressão de pontos / gemas                  |
| https://tibiaplan.com/guides/tibia-equipment/druid/                                                                                       | BIS e sets por elemento                       |
| https://tibiapal.com/equipment                                                                                                            | proteções dos itens                           |
| https://otservzone.com/blog/druid-items-ed-best-weapons-armor-shields                                                                     | itens de ED, imbuements                       |

### Fontes da Wheel (estudo aprofundado)

| Fonte                                                                                                                                                                     | O que deu                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| github.com/opentibiabr/canary: `src/creatures/players/components/wheel/*`, `src/io/io_wheel.cpp`, `src/game/game.cpp`, `src/creatures/combat/combat.cpp` (main, set/2026) | Layout das fatias, regra de caminho, pontos por level, D&H por stage, ordem do cálculo de dano, valores de leech/ML, custos de grade |
| github.com/PawelKusnierek/TibiaPal: `_site/data/wheel-planner/SkillwheelStringsJsonLibrary.json`                                                                          | **Strings oficiais do planner da CipSoft (Winter 2026)**: todos os perks, augments, revelations e mods com grades I–IV, limites      |
| TibiaPal PR #110 (17/11/2026) e `_tests/wheel-winter.test.cjs`                                                                                                            | Onde ficaram as Revelation Masteries e os vessels no 15.40; roda cheia = 80 + 8 D&H                                                  |
| TibiaPal `_data/wheels/druid.json`                                                                                                                                        | Builds publicadas por pontos                                                                                                         |
| https://tibia.gg/en/wiki/wheel-of-destiny                                                                                                                                 | Catálogo de perks do druid, 0,075% de mitigation/pt                                                                                  |

Layout da Wheel: **confirmado** com a print da roda do jogo (RubinOT, 12/12/2026). As 36
fatias foram conferidas por ícone. Pendência: a Dedication de mana do jogo (+3.300) não
bate com a conta (+2.250); ver `wheel/02-mapa-druid.md`.

Só snippets de busca (página não aberta): rubinot.com.br/changelog, /news,
/launch/asterian, /serverinfo; ExitLag blog; vídeos do YouTube:

- https://www.youtube.com/watch?v=MDX8weajDfc (tier list de hunts 0–1000)
- https://www.youtube.com/watch?v=9y1XIWoc2oY (druid rush 0–500)
- https://www.youtube.com/watch?v=geeGFq9FO20 (Warzone 1, ED/MS 350+)
- https://www.youtube.com/watch?v=ioet3kTZav0 (hunts de farm, ED/MS 550)

## Bloqueadas para acesso automatizado

rubinot.com.br (403), tibia.com (403), tibiawiki.com.br (403), tibia.fandom.com (402),
tibiabuddy.com (402), intibia.com (429). Abrir no navegador e colar o texto resolve.

## Pendências (prioridade)

1. **Confirmar versão do RubinOT** — se o rebalance de druid de 2026 e o Winter Update
   2026 (8 gemas, Revelation Mastery) estão ativos em todos os mundos ou só no Asterian.
2. **Exclusivos do RubinOT**: regras do autoloot, Linked Tasks novas, benefícios
   Plus/VIP, roleta, preço das Rubini Coins, Lunarite (itens do Summer Update 2026 —
   tem peça de druid?).
3. **Hunts com números do RubinOT** (XP/h e profit/h com rate do servidor).
4. **Onde obter cada item** (quest/boss/market) do doc de equipamentos.
5. Stage values exatos do **Twin Bursts** (só achei fonte secundária).
6. Conferir palavras/level/mana das magias marcadas com ⚠️.
7. Bosses relevantes pra druid (bosstiary, Vesperon Bloodrictus, Rotten Blood, Soul War).
8. Imbuements recomendados completos e charms do bestiary.
