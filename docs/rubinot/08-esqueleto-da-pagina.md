# Esqueleto proposto da página `/rubinot`

Proposta inicial pra discutir. O projeto usa Next.js com `pages/` (ex.: `pages/financas.js`),
então a página seria `pages/rubinot.js` (ou `pages/rubinot/index.js` + subpáginas).

## Estrutura

```
/rubinot
├── Hero           — "RubinOT • Druid" + level/mundo do personagem (opcional)
├── Servidor       — cards de rates (XP, ML), stamina, party bonus, mundos
├── Druid          — identidade, stances, Mana Buffer, magias (tabela)
├── Roda do Destino— diagrama dos 4 domínios + revelations + build por faixa
├── Gemas          — tipos, mods do druid, custo de grades (calculadora?)
├── Equipamentos   — seletor de level → itens por slot; sets por elemento
├── Hunts          — filtro por level; "rota de up"
└── Fontes         — links + data da última atualização
```

Alternativa com subpáginas: `/rubinot`, `/rubinot/druid/wheel`, `/rubinot/druid/gemas`,
`/rubinot/druid/equipamentos`, `/rubinot/druid/hunts`.

## Dados

Sugiro tirar as tabelas dos `.md` para arquivos de dados, pra página renderizar
e pra ficar fácil atualizar:

```
lib/rubinot/
├── rates.js          // tabela XP/skill/ML, party, stamina
├── mundos.js
├── magias-druid.js   // { nome, palavras, level, mana, cd, elemento, tipo }
├── wheel-druid.js    // revelations, convictions, builds
├── gemas-druid.js    // basic/supreme mods, custos
├── equipamentos.js   // { slot, nome, level, ml, protecoes, slots, fonte }
└── hunts-druid.js    // { levelMin, levelMax, nome, local, bichos, elemento, obs }
```

## Ideias de interatividade

- **"Meu level"**: um input que filtra hunts e equipamentos e mostra quantos pontos de
  wheel você tem (level − 50 + extras) e quais revelations já alcança.
- **Calculadora de rate**: XP/h raw do global × rate do RubinOT da faixa.
- **Custo de gemas**: quanto falta (gp + fragments) pra levar os mods à grade IV.
- **Seletor de elemento**: escolhe a hunt → sugere o set de proteção.
