# Builds de Druid: como montar a melhor roda

Tudo aqui usa o mapa de [02-mapa-druid.md](02-mapa-druid.md) e os valores de
[03-valor-relativo.md](03-valor-relativo.md). O mapa foi conferido com a roda do jogo.
Monte e compare builds no [simulador](/rubinot/simulador).

`pts = (level − 50) + extras (até 160) + mods em grade IV`

## 1. Eficiência por ponto (o que comprar primeiro)

| Compra                                                  | Custo  | Ganho                                                        | D&H eq. por ponto |
| ------------------------------------------------------- | ------ | ------------------------------------------------------------ | ----------------- |
| Vessel que vai receber uma **Greater** (3º, 5º, 7º, 8º) | 75–150 | 2 basic + supreme (~10–30 D&H eq. ou +150–225 de revelation) | **0,10–0,40**     |
| SW 50 (Forked I: −2s CD nas Forked)                     | 50     | +33% de casts de Forked                                      | altíssimo         |
| NE 50 (SIW I: +6% dano base na Strong Ice Wave)         | 50     | ~10–15 D&H eq.                                               | 0,2–0,3           |
| Fatia de 75 de **ML +1** (NW 75 base, SE 75 topo)       | 75     | ~5–8 D&H eq.                                                 | 0,07–0,10         |
| **Mastery** de 75 num domínio com o centro já pago      | 75     | Stage 1 = +4 D&H + perk                                      | 0,05 + perk       |
| Vessel Lesser/Regular barato (50/75)                    | 50–75  | 1 basic (+100 HP, +2–3% resist) + 1 D&H                      | defensivo         |
| Fatia de 100 de ML +1                                   | 100    | ~5–8 D&H eq.                                                 | 0,05–0,08         |
| Stage 1 → 2 gastando pontos (250)                       | 250    | +5 D&H + perk melhor                                         | 0,02 + perk       |
| Stage 2 → 3 (500)                                       | 500    | +11 D&H + perk melhor                                        | 0,02 + perk       |

**Regra:** primeiro o **núcleo barato** (Forked I, vessels de 50, Masteries de 75, ML de 75).
Depois, **vessels de Greater**. Só então "afunde" num domínio para stage 2/3, e apenas
no domínio cujo perk importa pra você (Twin Bursts no solo, BotG na party).

## 2. Build A — Solo XP (Twin Bursts)

| Pts acumulados | Adiciona                                            | Resultado                                                                                                                    |
| -------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 50             | SW 50                                               | **Forked I** (−2s CD)                                                                                                        |
| 100            | NW 50                                               | Vessel #1 (Lesser)                                                                                                           |
| 150            | SE 50                                               | Vessel #2 (Regular)                                                                                                          |
| 225            | SW 75 topo (Mastery)                                | **Twin Bursts Stage 1** (+4 D&H)                                                                                             |
| 300            | SW 75 base                                          | Vessel #3 = **1ª Greater** → coloque **RM Twin Bursts** → **TB Stage 2** (com RM grade IV; com grade I precisa de +75 em SW) |
| 375            | NW 75 base                                          | **ML +1**                                                                                                                    |
| 450            | SE 75 topo                                          | **ML +1**                                                                                                                    |
| 525            | SE 75 base (Mastery)                                | **Avatar of Nature Stage 1** (+4 D&H)                                                                                        |
| 600            | NW 75 topo (Mastery)                                | **Gift of Life Stage 1** (+4 D&H)                                                                                            |
| 700            | SW 100 base                                         | **ML +1**                                                                                                                    |
| 775            | NE 75 topo (vizinho do NW 75 topo)                  | Vessel #4 (Lesser)                                                                                                           |
| 875            | SW 100 meio                                         | Aug. Heal Friend I (abre o SW 150 base)                                                                                      |
| 1025           | SW 150 base                                         | Vessel #5 = **2ª Greater** → SIW base damage ou Forked base                                                                  |
| depois         | SW 100 topo (Mana Leech) → SW 150 topo (Life Leech) | Completa **650 gastos no SW → TB Stage 3** (650 + 125 + 225)                                                                 |

