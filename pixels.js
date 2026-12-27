// Tempo de cada pixel dentro de cada video. Os tempos sao os capitulos que o canal publicou ou, quando
// a aula nao tem capitulos, o momento em que o autor comeca a explicar aquele pixel.
// Uma linha por pixel:   tempo tipo Lugar: nome
//   tipo: s = smoke, f = flash, m = molotov, h = HE, g = varias granadas, - = pula este trecho
//   uma linha com @mapa diz de qual mapa sao as linhas seguintes
// dur = duracao do video em segundos. data = dia em que foi publicado.

var PIXELS = {
// ---------- Mirage ----------
'1Y72G3BeHOs':{data:'2026-03-06',dur:395,t:`@mirage
0:00 - Abertura
0:26 s Meio: L, do degrau
0:53 s Meio: Janela, do degrau
1:01 s Meio: Passagem, do degrau
1:13 s Meio: Ligação, do degrau
1:23 - Outras opções
1:43 s Meio: Janela, da lixeira
2:01 s Meio: Smoke agachada, da lixeira
2:08 - Resultado
2:18 s Bomb A: Palácio
3:06 s Bomb A: CT, da parede
3:27 s Bomb A: Jungle, da parede
3:46 s Bomb A: Cabecinha, da porta
4:07 s Bomb A: Ligação, da porta
4:20 s Bomb A: CT, da porta
4:36 - Resultado
4:44 s Bomb A: Passagem, da parede da antena
5:02 s Bomb A: Cabecinha, da parede da antena
5:17 - Resultado
5:28 s Bomb B: Janela do mercado
5:44 s Bomb B: Porta do mercado
5:59 s Bomb B: L
6:06 - Final`},
'5z0_E1cLPQk':{data:'2025-09-13',dur:585,t:`@mirage
0:00 - Abertura
0:45 s Meio: Janela, respawn 1
1:21 s Meio: Janela, respawn 2
1:48 s Meio: Topo do meio, respawn 2
2:11 s Meio: Janela, respawn 3
2:40 s Meio: Janela, respawn 4
3:06 s Meio: Janela, respawn 5
3:25 s Meio: Janela padrão
3:43 s Meio: Topo do meio
3:55 s Meio: Ligação, da base TR
4:25 s Meio: Janela, da carroça
5:06 s Meio: L, da carroça
5:17 s Meio: Topo da liga
7:13 s Bomb A: Cabecinha
7:23 s Bomb A: Passagem da jungle
7:30 s Bomb A: Base CT
7:38 - Como combinar as smokes
8:00 s Bomb B: Janela do mercado
8:36 s Bomb B: Porta do mercado
8:55 s Bomb B: L
9:10 - Final`},
'vZeenwiiEw4':{data:'2025-06-25',dur:1126,t:`@mirage
0:00 - Abertura
0:36 s Meio: Janela, topo do meio e ligação
0:52 s Meio: Janela
1:08 s Meio: Topo da liga
1:28 s Bomb A: Execução de um time profissional
2:09 s Bomb A: Jungle
2:21 s Bomb A: Palácio
2:58 s Bomb B: Mercado e L
3:22 m Bomb B: Van, forest e segurar o rush
3:40 s Meio: Janela, de todos os respawns
4:22 - Como usar as smokes
7:03 m Bomb B: Janela, queima a sombra e o plant
7:52 m Bomb B: Em cima e embaixo do bomb
8:36 s Bomb B: Mercado, para dentro
10:12 - Como usar a smoke do mercado
11:02 f Bomb B: Flash para sair do tapete
11:48 f Meio: Flash para abrir o L
12:13 - Como usar a flash
12:28 s Meio: Topo da liga, sem andar
12:37 m Meio: Ligação
12:59 m Meio: Janela
13:25 m Meio: Três Marias
14:02 s Bomb A: Palácio, sem barriga
14:40 m Bomb A: Palácio, saindo da quina
15:41 m Bomb A: Palácio, sem aparecer
16:35 m Bomb A: Base CT
16:49 m Bomb A: Ninja
17:04 m Bomb A: Sanduíche
17:20 f Bomb A: Flash do tetris
17:52 f Bomb A: Flash da areia
18:14 - Final`},
'7AkYnIrpLAI':{data:'2026-06-28',dur:412,t:`@mirage
0:00 - Abertura
0:10 s Meio: Liga
0:29 s Bomb A: CT
0:47 s Bomb A: Jungle e escada
1:17 s Bomb A: Jungle, segunda opção
1:41 s Bomb B: Janela e porta do mercado, e L
2:04 s Vários lugares: Meio, L, jungle e CT
2:28 s Meio: Smoke do meio
2:47 s Meio: L, da base TR
3:09 s Meio: Topo do meio
3:36 f Bomb A: Rampa
3:55 f Bomb A: Retake
4:15 f Bomb A: Flash para o bomb
4:47 f Bomb B: Apartamento
5:04 f Bomb B: Saída do apartamento
5:20 f Bomb B: God flash
5:40 m Bomb A: Default
5:53 m Bomb A: Rampa
6:08 m Bomb A: Sanduíche
6:20 m Bomb A: Tetris
6:33 m Bomb A: Embaixo do palácio`},
'MJ-dtTYTUS8':{data:'2025-05-20',dur:518,t:`@mirage
0:00 - Abertura
0:47 s Meio: Janela
1:16 s Meio: Topo do meio
1:44 s Meio: Liga
1:46 s Meio: Topo do meio e liga
2:03 s Meio: Parte de baixo da liga
2:10 s Meio: Liga, do topo do meio
2:35 s Meio: Topo da liga, da passagem
2:49 - Smokes de execução no A
2:58 s Bomb A: Escada
3:08 s Bomb A: Jungle
3:18 s Bomb A: Lado direito, de uma posição só
3:30 s Bomb A: Escada e jungle do mesmo lugar
3:40 s Bomb A: Smokes que cobrem o bomb
4:00 s Bomb A: Smokes da base TR
4:11 s Bomb A: Jungle funda e topo da liga
4:23 s Bomb A: CT
4:40 s Bomb A: Jungle, da rampa
5:06 sm Bomb A: Smoke na jungle e molotov na escada
5:18 s Bomb A: Jungle funda, da rampa
5:25 s Meio: Topo da liga, do apEX
5:33 s Bomb A: Jungle, do tetris
5:39 s Bomb A: Rampa, para entrar no A
5:49 s Bomb B: Cozinha
6:00 s Bomb B: Janela do mercado
6:08 s Bomb B: Janela do mercado, segunda opção
6:22 s Bomb B: L, do apartamento
6:34 s Lado CT: Passagem, defensiva
6:55 s Lado CT: Parte de baixo da liga, para defender o meio
7:22 s Lado CT: Rampa
7:30 s Lado CT: Rampa, segunda opção
7:35 s Lado CT: Palácio, de fora do mercado
7:39 s Lado CT: Palácio, do ticket
7:46 s Lado CT: Defesa do bomb A
7:59 s Lado CT: Apartamento do B
8:05 s Lado CT: Defesa do bomb B`},
'hcCWxV-tCPg':{data:'2025-02-02',dur:96,t:`@mirage
0:00 s Bomb A: CT, jungle e escada do mesmo lugar`},
'nqDWS1wOmaQ':{data:'2023-10-03',dur:20,t:`@mirage
0:00 s Bomb A: Jungle, do meio`},
'owe73Ghl6LA':{data:'2023-10-03',dur:88,t:`@mirage
0:00 f Vários lugares: Pop flash`},

// ---------- Inferno ----------
'M2kHdNlCghk':{data:'2023-09-29',dur:293,t:`0:00 - Abertura
@mirage
0:41 s Meio: Ligação
1:00 s Bomb B: Janela do mercado
@inferno
1:18 s Bomb A: Areia 2, do meio
1:33 s Bomb B: CT
1:46 - Overpass
@nuke
2:17 s Área externa: Passagem para o secret, primeira smoke
2:33 s Área externa: Passagem para o secret, segunda smoke
2:41 - Resultado
@anubis
2:48 s Meio: Ligação, lado do canal
3:04 s Bomb B: CT
3:19 - Vertigo
@ancient
3:52 s Bomb B: Sol
4:08 s Bomb B: Corredor do CT
4:18 - Final`},
'3kxIkabsA1E':{data:'2025-01-27',dur:22,t:`@inferno
0:00 m Bomb B: Tripla`},
'fWDE1KH9odg':{data:'2024-11-29',dur:1226,t:`@inferno
0:00 - Abertura
0:28 - Controle da banana
0:31 m Banana: Carro
0:38 m Banana: Saco de areia
0:48 m Banana: Carro, segunda opção
0:59 m Banana: Molotov na banana
1:07 m Banana: Topo da banana
1:13 m Banana: Retake da banana
1:21 s Banana: Smoke da base TR
1:41 s Banana: Smoke do lado TR
1:48 f Banana: Flash do lado TR
1:56 f Banana: Flash na banana
2:10 f Banana: Flash pela janela
2:25 f Banana: Meia parede
2:33 f Banana: Meia parede, segunda opção
2:40 f Banana: Topo da banana
2:53 f Banana: Retake da banana
3:01 - Execução no B
3:05 s Bomb B: CT
3:11 s Bomb B: CT, cobrindo o boost
3:18 s Bomb B: CT, terceira opção
3:30 s Bomb B: Caixão
3:38 s Bomb B: Caixão, segunda opção
3:46 s Bomb B: Caixão, terceira opção
4:06 s Bomb B: Caixão, quarta opção
4:12 s Bomb B: Caixão, quinta opção
4:20 m Bomb B: Tripla
4:32 m Bomb B: Newbox
4:40 m Bomb B: Laranjas
4:48 m Bomb B: Laranjas, segunda opção
4:56 m Bomb B: Laranjas, terceira opção
5:05 m Bomb B: Escuro
5:16 m Bomb B: Emo
5:31 g Bomb B: Granadas no caixão
6:01 g Bomb B: Granadas para o bomb
6:13 g Bomb B: Mais granadas para o bomb
6:52 f Bomb B: Flash para o bomb
6:59 f Bomb B: Flash para o bomb, segunda opção
7:12 f Bomb B: God flash
7:22 g Bomb B: Granada no CT
7:30 g Bomb A: Granadas do apartamento
8:07 g Meio: Granadas do meio
10:13 g Bomb A: Granadas do bomb A
15:12 g Lado CT: Granadas do lado CT`},
'iMaHs6zY1GU':{data:'2025-05-17',dur:29,t:`@inferno
0:00 sm Bomb B: Execução completa`},
'dUbg55CHeYM':{data:'2023-11-17',dur:806,t:`@inferno
0:00 - Abertura
0:19 s Bomb A: CT, da base TR
0:39 s Bomb A: Biblioteca, da base TR
0:52 s Bomb A: Arco, da base TR
1:03 s Bomb B: Caixão, da base TR
1:24 s Bomb B: CT, da banana
1:39 sm Bomb B: Molotov no saco de areia e smoke no CT
2:05 s Bomb B: CT com boost, dos barris
2:21 s Bomb B: CT sem boost, dos barris
2:32 s Bomb B: Caixão, da meia parede
2:59 m Bomb B: Newbox, do carro
3:08 s Bomb B: Caixão, do carro
3:41 s Bomb B: CT sem boost, do carro
4:00 s Lado CT: Topo da banana, do caminhão
4:12 s Lado CT: Banana de baixo, do banco do arco
4:31 f Lado CT: Pop flash na banana
4:47 s Lado CT: Banana de baixo, da piscina
5:20 s Lado CT: Meia parede da banana, do CT
5:37 s Lado CT: Banana de baixo, da piscina, pulando
5:58 s Lado CT: Meia parede da banana, pulando
6:21 s Lado CT: Rampa TR, do vaso de flor
6:42 s Lado CT: Rampa TR, da cadeira
7:06 s Lado CT: Topo do meio
7:30 s Meio: Direita perto, do meio alternativo
8:20 s Meio: Esquerda, do meio alternativo
8:56 s Meio: Esquerda perto, do meio alternativo
9:11 s Meio: Direita perto, do meio
9:46 s Bomb A: Moto, do meio
10:09 sf Bomb A: Biblioteca e moto, com flash
10:46 s Bomb A: Arco, do meio alternativo
10:58 s Bomb A: Pit, do meio alternativo
11:16 s Bomb A: Moto, do meio alternativo
11:32 s Meio: Lurk na esquerda, do meio alternativo
11:55 s Bomb A: Dentro do arco, do meio alternativo
12:15 s Bomb A: Dentro da biblioteca, do meio de baixo
12:30 s Bomb A: Moto, do meio de baixo
12:43 s Bomb A: Pit, do meio alternativo (Zappari)
13:08 s Meio: Direita perto, do meio de baixo`},

// ---------- Dust 2 ----------
'wY5vwkT5ALQ':{data:'2026-05-19',dur:521,t:`@dust2
0:00 - Abertura
0:44 s Bomb B: Porta, das caixas
1:03 s Bomb B: Caixa gorda, do pilar
1:14 - Resultado
1:20 s Bomb B: Buraco, janela e porta, da paredinha
1:43 - Resultado
1:58 s Bomb B: Porta, do escuro
2:33 s Bomb B: Buraco, do escuro
3:05 s Meio: Porta do meio
3:33 s Meio: Porta do meio, segunda opção
4:01 s Meio: CT, da caixa gorda
4:25 s Meio: CT, da varanda
4:48 s Bomb A: Tenda
5:12 s Bomb A: Lado CT, três smokes
5:45 - Resultado
6:08 m Bomb A: Molotov sem pular
6:23 m Bomb A: Molotov na parede da planta
6:36 m Bomb A: Fundo do altar
6:50 m Fundo: Carro
7:06 m Fundo: Caixa gorda
7:40 s Fundo: CT
8:03 s Fundo: Porta do fundo
8:34 - Final`},
'HY85NcZMrAg':{data:'2026-02-28',dur:410,t:`@dust2
0:00 - Abertura
0:43 s Meio: Porta do meio
0:52 s Meio: Porta do meio, segunda opção
0:58 s Meio: Topo da porta
1:07 s Meio: Topo da porta, segunda opção
1:14 s Meio: Xbox
1:22 s Meio: Xbox, segunda opção
1:30 s Meio: Meio para o B
1:37 s Meio: Meio para o B, segunda opção
1:44 s Meio: Meio para o B, da varanda
1:51 s Meio: Meio para o B, da porta
1:59 s Meio: Meio para o B, de fora do túnel
2:07 s Meio: Meio para o B, de fora do túnel, segunda opção
2:16 s Meio: Esquerda do CT
2:24 s Meio: Esquerda do CT, rápida
2:38 s Bomb B: Porta
2:52 s Bomb B: Porta, segunda opção
3:07 s Bomb B: Janela e porta
3:18 s Bomb B: Porta, rápida
3:26 s Bomb B: Porta no pós-plant
3:38 s Bomb B: Lurk
3:47 s Fundo: Canto do fundo
3:56 s Fundo: Canto do fundo, segunda opção
4:06 s Fundo: Canto do fundo, no meio do round
4:19 s Bomb A: Cross
4:25 s Bomb A: Cross, segunda opção
4:33 s Bomb A: Cross, da casinha
4:40 s Bomb A: Parede de smokes sozinho
5:07 s Bomb A: Avangar
5:17 s Bomb A: Avangar, rápida
5:33 s Bomb A: CT
5:44 s Fundo: Porta do fundo
5:50 s Fundo: Porta do fundo, segunda opção
5:59 s Lado CT: Fundo, defensiva
6:17 s Lado CT: Túnel do B, da janela
6:25 s Lado CT: Túnel do B no retake
6:32 s Lado CT: Retake do A
6:42 s Lado CT: Porta do meio, do bomb A`},
'H3p67oMSPCE':{data:'2026-07-25',dur:168,t:`@dust2
0:00 - Abertura
0:02 s Bomb B: Porta
0:22 s Bomb B: Janela
0:41 s Bomb B: Entrada do túnel
0:59 s Meio: Porta do meio
1:17 s Meio: Xbox
1:34 s Bomb A: Base CT
1:50 s Fundo: Canto do fundo
2:09 s Bomb A: Cross
2:32 s Bomb A: Varanda`},
'UDRxqvKZZiY':{data:'2026-09-13',dur:122,t:`@dust2
0:00 - Abertura
0:12 f Fundo: Flash no fundo
0:27 f Fundo: Flash de apoio para entrar
1:03 s Bomb A: Combo de smokes
1:14 m Bomb A: Molotov no pós-plant
1:44 s Bomb B: Porta e janela`},
'TQawADeklpI':{data:'2025-06-29',dur:199,t:`@dust2
0:00 s Bomb B: Aula inteira, smokes para entrar no B`},

// ---------- Nuke ----------
'6_WAimVYF0I':{data:'2025-01-08',dur:1148,t:`@nuke
0:00 - Abertura
0:40 g Área externa: Granadas para o pátio
1:41 s Área externa: Parede de smokes da FaZe
2:00 s Área externa: Parede de smokes sozinho
2:13 s Área externa: Parede de smokes fácil
2:31 s Área externa: Parede de smokes, outra opção
2:50 s Área externa: Parede de smokes do secret
3:01 s Área externa: Parede de smokes padrão
3:12 s Área externa: Smokes de fora
3:18 s Área externa: Topo do main
3:32 s Área externa: Main
3:42 s Área externa: Mini
3:51 s Área externa: Locker
3:59 s Área externa: Janela
4:10 g Área externa: Mais granadas de fora
6:19 - Bomb de cima
6:24 s Bomb A: Lurk na porta
6:54 m Bomb A: Topo do hut, rápida
7:08 m Bomb A: Topo do hut
7:23 m Bomb A: Topo do hut, passo a passo
7:47 g Bomb A: Granadas de execução
10:55 g Vários lugares: Outras granadas
11:38 g Rampa: Granadas da rampa
12:31 g Bomb B: Granadas do bomb de baixo
13:01 g Lado CT: Granadas do lado CT`},
'wqD0QGfFYoc':{data:'2023-09-02',dur:1907,t:`@nuke
0:00 - Abertura
0:18 g Área externa: Granadas de fora
12:33 g Bomb A: Granadas do bomb de cima
19:15 g Rampa: Granadas da rampa
20:17 g Bomb B: Granadas do bomb de baixo
23:10 g Lado CT: Granadas do lado CT`},
'wVhTqHR4RkA':{data:'2023-08-31',dur:119,t:`@nuke
0:00 s Área externa: Parede no container vermelho
0:26 s Área externa: Garagem
0:46 s Área externa: Secret
1:01 s Área externa: Execução completa por fora
1:32 s Lado CT: Fora, da base CT
1:50 s Lado CT: Jogada agressiva do gla1ve`},
'Ga8QI0s8ZPE':{data:'2023-10-01',dur:213,t:`@nuke
0:00 - Abertura
0:07 s Área externa: Parede de smokes, primeira
0:16 s Área externa: Parede de smokes, segunda
0:21 fm Área externa: Container vermelho do TR
0:35 s Área externa: Garagem
0:45 s Área externa: Main
0:51 m Área externa: Secret
0:53 m Área externa: Container azul do CT
1:06 s Bomb A: Hell
1:17 s Área externa: CT
1:42 s Bomb A: Hell, segunda opção
1:52 m Bomb A: Heaven e hell
2:06 s Área externa: Topo do main
2:37 s Área externa: Topo do main, segunda opção
2:49 f Área externa: Flash sozinho no main
2:59 - Runboost`},
'Sb9vNel_3n4':{data:'2025-05-15',dur:73,t:`@nuke
0:00 - Abertura
0:05 s Área externa: Primeira smoke, onde ficar
0:14 s Área externa: Primeira smoke, mira e jogada
0:23 s Área externa: Segunda smoke, onde mirar
0:31 s Área externa: Segunda smoke, jogada pulando
0:37 s Área externa: Como atravessar com segurança
0:57 - Final`},

// ---------- Ancient ----------
'yKfqS1Lnufc':{data:'2025-06-03',dur:612,t:`@ancient
0:00 - Abertura
0:19 s Meio: Rosquinha
0:42 s Meio: Rosquinha, segunda opção
1:01 s Meio: Janela, da base TR
1:28 s Meio: Janela, da entrada do meio
1:50 s Meio: Janela, do lado do B
2:17 s Meio: Escuro
2:40 s Bomb B: Escuro
3:03 s Bomb B: Long
3:22 s Bomb B: Long, segunda opção
3:40 s Bomb B: CT
4:03 s Bomb B: Cheetah
4:23 s Bomb B: Caixa branca
4:43 s Bomb A: CT
5:04 s Bomb A: CT, segunda opção
5:30 s Bomb A: Templo
5:58 s Bomb A: Templo, segunda opção
6:21 s Bomb A: Rosquinha, depois do plant
6:41 - Lado CT
6:46 s Lado CT: Porta do B
7:09 s Lado CT: Porta do B, segunda opção
7:31 s Lado CT: Long do B
7:58 s Lado CT: Long do B, segunda opção
8:21 s Lado CT: TR do bomb A
8:44 s Lado CT: Meio
9:08 s Lado CT: Ninja do bomb A
9:31 s Lado CT: Porta do A
9:50 - Final`},
'NXTgB2AXWKw':{data:'2025-11-03',dur:675,t:`@ancient
0:00 - Abertura
0:31 s Meio: Sala vermelha
0:41 s Meio: Rosquinha
1:02 s Meio: Heaven
1:27 s Meio: As três smokes juntas
1:37 s Bomb B: Caverna
2:12 s Bomb B: Lurk
2:37 s Bomb B: Long, da base
2:54 s Meio: Refazer a smoke da sala vermelha
3:08 h Meio: HE no meio
3:25 f Meio: Flash no meio
3:36 m Meio: Rosquinha
3:51 g Bomb B: Granadas do bomb B
7:08 m Bomb B: Rampa
7:20 f Bomb B: Rampa
7:38 m Bomb B: Retake
7:51 s Bomb B: Rampa no retake
8:06 h Meio: Boost
8:22 s Bomb B: Porta
8:40 s Bomb A: CT, rápida
8:57 s Bomb A: Smokes do bomb A
9:30 s Bomb A: Rosquinha funda
9:52 s Bomb A: Mais smokes do bomb A
10:20 f Bomb A: Flashes do bomb A
10:42 m Bomb A: Molotov no bomb
10:50 s Bomb A: Smoke defensiva
11:06 - Final`},
'XxxZMQFLPak':{data:'2025-01-15',dur:138,t:`@ancient
0:00 - Abertura
0:07 - Respawns
0:27 s Lado CT: Cotovelo, respawn 1
0:49 s Lado CT: Cotovelo, respawn 2
1:03 s Lado CT: Cotovelo, respawn 3
1:20 s Lado CT: Cotovelo, respawn 4
1:30 s Lado CT: Cotovelo, respawn 5
1:38 g Meio: Granadas do meio
2:06 s Lado CT: Dica para a smoke do cotovelo`},
'VPbEbpAg4iU':{data:'2025-01-04',dur:136,t:`@ancient
0:00 - Abertura
0:07 - Respawns
0:34 s Meio: Janela, respawn 3
0:42 s Meio: Janela, respawn 5
0:49 s Meio: Janela, respawn 2
0:59 s Meio: Janela, respawn 2, do ropz
1:06 s Meio: Janela, respawn 4
1:17 s Meio: Janela, respawn 1
1:31 s Meio: Janela
1:41 s Meio: Janela, do cotovelo
1:58 s Meio: Janela dos profissionais
2:07 s Meio: Sala vermelha`},
'OUGp66K9IiY':{data:'2024-08-09',dur:752,t:`@ancient
0:00 - Abertura
0:32 s Meio: Casa, primeira opção
0:57 s Meio: Casa, segunda opção
1:09 s Meio: Casa, terceira opção
1:41 s Bomb B: Caverna, primeira opção
2:05 s Bomb B: Caverna, segunda opção
2:27 s Bomb B: Caverna, terceira opção
2:40 - Quando usar
3:09 s Bomb B: Porta da caverna
3:22 s Bomb B: Long fundo
3:33 s Bomb B: Long perto
4:12 s Bomb B: Long perto, segunda opção
4:20 s Bomb B: Short
4:34 m Bomb B: Cubby
4:43 - Propaganda
5:14 s Bomb A: Base CT
5:33 s Bomb A: Rosquinha
5:56 s Bomb A: Rosquinha, segunda opção
6:46 s Bomb A: Templo
7:35 - Lado CT
7:41 s Lado CT: Cotovelo, respawn 1
8:12 s Lado CT: Cotovelo, respawn 2
8:26 s Lado CT: Cotovelo, respawn 2, segunda opção
8:44 s Lado CT: Cotovelo, respawn 3
9:08 s Lado CT: Cotovelo, respawn 4
9:48 s Lado CT: Portas do B
10:45 s Lado CT: Portas do B, segunda opção
11:09 s Lado CT: A main
12:07 - Final`},

// ---------- Anubis ----------
'ZMzsbaTLptQ':{data:'2026-10-28',dur:376,t:`@anubis
0:00 s Meio: Smoke do meio
0:14 s Meio: Conector
0:39 s Bomb B: Smokes de execução
1:19 m Bomb B: Pilar
1:56 s Bomb A: Smokes de execução
3:36 m Meio: Janela
4:24 s Lado CT: Escada TR
4:46 s Lado CT: A main
5:20 s Lado CT: Meio`},
'LRNkovDPEgw':{data:'2024-07-14',dur:826,t:`@anubis
0:00 - Abertura
0:12 s Meio: Janela
0:21 s Meio: Janela, passo a passo
0:27 s Meio: Casa
0:35 g Meio: Granadas para dominar o meio
0:49 s Meio: Janela, terceira opção
0:59 s Meio: Janela, da rua
1:10 s Meio: Templo do meio
1:19 s Meio: Templo do meio, segunda opção
1:30 s Meio: Templo do meio, terceira opção
1:41 g Meio: Outras granadas
2:00 s Meio: Templo do meio, dos tapetes
2:12 g Bomb A: Split, da parte de cima
2:37 s Meio: Conector
2:48 s Meio: Caverna
2:57 s Bomb B: Ebox
3:09 s Meio: Conector fundo
3:37 s Meio: Caverna funda
3:49 s Meio: Caverna, passo a passo
4:02 s Bomb B: Lurk no B main
4:40 s Bomb B: Lurk no B main, segunda opção
4:50 s Bomb B: Smokes do bomb B
5:14 s Bomb B: Esquerda
5:21 s Bomb B: Esquerda, rápida
5:45 s Bomb B: Direita
5:59 s Bomb B: Direita, segunda opção
6:09 s Bomb B: Direita, terceira opção
6:17 s Bomb B: Parede de smokes
6:37 s Bomb B: Direita, do canal
6:44 s Bomb B: Templo
6:51 s Bomb B: Templo, segunda opção
6:58 s Bomb B: Templo, passo a passo
7:05 s Bomb B: Templo, quarta opção
7:18 s Bomb B: Templo, do canal
7:36 s Bomb B: CT
7:52 s Bomb B: CT, segunda opção
8:02 s Bomb B: CT, passo a passo
8:14 s Bomb B: CT, do canal
8:25 s Bomb A: A main
8:36 s Bomb A: A main, passo a passo
8:54 g Bomb A: Granadas no A main
9:14 s Bomb A: Lurk
9:50 - Smokes do bomb A
9:54 s Bomb A: Heaven
10:12 s Bomb A: Heaven, segunda opção
10:23 s Bomb A: Heaven, terceira opção
10:43 s Bomb A: Câmera
10:54 s Bomb A: Câmera, segunda opção
11:10 s Bomb A: Parede quebrada
11:20 s Bomb A: Split
11:32 s Lado CT: Escada e tapete
11:52 s Lado CT: Escada, instantânea
12:22 s Lado CT: Avanço no B main
12:37 s Lado CT: Ponte
13:01 s Lado CT: Retake do conector
13:18 s Lado CT: Retake da caverna
13:33 s Lado CT: A main`},
'YppqNLtB1Lw':{data:'2023-10-15',dur:120,t:`@anubis
0:00 s Meio: Smokes do meio
0:46 s Bomb A: Smokes do bomb A
1:16 s Bomb B: Smokes do bomb B`},
'hwmhUwg2IH4':{data:'2023-09-14',dur:179,t:`@anubis
0:00 - Abertura
0:41 s Bomb B: Long
0:53 s Bomb B: Palácio
1:06 s Bomb B: Escuro e ebox
1:19 f Bomb B: God flash
1:57 s Bomb B: God smoke`},
'kyOukPH8BYg':{data:'2024-07-16',dur:328,t:`@anubis
0:00 - Abertura
0:15 - Respawns
0:22 s Meio: Conector, respawn 1
0:47 s Meio: Conector, respawn 2
1:15 s Meio: Conector, respawn 3
1:37 s Meio: Conector, respawn 4
2:07 s Meio: Conector, respawn 5
2:32 s Meio: Conector, respawn 6
2:58 s Meio: Conector, respawn 7
3:26 s Meio: Conector, respawn 8
3:53 s Meio: Conector, respawn 9
4:20 s Meio: Conector, respawn 10
4:46 s Meio: Conector, respawn 11
5:10 s Meio: Conector, resumo de todos os pixels`},

// ---------- Cache ----------
'5gbIC3igve8':{data:'2026-07-04',dur:484,t:`@cache
0:00 - Granadas do meio
0:11 s Meio: Conector
0:18 g Meio: Combo do boost
0:38 s Meio: Lurk no meio
0:52 s Meio: Boost, instantânea
1:01 s Meio: Boost
1:15 g Meio: Granadas para dominar o meio
1:28 m Meio: Embaixo do boost
1:34 m Meio: Caixa branca
1:41 m Meio: Caixa branca, segunda opção
1:48 m Meio: Saco de areia
1:59 m Meio: Duto
2:11 f Meio: Flashes do meio
2:55 s Bomb A: Cross
3:12 s Bomb A: Cross rápida, para rush
3:19 s Bomb A: Smoke rápida no bomb, para rush
3:31 g Bomb A: Granadas de execução
3:58 m Bomb A: Empilhadeira
4:05 m Bomb A: NBK e quad
4:14 s Bomb B: Lurk no B main
4:48 sm Bomb B: Smoke na árvore e molotov no headshot
4:57 sm Bomb B: Smoke na árvore e molotov no headshot, segunda opção
5:12 sm Bomb B: Smoke na árvore e molotov no bomb
5:25 m Bomb B: Single
5:32 m Bomb B: Heaven
5:45 g Bomb B: Execução sozinho
6:14 s Lado CT: Garagem
6:21 g Lado CT: Contra rush no meio
6:36 h Lado CT: HE no boost
6:42 s Lado CT: A main
6:48 s Lado CT: A main funda
6:58 f Lado CT: A main
7:07 m Lado CT: Caixa do A main
7:12 g Lado CT: Controle do A main
7:21 s Lado CT: Defesa do bomb A
7:32 s Lado CT: B main
7:39 f Lado CT: B main
7:51 s Lado CT: Defesa do bomb B`},
'eI6EnqTgi0E':{data:'2026-07-19',dur:367,t:`@cache
0:00 s Meio: Conector
0:10 s Meio: Conector, da base TR
0:22 s Meio: Z, de fora do A main
0:35 s Meio: Lurk no meio
0:53 s Meio: Parede de smokes
1:10 s Meio: Boost, instantânea
1:23 s Meio: Boost
1:33 s Meio: Boost, segunda opção
1:42 s Bomb A: Parede de smokes
1:57 s Bomb A: Cross rápida
2:04 s Bomb A: Fundo do bomb, rápida
2:21 s Bomb A: Parede funda da FaZe
2:37 s Bomb A: Highway
2:47 s Bomb A: Highway, segunda opção
3:18 s Bomb B: Lurk no B main
3:31 s Bomb B: Lurk no B main, segunda opção
3:46 s Bomb B: Lurk no B main, instantânea
3:47 s Bomb B: Árvore
4:04 s Bomb B: Árvore, segunda opção
4:17 s Bomb B: Árvore, do A main
4:27 s Bomb B: Heaven
4:36 s Lado CT: Garagem
4:43 s Lado CT: Garagem, instantânea
4:55 s Lado CT: A main
5:08 s Lado CT: A main funda
5:23 s Lado CT: B main
5:46 g Bomb B: Granadas do bomb B
5:56 s Bomb A: Smokes para split`},
'-W473dgroho':{data:'2026-04-29',dur:261,t:`@cache
0:00 s Vários lugares: Aula inteira, 17 smokes de profissionais`},
'vSfLVl-tvSA':{data:'2026-07-12',dur:1012,t:`@cache
0:00 smf Vários lugares: Aula inteira, lado TR`},
'FbvrIRUOzM8':{data:'2026-09-20',dur:419,t:`@cache
0:01 g Lado CT: Controle do meio
0:46 g Lado CT: Boost
1:05 f Lado CT: Flashes do meio
1:38 s Lado CT: A main
2:21 s Lado CT: A main mais funda
2:39 s Lado CT: A main bem funda
3:14 f Lado CT: Flashes do bomb A
3:50 g Lado CT: Revelar a smoke do cross no A
4:06 m Lado CT: Quad no retake
4:17 m Lado CT: Default do A
4:27 g Lado CT: B main, smoke instantânea e granada
5:07 g Lado CT: Controle do B main
5:35 f Lado CT: Flashes do bomb B
6:21 g Lado CT: Sala do sol, granada e molotov
6:37 m Lado CT: Default do B`},
'dRpt4ia8oUM':{data:'',dur:0,t:`@cache
0:00 s Meio: Smoke do meio, a mais fácil`},

// ---------- Basico e videos de varios mapas ----------
'4Sb3amlyil0':{data:'',dur:0,t:`@basico
0:00 g Fundamentos: Como jogar granada pulando`},
'CEQdexNnpsQ':{data:'',dur:0,t:`@basico
0:00 s Fundamentos: Como treinar vendo a trajetória`},
'P5c9A-uksa4':{data:'2024-10-10',dur:551,t:`0:00 - Abertura
@mirage
0:08 f Vários lugares: Pop flashes para jogar sozinho
@inferno
1:18 f Vários lugares: Pop flashes para jogar sozinho
@dust2
3:25 f Vários lugares: Pop flashes para jogar sozinho
@nuke
4:37 f Vários lugares: Pop flashes para jogar sozinho
5:44 - Vertigo
@anubis
6:44 f Vários lugares: Pop flashes para jogar sozinho
@ancient
7:30 f Vários lugares: Pop flashes para jogar sozinho`},
'4gXJbaWW4IE':{data:'2025-02-11',dur:692,t:`@dust2
0:00 f Vários lugares: Cinco pop flashes
@ancient
1:33 f Vários lugares: Cinco pop flashes
@anubis
3:15 f Vários lugares: Cinco pop flashes
@nuke
4:57 f Vários lugares: Cinco pop flashes
@inferno
6:29 f Vários lugares: Cinco pop flashes
@mirage
8:12 f Vários lugares: Cinco pop flashes
9:48 - Train
11:19 - Final`},
'h8QOWO7lp7E':{data:'2023-11-19',dur:564,t:`0:00 - Abertura
@inferno
0:08 m Vários lugares: Molotovs fáceis
1:30 - Vertigo
2:43 - Overpass
@anubis
3:58 m Vários lugares: Molotovs fáceis
@ancient
5:53 m Vários lugares: Molotovs fáceis
@nuke
7:24 m Vários lugares: Molotovs fáceis
@mirage
8:14 m Vários lugares: Molotovs fáceis`},
'cc_QGNekPFU':{data:'2024-11-21',dur:534,t:`0:00 - Abertura
@inferno
0:54 m Vários lugares: As molotovs mais jogadas
@dust2
2:23 m Vários lugares: As molotovs mais jogadas
@mirage
3:22 m Vários lugares: As molotovs mais jogadas
@nuke
4:40 m Vários lugares: As molotovs mais jogadas
@anubis
5:55 m Vários lugares: As molotovs mais jogadas
@ancient
6:42 m Vários lugares: As molotovs mais jogadas
7:52 - Vertigo
8:28 - Final`},
'6wLOxfmIIg8':{data:'2025-04-19',dur:4669,t:`0:00 - Abertura
@basico
3:09 g Fundamentos: Dicas para iniciantes
4:08 - Começo do guia
4:30 g Fundamentos: Como montar um servidor de treino
@mirage
5:41 s Vários lugares: Smokes do lado TR
8:10 - Propaganda
14:14 f Vários lugares: Flashes do lado TR
19:38 m Vários lugares: Molotovs do lado TR
21:54 s Lado CT: Smokes do lado CT
23:22 f Lado CT: Flashes do lado CT
@ancient
24:04 s Vários lugares: Smokes do lado TR
28:17 f Vários lugares: Flashes do lado TR
32:03 m Vários lugares: Molotovs do lado TR
33:26 s Lado CT: Smokes do lado CT
37:28 m Lado CT: Molotovs do lado CT
@dust2
39:23 s Vários lugares: Smokes do lado TR
43:54 f Vários lugares: Flashes do lado TR
48:54 m Vários lugares: Molotovs do lado TR
49:38 s Lado CT: Smokes do lado CT
@inferno
51:24 s Vários lugares: Smokes do lado TR
53:03 f Vários lugares: Flashes do lado TR
54:46 m Vários lugares: Molotovs do lado TR
57:09 s Lado CT: Smokes do lado CT
57:44 f Lado CT: Flashes do lado CT
58:12 m Lado CT: Molotovs do lado CT
59:17 - Train
@nuke
68:41 s Vários lugares: Smokes do lado TR
71:11 f Vários lugares: Flashes do lado TR
72:39 m Vários lugares: Molotovs do lado TR
72:51 m Lado CT: Molotovs do lado CT
@anubis
73:57 s Vários lugares: Smokes do lado TR
75:35 m Vários lugares: Molotovs do lado TR
76:34 - Final`},
'vD-L7wQap0Q':{data:'2026-05-21',dur:414,t:`@inferno
0:00 - Abertura
0:40 s Meio: Passagem do meio
1:07 s Bomb A: Biblioteca, do meio
1:26 - Resultado
1:36 s Bomb B: Visão do CT
2:04 s Bomb B: Saída da igreja
2:31 s Bomb B: Smoke do barril
2:52 m Bomb B: Sanduíche, do barril
3:07 m Bomb B: Segunda molotov, do barril
3:36 - Smokes do esgoto
3:46 s Bomb A: Varanda, do esgoto
4:20 s Bomb A: Duas smokes da antena, do esgoto
4:47 s Bomb A: Smoke da lâmpada, do esgoto
4:57 s Bomb A: Smoke do telhado, do esgoto
5:06 - Resultado
5:23 s Bomb A: Cemitério, da mureta
5:43 s Bomb A: Frente do Xuxa, da mureta
5:50 - Resultado
6:03 s Bomb A: Smoke da porta vermelha
6:20 s Bomb A: Biblioteca, da torre
6:40 - Final`},
'_7dClPVj1yA':{data:'2026-04-07',dur:308,t:`@ancient
0:00 - Abertura
0:22 s Bomb B: CT
0:42 s Bomb B: Escuro
0:57 s Bomb B: Areia
1:15 m Bomb B: Areia
1:33 s Bomb B: Sombra
1:49 - Resultado
2:00 s Meio: Ligação
2:26 s Meio: Meio
2:46 s Meio: Varanda
3:03 - Pausa
3:17 s Bomb A: CT
3:52 s Bomb A: Boca da ligação
4:34 s Bomb A: Escuro
4:53 - Final`},
'QkS5WeBR7JE':{data:'2026-04-30',dur:791,t:`@cache
0:00 - Abertura
2:15 s Lado CT: Garagem, do caminhão
3:17 s Lado CT: Garagem, da base CT
3:33 - Como usar a smoke
4:04 s Bomb A: Céu e passagem, primeira smoke
4:39 s Bomb A: Céu e passagem, segunda smoke
4:50 - Ajuste da primeira smoke
5:36 s Bomb A: Smoke da garagem, correndo
5:52 s Lado CT: Xadrez, vindo do céu
6:51 s Bomb B: CT
7:41 s Bomb B: CT, tabelada para rush
8:05 s Bomb B: Céu
8:29 s Bomb B: Céu, escondido
8:57 m Bomb B: Trincheira
9:17 s Bomb B: CT do B, de longe, para enganar
9:57 - Pausa
10:04 s Lado CT: Meio, saindo da base
10:19 s Lado CT: Meio, da porta verde
10:33 - Repetição
10:59 m Meio: Molotov do degrau
11:24 s Meio: Smoke da base TR
11:54 s Meio: Smokes cruzadas
12:26 - Final`},
'fU1UrDTRHM4':{data:'2024-10-30',dur:764,t:`0:00 - Abertura
@mirage
0:50 s Meio: Topo do meio
1:15 s Meio: Janela
1:36 s Bomb A: Cabecinha
1:59 s Bomb A: Cabecinha, segunda smoke
2:15 s Bomb B: Janela do mercado
2:33 - Vertigo
@inferno
4:01 s Bomb B: Base CT
4:16 s Bomb B: Caixão
4:30 s Bomb A: Nip, do MF
4:45 s Bomb A: Xuxa, da base TR
5:10 s Bomb A: Areia 2
5:28 - Propaganda
@nuke
5:57 s Área externa: Cachoeira do Terra
6:20 s Área externa: Vidro, domínio rápido
6:41 s Bomb A: Cat
7:07 s Área externa: Passagem, primeira smoke
7:20 s Área externa: Passagem, segunda smoke
7:32 s Área externa: Passagem básica
@dust2
7:46 s Meio: Xbox
8:00 s Meio: Porta do meio
8:14 s Bomb B: Porta
8:31 s Meio: Meio para o B
8:59 s Fundo: Passagem do fundo
@anubis
9:20 s Meio: Janela
9:41 s Bomb A: Céu
10:00 s Bomb B: Smoke da esquerda
10:14 s Bomb B: Boca da base CT
@ancient
10:41 s Meio: Janela
10:57 s Bomb A: Ligação
11:19 s Bomb B: Escuro, da base
11:39 s Bomb B: Sol
11:58 s Bomb B: Base CT
12:18 - Final`},
'pgqlkVrz0NE':{data:'2025-11-06',dur:234,t:`@mirage
0:00 - Abertura
0:28 s Meio: Janela, da lixeira
0:54 s Meio: Ligação, da lixeira
1:19 - Pausa
1:29 s Bomb A: Jungle
1:44 s Bomb A: Cabecinha
1:49 s Bomb A: CT
2:00 - Resultado
2:12 s Meio: Janela, da carroça
2:29 s Meio: L, da carroça
2:42 s Meio: Ligação, da carroça
2:52 s Meio: CT, da carroça
3:00 - Pausa
3:08 s Bomb B: Janela do mercado
3:24 s Bomb B: Porta do mercado
3:33 - Final`},
'Kmhz5_MUSeI':{data:'2025-03-25',dur:339,t:`@mirage
0:00 - Abertura
0:46 s Meio: Ligação, da lixeira
1:07 s Meio: Janela, da lixeira
1:39 s Meio: Passagem do meio, da lixeira
1:55 s Meio: L
2:12 - Resultado
2:25 s Bomb A: CT
2:45 s Bomb A: Cabecinha
2:58 s Bomb A: Passagem
3:18 - Como combinar as smokes
3:56 s Bomb B: Janela do mercado
4:21 s Bomb B: Porta do mercado
4:26 s Bomb B: L
4:58 - Final`},
'xY_UHlgm6DE':{data:'2026-09-04',dur:500,t:`@mirage
0:00 - Abertura
0:27 s Meio: Janela, do degrau
0:46 s Meio: Janela, da lixeira
1:06 s Meio: Janela, agachado e andando
1:31 s Meio: Ligação, da lixeira
1:54 s Meio: L, da parede
2:09 - Como dominar o meio
6:55 s Meio: Renovar a janela
7:04 s Meio: Renovar o L
7:11 s Meio: Renovar a ligação
7:15 - Final`},
'R22t0panRBI':{data:'2023-09-20',dur:43,t:`@inferno
0:00 - Abertura
0:05 s Bomb B: CT
0:15 s Bomb B: Caixão
0:33 - Final`},
'vrs8OsMqxXY':{data:'2024-09-02',dur:21,t:`@inferno
0:00 s Bomb B: Caixão, agachado`},
'KIfE8u9FSxM':{data:'',dur:0,t:`@inferno
0:00 s Bomb B: Caixão, em vídeo curto`},
'G7HJgaT_tZ8':{data:'',dur:0,t:`@inferno
0:00 s Bomb B: Base CT, do barril`},
'ZaZjUWGO2rE':{data:'2025-04-01',dur:28,t:`@inferno
0:00 s Bomb B: Base CT, depois da mudança da banana`},
'M1alD-zuMeE':{data:'2024-03-15',dur:31,t:`@anubis
0:00 s Bomb A: Ligação
0:11 s Bomb A: Passagem do meio
0:22 - Final`},
'xKbTAIVTkS4':{data:'2026-08-13',dur:190,t:`@anubis
0:00 s Meio: Janelão, respawn 1
0:17 s Meio: Janelão, respawn 2
0:31 s Meio: Janelão, respawn 3
0:47 s Meio: Janelão, respawn 4
1:05 s Meio: Janelão, respawn 5
1:21 s Meio: Janelão, respawn 6
1:37 s Meio: Janelão, respawn 7
1:55 s Meio: Janelão, respawn 8
2:12 s Meio: Janelão, respawn 9
2:33 s Meio: Janelão, respawn 10
2:54 s Meio: Janelão, respawn 11`},
'I09XXpxtglc':{data:'2026-08-13',dur:55,t:`@anubis
0:00 s Lado CT: Escadão, respawn 1
0:12 s Lado CT: Escadão, respawn 2
0:30 s Lado CT: Escadão, respawn 3
0:40 s Lado CT: Escadão, respawn 4`},
'cAtK5MHXakk':{data:'2026-08-13',dur:20,t:`@anubis
0:00 sm Bomb A: Execução com escada, quebrado, céu e molotov`},
'gJF0m31xQR8':{data:'2026-12-05',dur:72,t:`@anubis
0:00 s Bomb A: Primeira smoke, correndo
0:09 s Bomb A: Segunda smoke, com pulo
0:18 - Resultado
0:27 s Bomb B: Smoke do canto
0:41 s Bomb B: Rato
0:51 s Bomb B: Terceira smoke, do mesmo lugar
0:58 - Final`},
'ZtMd8QHocuA':{data:'2025-08-05',dur:1070,t:`@nuke
0:00 - Abertura
0:45 s Área externa: Passagem padrão, com três smokes
1:42 s Área externa: Passagem ampla, primeira smoke
2:08 s Área externa: Passagem ampla, segunda smoke
2:51 s Área externa: Cachoeira do corrimão
3:25 - Como usar a cachoeira
4:59 s Área externa: Galpão, da frente do pneu
5:18 s Área externa: Galpão, segunda opção
5:43 s Bomb A: Terra, agachado
6:16 s Bomb A: Terra, pela linha azul
6:52 s Bomb A: Passar agachado atrás do bomb
7:33 f Bomb A: Flashes para entrar
8:18 m Bomb A: Em cima da casinha
9:38 - Como usar no rush
11:02 m Bomb A: Molotov da grade amarela
11:35 f Bomb A: Flash da grade amarela
12:13 g Bomb A: Rush pela porta
13:24 - Propaganda
14:28 m Lado CT: Segurar o rush no A
15:35 s Lado CT: Smoke da casinha
15:50 sf Lado CT: Rampa
16:07 f Lado CT: Mais dicas de flash
17:10 - Final`},
'oTdUuhK_ITY':{data:'2025-09-24',dur:207,t:`@nuke
0:00 - Abertura
0:14 s Área externa: Passagem, com três smokes
0:47 s Bomb A: Céu, correndo pela escada
1:33 - Resultado
1:56 m Bomb A: Em cima da casinha, da solda
2:36 - Final`}
};
