# Quanto vale cada coisa: D&H × gemas × stages × status

Este doc existe para responder perguntas do tipo **"vale mais X ou Y?"** sem consultar
outros sites. A unidade de comparação é o **"D&H equivalente"**: quantos pontos de Damage &
Healing fixo dariam o mesmo dano total.

## 1. O modelo (simplificado, mas honesto)

- Cenário: box de **6 monstros**, rotação solo típica pós-rebalance (janela de 12s):
  Forked Glacier ×2 (6 hits), Forked Thorns ×2 (6 hits), Strong Ice Wave ×2 (5 hits),
  Ice/Terra Burst a cada 22s e Eternal Winter a cada 40s (6 hits).
  São **~39 hits a cada 12s**.
- Dano médio por hit: fórmulas do Canary ajustadas pelas bases do rebalance
  (SIW 140, Forked Glacier 90, Forked Thorns 97). ML estimado (natural + equipamento).
- Mods "% base damage" de uma magia valem `% × dano daquela magia ÷ hits totais`.
- Mods de **crítico** valem `% × sua chance de crítico × dano da magia ÷ hits`.
- As fórmulas para refazer a conta estão na seção 6.

> É um modelo de ordem de grandeza. Mudar o tamanho do box ou a rotação muda os números,
> mas não muda o **ranking** das conclusões abaixo.

## 2. Resultado

| Item                                                          | lvl 300 (ML ~105) | lvl 600 (ML ~135) | lvl 1000 (ML ~150) |
| ------------------------------------------------------------- | ----------------- | ----------------- | ------------------ |
| **+1 D&H = % do seu dano**                                    | 0,17%             | 0,13%             | 0,11%              |
| Hit médio SIW / Forked Glacier / Burst                        | 680 / 440 / 980   | 900 / 580 / 1300  | 1065 / 685 / 1510  |
| Supreme **SIW +8% base** (gr I)                               | ~14               | ~19               | ~22                |
| Supreme **SIW +12% base** (gr IV)                             | ~21               | ~28               | ~33                |
| Supreme Forked Glacier/Thorns +6% base (gr I)                 | ~8–9              | ~11–12            | ~13–14             |
| Supreme Forked +9% base (gr IV)                               | ~12               | ~16               | ~19                |
| Supreme Ice/Terra Burst +7% base (gr I)                       | ~6                | ~8                | ~9                 |
| Supreme Eternal Winter +8% base (gr I)                        | ~4                | ~5                | ~6                 |
| **Cada stage do Twin Bursts (+20%)** ¹                        | ~11–16            | ~15–22            | ~18–25             |
| Supreme de **crítico** (+15% SIW) com 5–10% de chance de crit | ~1–3              | ~2–3,5            | ~2–4               |
| Revelation Stage 1 de um domínio                              | **+4**            | +4                | +4                 |
| Stage 1 → 2                                                   | **+5**            | +5                | +5                 |
| Stage 2 → 3                                                   | **+11**           | +11               | +11                |
| Gem Vessel (só a parte de D&H)                                | +1                | +1                | +1                 |

¹ O bônus do Twin Bursts só vale em alvos **acima de 60% de vida**: forte no primeiro
burst do pull, fraco no fim do box. O stage 2 e o 3 também baixam o cooldown
(22 → 18 → 14s), o que aumenta o número de bursts.

## 3. Conclusões (as regras de bolso)

1. **Gem Vessel nunca é "D&H ou gema": ele dá os dois.** O +1 D&H é detalhe. O que vale é a
   gema que entra. Uma Greater (2 basic + 1 supreme) vale muito mais que qualquer +1.
2. **"Subir o stage (mais D&H) ou desviar para pegar uma Greater?"**
   - O D&H do stage sozinho é pouco: **+4 / +5 / +11**. Uma supreme de dano numa magia
     principal (SIW, Forked) vale **~10–30 D&H**. Então, **só pelo D&H, a Greater
     ganha**.
   - O que decide é **o perk do stage**:
     - **Twin Bursts** stage 2/3: cada stage vale ~15–25 D&H (+20% e CD menor). Empata ou
       supera uma Greater com supreme de dano.
     - **Blessing of the Grove**: vale para **party/heal** (curas críticas e +cura em
       quem está baixo). Em solo quase não rende dano.
     - **Avatar of Nature**: 15s de burst a cada 60–120 min. Vale pra boss e emergência,
       não pra XP/h.
     - **Gift of Life**: seguro de vida (1 vez a cada 10–30h). O valor é não morrer.
   - Resumo: **solo XP** → Greater com supreme de dano ≥ stage de Twin Bursts ≫ stage
     de qualquer outra coisa. **Party/heal** → BotG stage 2 é prioridade.
3. **Supreme de dano base > supreme de crítico** para druid. Crítico só rende com chance
   de crit (itens, charm, Avatar). Sem isso, o mod de crit vale 5–10× menos que o de base
   damage da mesma magia.
4. **Escolha a supreme da magia que mais acerta hits.** SIW (wave grande, CD 4s) e as
   Forked (até 7 alvos) são as melhores. Eternal Winter e Bursts acertam pouco por causa do
   cooldown.