Pontos de referência:

- **TB Stage 3** = SW inteiro **menos** a 200 (Aug. Strong Ice Wave) e a 150 topo, mais
  gema RM TB grade IV. São 650 pontos gastos no SW.
- **NE 50 (SIW I)** custa só 50 pontos e rende ~10–15 D&H eq. em hunt de Strong Ice Wave.
  Encaixe cedo, logo depois do núcleo.
- **Forked II** (+1 alvo) e **SIW II** (área maior) ficam nas bordas de 200 (NE 200 e
  SW 200). São caros: só valem quando o caminho até lá já foi pago por outros motivos.
- Por volta de 1100+ pts: as Greaters #7 e #8 (NE 150 topo / SE 150 topo / NW 150 base).

## 3. Build B — Party / Healer (Blessing of the Grove)

Foco: curas críticas, +10–20% de cura em quem está baixo e Healing Link.

| Pts | Adiciona                                  | Resultado                                                                                   |
| --- | ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| 50  | NE 50                                     | Aug. Strong Ice Wave I                                                                      |
| 125 | NE 75 base (Mastery)                      | **BotG Stage 1**                                                                            |
| 175 | NW 50                                     | Vessel #1                                                                                   |
| 250 | NE 75 topo                                | Vessel #2                                                                                   |
| 300 | SE 50                                     | Vessel #3 = **Greater → RM BotG** → NE progresso = 200 + 125 + 225 = **550 → BotG Stage 2** |
| 350 | SW 50                                     | Forked I (mesmo em party ajuda)                                                             |
| 425 | NW 75 base                                | ML +1                                                                                       |
| 525 | NE 100 topo                               | ML +1                                                                                       |
| ... | NW 100 → NW 150 → **NW 200 Healing Link** | Healing Link custa 575 no NW (50+75+100+150+200)                                            |
| ... | NE 150 topo                               | Vessel (Greater conforme a ordem)                                                           |

Healing Link é o perk mais forte de party: cada Heal Friend / Nature's Embrace em outra
pessoa também cura você em 25%. Em duo com EK, isso resolve seu self-heal.

## 4. Build C — Híbrida (referência TibiaPal, dez/2026)

O TibiaPal publica estas builds (ele assume mods grade IV):

| Pts | Gemas         | Revelations                                              |
| --- | ------------- | -------------------------------------------------------- |
| 50  | 0             | T1 Forks                                                 |
| 100 | 1             | T1 Forks                                                 |
| 150 | 2             | T1 Forks                                                 |
| 225 | 2             | T1 Twin Bursts · T1 Forks                                |
| 300 | 3 (1 Greater) | T2 Twin Bursts · T1 Forks                                |
| 375 | 3 (1 Greater) | T2 Twin Bursts · T1 Forks                                |
| 525 | 4 (1 Greater) | **T2 Blessing of the Grove** · T1 Twin Bursts · T1 Forks |
| 725 | 4 (1 Greater) | T2 Blessing of the Grove · T1 Twin Bursts · **T2 Forks** |

Leitura: o otimizador deles prioriza D&H, skill e HP. A partir de ~525 ele troca a Greater
de RM Twin Bursts por **RM BotG**, porque com uma Greater só dá pra empurrar um domínio.
Isso faz sentido **em party**. **Em solo**, a Build A (manter TB) tende a render mais
dano, porque cada stage de TB vale ~15–25 D&H contra +5 do BotG.

## 5. Ajustes por situação

| Situação                      | Mudança                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| Boss / Bosstiary              | Garanta **Avatar Stage 1** (75 pts) e a supreme **Avatar −15 min**. Use o Avatar no burst |
| Hunt com dano elemental forte | Troque as Lesser/Regular por **resist do elemento** (+2–3%; teto de 30% nas gemas)        |
| Mana não fecha                | Supreme **Mana Leech** (+0,8→1,2%) e as fatias de Mana Leech (SW 100 topo, NW 150 topo)   |
| Hunt com muita runa           | **Runic Mastery** (SE 200): +20% de ML em 25% das runas que o druid cria                  |
| Duo com EK                    | Build B, ou A + Healing Link quando houver pontos                                         |
| Level baixo (< 300)           | D&H e ML valem proporcionalmente mais. Pegue os 4 centros + Masteries cedo                |

## 6. Checklist ao montar

1. Conte seus pontos: `level − 50 + scrolls + task board + monk quest + mods grade IV`.
2. Defina o objetivo: **solo (TB)**, **party (BotG)** ou **boss (Avatar)**.
3. Feche o núcleo: SW 50, NW 50, SE 50, Mastery do domínio principal.
4. Garanta o **3º vessel** (1ª Greater) o quanto antes e escolha a supreme pela §3 de
   [03-valor-relativo.md](03-valor-relativo.md).
5. Pegue os ML +1 baratos (fatias de 75).
6. Só depois afunde no domínio principal para Stage 2/3.
7. Teste no [simulador](/rubinot/simulador) antes de mexer no jogo.

## 7. Caso real: a roda do Guiizao (lvl 1272, 12/12/2026)

Reconstruída a partir da print; bate com o jogo em pontos, HP, cap, mitigation, vessels,
convictions e stages.

| Domínio | Fatias cheias                                                                           | Stage                         |
| ------- | --------------------------------------------------------------------------------------- | ----------------------------- |
| NW      | centro (vessel), 75 topo (RM), 100 meio (Mass Healing), 150 base (vessel)               | **2**                         |
| NE      | 75 topo (vessel), 100 topo (ML), 150 topo (vessel) + parciais (25 no RM, 7 no 150 base) | **2** (com gema RM BotG +150) |
| SE      | centro (vessel), 75 base (RM), 100 meio (Mass Healing), 150 topo (vessel)               | **2**                         |
| SW      | centro (Forked I), 75 base (vessel)                                                     | travado                       |

Leitura:

- **+34 D&H**, mas **Twin Bursts travado**: o SW tem 125 gastos, só que nenhum é a
  Mastery (SW 75 topo). **75 pontos na SW 75 topo** já dariam TB Stage 1 (+4 D&H e os bursts).
- **Mass Healing II** ocupa 200 pontos. Ótimo pra party, mas não rende nada em solo.
- **NE 75 base (RM BotG) com só 25/75**: completar custa mais 50 pontos. Com ela cheia, o
  NE fica com 407 gastos + 125 = **532 → Stage 2 sem precisar da gema RM BotG**. Isso libera
  uma Greater para uma supreme de dano.
- Faltam **~148 pontos extras** (scrolls, task board, monk quest): é a maior melhoria
  disponível.
- Supremes **Dodge** e **Ultimate Healing** valem pouco. Prefira SIW ou Forked base
  damage, ou RM Twin Bursts num preset de solo.

## 8. Builds prontas para 1234 pontos (lvl 1272, dez/2026)

Estão também no simulador, em **Builds recomendadas**: é só clicar em carregar. Todas
foram conferidas no motor do simulador (caminho válido, pontos e stages). As supremes
indicadas estão em grade I, o pior caso; com grade melhor sobra folga.