5. **Revelation Mastery em gema (+150 → +225)** é a supreme mais "barata" em pontos. Ela
   equivale a **150–225 pontos de promoção** dentro de um domínio, ou seja, adianta um
   stage inteiro. Se faltam ≤225 pontos pro próximo stage de Twin Bursts ou BotG, ela vale
   mais que qualquer supreme de dano.
6. **D&H rende mais em level baixo e em magias de muitos alvos.** Em level 300, +1 D&H =
   0,17% do dano; em 1000, 0,11%. Rende também em heal de party (Mass Healing: +N em cada
   pessoa curada).
7. **Fatias de 75 de ML +1** (NW 75 base, SE 75 topo) são muito eficientes. +1 ML aumenta
   todo o dano/cura em ~0,6–0,9% (cada ML soma ~6–9 de dano por hit nas magias
   principais). **+1 ML ≈ 5–8 D&H** e ainda vem com Dedication.

## 4. Status: HP × Mana × Mitigation × Cap

| Recurso                                   | Valor real para druid                                                                                                                                                                                                            |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HP** (+1/pt, gema +100→150)             | Sobrevivência direta. Com o **Mana Buffer**, o dano que passaria da sua vida sai da mana ×10, então HP continua sendo a defesa mais eficiente por ponto                                                                          |
| **Mana** (+6/pt, gema +600→900)           | Sustain (potions, ultimate) **e** defesa: 10 de mana = 1 de "vida extra" no Mana Buffer. +6 mana/pt ≈ **0,6 HP efetivo/pt** contra 1 HP/pt do HP. A mana também alimenta magias caras como Avatar (2200) e Eternal Winter (1050) |
| **Mitigation** (+0,075%/pt, gema +20→30%) | Multiplicador **da sua mitigation base**. Para mages a base é baixa, então em valor absoluto rende pouco ⚠️. Pense nela como desempate (o otimizador do TibiaPal faz assim)                                                      |
| **Capacity** (+2/pt)                      | Conforto. Zero impacto em dano/defesa                                                                                                                                                                                            |

Ranking por ponto para hunt: **dano/heal (D&H, ML, augments) > HP > Mana > Mitigation >
Capacity**. É o mesmo critério do otimizador do TibiaPal, que prioriza D&H, skill e HP e
usa mitigation, mana e cap só para desempatar.

### Gemas pequenas (basic mods)

- **Lesser:** HP (+100) costuma ganhar de Mana (+600 ≈ 60 HP efetivo no buffer). Para
  hunt com elemento forte, use **resistência elemental** (+2% → 3% num elemento só).
- **Regular:** 2 basic diferentes. Bons pares: resist do elemento da hunt + HP, ou
  HP/Mana + resist.
- **Teto:** resistências de gemas somam **no máximo 30%**. Não passe disso.

## 5. Perguntas rápidas → resposta

| Pergunta                           | Resposta curta                                                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D&H maior ou gema grande?          | Gema grande, **exceto** se o stage em jogo for de Twin Bursts (solo) ou BotG (party). Ver §3.2                                                                                  |
| Vale pegar vessel fora do caminho? | Se a gema que entra for Greater (3º, 5º, 7º ou 8º vessel): sim. Lesser/Regular: só se for barato (fatia de 50/75)                                                               |
| Qual supreme usar no 1º Greater?   | Solo: **Revelation Mastery Twin Bursts** (adianta stage) ou **SIW base damage**. Party: **RM Blessing of the Grove**                                                            |
| Mod de crítico presta?             | Só se você tiver chance de crit relevante. Senão, pegue base damage                                                                                                             |
| Grade IV compensa?                 | Basic: +50% do valor, +5/+5/+5 por grade e +1 ponto. Supreme: mesma lógica, mais cara (92,5kk). Priorize subir grade dos mods que você **usa em todas as builds** (HP, RM, SIW) |
| HP ou Mana na Dedication?          | HP por ponto é melhor para sobreviver. Mana entra porque vem junto nas fatias do caminho                                                                                        |
| Mitigation vale?                   | Pouco para mage. É desempate                                                                                                                                                    |
| Healing Link vale em solo?         | Não (só cura você ao curar outra pessoa). Em party é ótimo                                                                                                                      |
| Runic Mastery vale?                | Sim, se você usa muita Avalanche/Stone Shower/UH (+20% ML em 25% das runas ≈ +5% no dano/cura de runa)                                                                          |

## 6. Como refazer a conta para o seu personagem

```
hit_medio(magia) ≈ (level/5 + ML × k) × fator
  SIW: k ≈ 6,05 (+34 fixo), fator 140/150
  Forked Glacier: mesmo k do SIW, fator 90/150
  Forked Thorns: fator 97/150
  Ice/Terra Burst: k = 8,75
  Eternal Winter: k = 9

D&H_equivalente(mod % na magia S) = % × hit_medio(S) × hits_de_S ÷ hits_totais
```

Troque o nº de alvos e a rotação pelo que você realmente usa na sua hunt.