| Build                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Pra quê                                                          | Revelations             | D&H | Vessels |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------- | --- | ------- |
| [Solo XP: Twin Bursts Stage 3](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiU1dfQyI6NTAsIlNXXzc1VCI6NzUsIlNXXzc1QiI6NzUsIlNXXzEwMFQiOjEwMCwiU1dfMTAwTSI6MTAwLCJTV18xMDBCIjoxMDAsIlNXXzE1MEIiOjE1MCwiU1dfMjAwIjoyMDAsIlNXXzE1MFQiOjksIk5FX0MiOjUwLCJORV83NVQiOjc1LCJOV19DIjo1MCwiTldfNzVCIjo3NSwiU0VfQyI6NTAsIlNFXzc1VCI6NzV9LCJnZW1hcyI6W3siYjEiOiJocCJ9LHsiYjEiOiJocCIsImIyIjoibWFuYSJ9LHsiYjEiOiJocCIsImIyIjoibWFuYSIsInMiOiJybV9TVyJ9LHsiYjEiOiJocCJ9LHsiYjEiOiJocCIsImIyIjoibWFuYSIsInMiOiJzaXdfYmFzZSJ9LG51bGwsbnVsbCxudWxsXX0)                                                     | Caçar sozinho e bater mais.                                      | TB 3                    | +25 | 5       |
| [Sobrevivência: Gift of Life Stage 3](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiTldfQyI6NTAsIk5XXzc1VCI6NzUsIk5XXzc1QiI6NzUsIk5XXzEwMFQiOjEwMCwiTldfMTAwTSI6MTAwLCJOV18xMDBCIjoxMDAsIk5XXzE1MFQiOjE1MCwiTldfMTUwQiI6MTUwLCJTRV9DIjo1MCwiU0VfNzVUIjo3NSwiU0VfNzVCIjo3NSwiTkVfQyI6NTAsIk5FXzc1VCI6NzUsIk5FXzc1QiI6NzUsIk5FXzEwME0iOjM0fSwiZ2VtYXMiOlt7ImIxIjoiaHAifSx7ImIxIjoiaHAiLCJiMiI6Im1pdGlnIn0seyJiMSI6ImhwIiwiYjIiOiJtaXRpZyIsInMiOiJybV9OVyJ9LHsiYjEiOiJocCJ9LG51bGwsbnVsbCxudWxsLG51bGxdfQ)                                                                                   | Correr no meio dos bichos (ou com inimigo por perto) sem morrer. | GoL 3, BotG 1, Avatar 1 | +32 | 4       |
| [Healer de party: BotG Stage 3](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiTkVfQyI6NTAsIk5FXzc1VCI6NzUsIk5FXzc1QiI6NzUsIk5FXzEwMFQiOjEwMCwiTkVfMTAwTSI6MTAwLCJORV8xNTBUIjoxNTAsIk5FXzE1MEIiOjE1MCwiTkVfMjAwIjoyNSwiTldfQyI6NTAsIk5XXzc1VCI6NzUsIk5XXzEwME0iOjEwMCwiTldfMTUwQiI6MTUwLCJTRV9DIjo1MCwiU0VfNzVUIjo3NSwiU0VfNzVCIjo5fSwiZ2VtYXMiOlt7ImIxIjoiaHAifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEiLCJzIjoicm1fTkUifSx7ImIxIjoiaHAifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEiLCJzIjoiaGZfaGVhbCJ9LG51bGwsbnVsbCxudWxsXX0)                                                | Curar mais no sio (Heal Friend) e no Mass Healing em party.      | GoL 2, BotG 3           | +34 | 5       |
| [Duo com EK: Healing Link](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiTkVfQyI6NTAsIk5FXzc1VCI6NzUsIk5FXzc1QiI6NzUsIk5FXzEwMFQiOjEwMCwiTkVfMTAwTSI6MTAwLCJOV19DIjo1MCwiTldfNzVUIjo3NSwiTldfMTAwTSI6MTAwLCJOV18xNTBCIjoxNTAsIk5XXzIwMCI6MjAwLCJTRV9DIjo1MCwiU0VfNzVUIjo3NSwiU1dfQyI6NTAsIlNXXzc1VCI6NzUsIlNXXzc1QiI6OX0sImdlbWFzIjpbeyJiMSI6ImhwIn0seyJiMSI6ImhwIiwiYjIiOiJtYW5hIn0seyJiMSI6ImhwIiwiYjIiOiJtYW5hIiwicyI6ImhmX2hlYWwifSx7ImIxIjoiaHAifSxudWxsLG51bGwsbnVsbCxudWxsXX0)                                                                                                     | Duo/party em que você sia o EK e precisa se curar junto.         | GoL 2, BotG 2, TB 1     | +26 | 4       |
| [Boss: Avatar of Nature Stage 3](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiU0VfQyI6NTAsIlNFXzc1VCI6NzUsIlNFXzc1QiI6NzUsIlNFXzEwMFQiOjEwMCwiU0VfMTAwTSI6MTAwLCJTRV8xNTBUIjoxNTAsIlNFXzE1MEIiOjE1MCwiU0VfMTAwQiI6MjUsIlNXX0MiOjUwLCJTV183NUIiOjc1LCJTV183NVQiOjc1LCJTV18xMDBCIjo1OSwiTkVfQyI6NTAsIk5FXzc1VCI6NzUsIk5XX0MiOjUwLCJOV183NUIiOjc1fSwiZ2VtYXMiOlt7ImIxIjoiaHAifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEiLCJzIjoicm1fU0UifSx7ImIxIjoiaHAifSx7ImIxIjoiaHAiLCJiMiI6Im1hbmEiLCJzIjoiYXZhdGFyX2NkIn0sbnVsbCxudWxsLG51bGxdfQ)                                | Bosses e Bosstiary, onde importa o burst curto.                  | Avatar 3, TB 1          | +29 | 5       |
| [Equilíbrio: 3× Stage 2 (sua roda com gemas melhores)](/rubinot/simulador#r=eyJ2IjoxLCJsZXZlbCI6MTI3MiwiZXh0cmFzIjoxMSwiZ3JhZGVJViI6MSwiZ3JhZGVzIjp7ImI6aHAiOjN9LCJwb250b3MiOnsiTldfQyI6NTAsIk5XXzc1VCI6NzUsIk5XXzEwME0iOjEwMCwiTldfMTUwQiI6MTUwLCJTRV9DIjo1MCwiU0VfNzVCIjo3NSwiU0VfMTAwTSI6MTAwLCJTRV8xNTBUIjoxNTAsIk5FXzc1VCI6NzUsIk5FXzEwMFQiOjEwMCwiTkVfMTUwVCI6MTUwLCJORV83NUIiOjI1LCJORV8xNTBCIjo3LCJTV19DIjo1MCwiU1dfNzVCIjo3NX0sImdlbWFzIjpbeyJiMSI6ImhwIn0seyJiMSI6ImhwIiwiYjIiOiJmb3J0ZV9kZWF0aF9ob2x5In0seyJiMSI6ImhwIiwicyI6InJtX05FIn0seyJiMSI6ImhwIn0seyJiMSI6ImhwIiwicyI6InNpd19iYXNlIn0seyJiMSI6ImhwIn0seyJiMSI6ImhwIiwicyI6ImZ0X2Jhc2UifSxudWxsXX0) | Uso geral, misturando cura e dano: a sua roda atual.             | GoL 2, BotG 2, Avatar 2 | +34 | 7       |

Como escolher:

- **Hunt solo puxando box:** Solo XP. O +60% dos bursts em bicho cheio de vida é o maior
  ganho de dano disponível.
- **Hunt perigosa, PK por perto, correndo no meio dos bichos:** Sobrevivência. O Gift of
  Life Stage 3 anula uma morte a cada 10h e devolve 30% de vida e mana.
- **Party grande curando:** Healer de party (BotG Stage 3 + Heal Friend +cura).
- **Duo com EK:** Healing Link. Cada sio no EK também te cura em 25%.
- **Boss:** Avatar Stage 3 no burst, com a supreme de cooldown.
- **Uso geral:** Equilíbrio. É a sua roda atual, trocando as supremes Dodge e Ultimate
  Healing por dano.
