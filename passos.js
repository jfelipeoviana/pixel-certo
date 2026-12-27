// Passo a passo de cada pixel, escrito a partir do que o autor da aula mostra e explica.
// Uma linha por pixel: tempo | arremesso | tempo do lugar | tempo da mira | onde ficar | onde mirar | detalhe
//
// tempo      = o mesmo da linha do pixel em pixels.js
// arremesso  = botao: e (esquerdo) ou b (os dois juntos), mais o que o corpo faz:
//              p = pula e solta no pulo      w = toque no W junto com o pulo
//              d = segura D para a direita   c = corre para a frente
//              a = agachado                  t = so um toque no W, sem pular
//              ? = a aula nao fala como soltar (o site avisa)
//              z = arremesso proprio, explicado no detalhe
// tempo do lugar / da mira = segundo em que o video para nos botoes "Ver onde ficar" e "Ver a mira"
var PASSOS = {
'5z0_E1cLPQk':`0:45|epw|0:47|0:52|No respawn mais perto da lixeira.|Acha o encontro da parede branca com a parede avermelhada e mira na pontinha.|
1:21|epw|1:24|1:40|No respawn mais colado na parede, uma posição à frente do primeiro.|Desce pela borda esquerda do batente branco da porta até a mancha.|
1:48|e|1:49|1:56|No mesmo lugar da janela do respawn 2.|Logo à direita da parte de metal da antena.|
2:11|epw|2:14|2:26|No respawn do centro, olhando para o meio.|No tapete, mira no vão entre as duas formas iguais de laranja mais escuro.|
2:40|epw|2:42|2:52|No respawn ao lado do anterior, olhando para as janelas pequenas.|Usa a cadeira de plástico para achar a marca em forma de bigode e mira na ponta esquerda dela.|
3:06|epw|3:08|3:14|No último respawn, perto do palácio, olhando para a janela.|Na mancha entre a janela e as rachaduras.|
3:25|epd|3:26|3:30|De frente para a lixeira.|Na pontinha onde as duas bordas fazem um canto reto.|
3:43|e|3:46|3:50|Do lado da lixeira. Não precisa subir nela.|No meio da antena.|
3:55|eap|4:02|4:06|Em cima da lixeira, agachado.|Onde a linha da borda do tapete encontra a faixa mais grossa.|
4:25|ec|4:30|4:57|Na carroça, de costas para a parede.|Na parte de cima da antena.|Solta um pouco antes de bater na carroça.
5:06|e|5:07|5:10|Na carroça.|Na ponta da antena.|
7:13|ep|7:14|7:21|Encaixa na moldura, um pouco antes de onde se faz a flash do lustre.|Em cima do telhado, na quina da direita.|
7:23|ep|7:23|7:26|No mesmo lugar da smoke da cabecinha.|No centro do monte de fios.|
7:30|ep|7:31|7:36|Um pouco mais atrás, de frente para a grade.|Na parte pontuda do telhado.|Se o time for avançar para o CT, deixa essa de fora: ela fecha o próprio caminho.
8:00|ep|8:01|8:09|No lugar de onde saem todas as smokes do B.|Na parte mais escura da torre, no pontinho de sombra. Não é na ponta de cima.|Assim ela cai para dentro do mercado e não sobra fumaça para o CT se esconder.
8:36|e?|8:37|8:39|No mesmo lugar da smoke da janela do mercado.|O ponto aparece no vídeo; o autor não descreve a referência.|Ela cai um pouco para a frente. Cuidado com CT no cantinho.
8:55|e|8:56|8:59|No mesmo lugar das outras smokes do B.|Na pontinha esquerda do prédio.|`,
'1Y72G3BeHOs':`0:26|ep|0:30|0:43|No degrau, encostado no lado.|No desenho do tapete, no cantinho perto do corrimão.|
0:53|ep|0:53|0:57|No mesmo degrau.|Na bolinha do desenho do tapete.|
1:01|bp|1:01|1:05|No mesmo degrau.|No ponto que o vídeo marca no lado esquerdo do tapete.|
1:13|ep|1:13|1:17|No mesmo degrau.|No pontinho do tapete que o vídeo marca.|
1:43|epd|1:46|1:51|Encostado na lixeira.|O ponto aparece marcado no vídeo.|
2:01|eap|2:01|2:06|Na lixeira, agachado.|Bem no cantinho que o vídeo marca.|
2:18|ep|2:24|2:38|No lugar que o vídeo mostra, de frente para a madeira.|Segura o botão esquerdo para aparecer a mira da granada e encosta o traço dela em cima da madeira.|Dá para entrar na smoke e ver o CT e a cabecinha.
3:06|ep|3:15|3:20|Encostado na parede.|No ponto da parede que o vídeo marca.|
3:27|e?|3:28|3:34|Na mesma parede.|No buraquinho com um risco.|
3:46|ep|3:50|4:00|Usa a porta como referência e fica na parte mais alta do relevo.|Lá em cima, na quina.|
4:07|e?|4:08|4:12|Na mesma porta.|Na parte do fio.|
4:20|ep|4:21|4:28|Na mesma porta.|Na brecha entre os dois blocos.|
4:44|e|4:50|4:56|Encostado na parede, de frente para a antena.|Em cima da antena.|
5:02|e|5:04|5:08|Na mesma parede.|Um pouco para o lado da antena, não em cima dela.|Muito perto da antena ela cai errada.
5:28|e?|5:30|5:38|De frente para a torre.|Entre as duas janelas da torre, na quina.|
5:44|e?|5:45|5:49|No mesmo lugar.|Lá em cima da torre, no cantinho.|
5:59|e?|6:00|6:03|No mesmo lugar.|O ponto aparece marcado no vídeo.|`,
'vZeenwiiEw4':`0:52|epd|0:53|1:02|Encostado na lixeira.|Alinha com a caixa que aparece no vídeo.|O segredo é segurar D durante o pulo.
2:09|e?|2:10|2:14|Para no canto que o vídeo mostra.|Na parte de cima da porta, no lado esquerdo.|
3:40|epw|3:45|3:50|No teu respawn. O vídeo mostra um pixel para cada um.|Pausa no teu respawn e copia o ponto.|
7:03|ea?|7:08|7:22|Cola na parede e agacha até a barra chegar na madeira.|Na quina da janela.|Queima a sombra e o plant.
7:52|e|7:58|8:03|Cola na parede que o vídeo mostra.|Na madeira.|Queima em cima e embaixo. Não pega a região por onde o teu time entra.
8:36|ep|8:42|9:03|Cola na parede. O relevo dela aponta para uma rachadura.|Na rachadura, quase na quina, mas na face da parede.|Treina esta: por pouco ela fica barriguda para fora.
11:02|et|11:07|11:20|Cola na quina.|Na quarta madeira, contando a partir da primeira. Ela quase não aparece.|A flash estoura na hora de o teu parceiro sair do tapete.
11:48|e|11:50|11:59|Cola na madeira.|Na linha do prédio.|É para o teu parceiro abrir o L.
12:28|e|12:30|12:34|No meio, já dominado, no ponto que o vídeo mostra.|O ponto aparece no vídeo.|
12:37|ec|12:39|12:42|Na parede do lado da porta.|O ponto aparece no vídeo.|Ela não pega um dos cantos. Cuidado com CT escondido.
12:59|ec|13:01|13:05|No meio, de frente para a parede.|Para a frente. Se mirar baixo, ela cai no rato.|Solta quando estiver chegando na parede. Funciona mesmo com a janela na smoke.
13:25|z|13:33|13:38|No ponto que o vídeo mostra, com a pistola ou o rifle na mão.|Das três marcas em linha, mira na primeira.|Mira, anda para trás com S até encostar e quebra a janela com um tiro. Depois troca para a molotov e joga no mesmo ponto.
14:02|ep|14:06|14:15|No bomb A, do lado CT.|Em cima da letra A, na direção para onde ela aponta.|Ela fica fina, sem barriga para o TR se esconder.
14:40|z|14:46|14:52|Encostado na quina.|Onde as duas linhas se encontram. Mira um pouco abaixo do alvo, porque a molotov sobe.|Pega a mira, sai da quina e anda para a esquerda com A até colar no outro lado. Aí solta.
15:41|ec|15:47|15:58|Alinhado com a parede, sem aparecer para o palácio.|Na rachadura da parede. No vídeo é difícil ver; no jogo aparece melhor.|Solta quando a mira chegar na lâmpada. Sem pulo.
16:35|ep|16:39|16:43|Encaixa no canto que o vídeo mostra.|Na quina marcada.|
16:49|e?|16:50|16:56|No outro ponto que o vídeo mostra.|Na parte alta do quadradinho.|
17:04|e|17:07|17:14|Encaixa e alinha com a parede.|No ponto preto.|
17:20|e|17:29|17:33|No ponto que o vídeo mostra.|Na quina marcada.|É para o parceiro da areia abrir.
17:52|e|17:55|18:00|Cola na parede.|Na madeira.|Dá para combinar com a flash do tetris.`,
'M2kHdNlCghk':`0:41|ep|0:45|0:51|Trava no cantinho perto da TV.|No pontinho azul do tapete.|
1:00|ep|1:03|1:06|No lugar que o vídeo mostra, de frente para a torre.|Na pontinha da torre.|
1:18|ep|1:21|1:25|Onde acaba a parede laranja.|No arco, entre o primeiro e o segundo tijolo.|
1:33|e|1:38|1:41|Trava no cantinho da placa.|No topo do ferro do andaime.|Só depois de dominar a banana.
2:17|ep|2:26|2:30|Colado na pontinha do caminhão.|No centro do espaço entre as janelas.|
2:33|ep|2:34|2:38|Colado no poste, no começo das grades.|No canto direito da barra do container.|
2:48|ep|2:53|2:59|Do lado do telefone, no cantinho.|Em cima da pontinha da parede.|
3:04|e|3:08|3:14|Alinhado com o centro do pilar da parede laranja.|No quarto detalhe redondo da parede.|
3:52|ep|3:59|4:04|Colado no meio da caixa.|Alinha com a linha da parede e com a linha da caixa ao mesmo tempo.|
4:08|ep|4:10|4:14|Atrás da mesma caixa.|No centro do cantinho escuro da porta.|`,
'wY5vwkT5ALQ':`0:44|ep|0:50|0:59|Na parte das caixas.|No ponto que o vídeo marca.|
1:03|e?|1:04|1:08|Bem perto do pilar.|O ponto quase não aparece no vídeo.|
1:20|e?|1:24|1:33|Na paredinha da Dust 2.|São três pontos: a primeira quina com a mancha no meio, a segunda quina para a janela e as duas manchinhas para a porta.|
1:58|e|2:11|2:18|Dentro do escuro, centralizado na caixa.|No vão em forma de V, um pouquinho acima.|
2:33|ep|2:39|2:49|No escuro, no pilar, perto da quina.|No centro da mancha.|
3:05|ep|3:13|3:22|Vai agachado até centralizar na marquinha e depois levanta.|Na manchinha que o vídeo marca.|
3:33|ep|3:39|3:44|Centraliza o boneco na mancha.|Na outra mancha.|
4:01|ep|4:07|4:16|No cantinho da caixa gorda. Agacha só para achar a referência.|No cantinho da ripa, do lado da manchinha preta.|
4:25|ep|4:30|4:36|Na varanda, no pilar.|Na manchinha da porta.|
4:48|ep|4:54|4:58|Encostado no cantinho.|No ponto que o vídeo marca.|
5:12|ep|5:21|5:31|Centralizado na manchinha.|Três smokes: no meio do T da janela, na manchinha e na quina da janela.|
6:08|e|6:13|6:17|No ponto que o vídeo mostra.|Na manchinha.|
6:23|e?|6:26|6:30|No mesmo lugar.|Na parte da planta, para ela bater na parede.|Pega quem está mais recuado.
6:36|ep|6:40|6:45|No ponto que o vídeo mostra.|Um pouquinho abaixo do botãozinho.|
6:50|ep|6:56|7:00|Em cima do tambor.|Perto do disjuntor.|
7:06|ecp|7:12|7:18|Encostado no canto.|Na manchinha.|Anda um pouco, pula e solta. O pulo não pode faltar.
7:40|ecp|7:50|7:54|No mesmo canto.|Na sombra que o vídeo marca.|Anda um pouquinho, pula e solta.
8:03|ep|8:07|8:11|Encostado na caixa, do lado CT.|Um pouquinho acima do ponto que o vídeo usa.|O próprio autor corrige a mira para cima depois de jogar.`,
'yKfqS1Lnufc':`0:19|ep|0:21|0:33|Encostado na placa azul do respawn, no lado do B.|No topo da pedra, no risco com um buraquinho.|
0:42|e|0:46|0:52|Na janela da entrada do meio, encostado no canto.|No ferrinho, na altura da madeira.|
1:01|ep|1:05|1:11|Na base TR, alinhado com o pilar.|Na linha que se destaca, com um buraco preto.|
1:28|e|1:31|1:38|Na entrada do meio, alinhado com a parede.|No primeiro tronco que se destaca, mais ou menos na metade.|Cai um pouco mais para dentro que a primeira.
1:50|ep|1:52|1:59|No lado do B, usando a fresta como referência.|Na parte mais escura da planta.|
2:17|ep|2:18|2:26|No pilar, alinhado com os bloquinhos.|Na segunda linha, centralizada com o tronco.|
2:40|ep|2:41|2:51|Na pedra que o vídeo mostra.|Segue a linha das duas tábuas e sobe um bloco.|
3:03|ep|3:04|3:09|Encostado na quina da parede.|No dentinho.|
3:22|e|3:24|3:31|Encostado na parede, perto do escuro.|Na pontinha do rochedo.|
3:40|ep|3:41|3:47|No bloquinho que o vídeo mostra.|Na ponta de baixo, do lado esquerdo.|
4:03|ep|4:03|4:08|Nos quatro quadradinhos.|No último, o menor.|
4:23|ep|4:24|4:29|No lugar que o vídeo mostra.|No meio do dentinho da pedra maior.|
4:43|ecp|4:47|4:55|Alinhado com o pilar.|No vão entre as folhas da árvore.|Anda, pula e solta.
5:04|ep|5:08|5:13|Encostado na ponta da escada.|O ponto aparece no vídeo.|
5:30|ep|5:32|5:38|Na planta que o vídeo mostra.|Na pontinha do segundo tijolinho.|
5:58|ep|6:00|6:05|Na ponta da escada.|Na pontinha do bloquinho.|
6:21|ep|6:29|6:34|Alinhado com a pedra.|No quadradinho de baixo, do lado direito.|Para usar depois de plantar.
6:46|ecp|6:49|6:54|Alinhado com a parede.|No segundo degrau do telhado da torre.|Anda um pouco, pula e solta. Boa para segurar rush.
7:09|e|7:11|7:17|Encostado na parede.|Na ponta das folhas de baixo.|
7:31|ep|7:33|7:43|No cantinho que o vídeo mostra.|Segue a linha e vai um pouquinho para a esquerda, até a outra linha pequena.|
7:58|e|8:03|8:11|Na caixa branca, andando um pouco para trás até a árvore aparecer no fundo.|No galho de cima.|
8:21|ep|8:26|8:31|Encostado na parede.|Na forma que o vídeo marca.|Atrasa o rush no A.
8:44|ep|8:47|8:51|Encostado no degrau.|Na linha que o vídeo marca.|
9:08|ep|9:12|9:17|No lugar que o vídeo mostra.|Na forma do cantinho.|Cai no centro do bomb, para o parceiro defusar.
9:31|ep|9:33|9:38|No lugar que o vídeo mostra.|No tijolo marcado.|`,
'vD-L7wQap0Q':`0:40|ep|0:50|0:54|Perto do degrau da escada.|No degrau.|
1:07|ep|1:15|1:19|No mesmo cantinho.|No degrauzinho.|
1:36|bp|1:43|1:50|Encostado no canto.|Em cima do risquinho do desenho.|
2:04|ep|2:12|2:16|No lugar que o vídeo mostra.|Em cima, no ponto marcado. Ela bate e volta.|
2:31|bp|2:41|2:45|Encostado no barril.|No cantinho que o vídeo marca.|
2:52|e|2:53|2:56|No mesmo barril.|No cantinho que o vídeo marca.|Queima quem está no sanduíche.
3:07|e|3:09|3:13|No mesmo barril.|No outro cantinho.|
3:46|ep|3:51|4:05|No cantinho, encostado no esgoto.|Desce reto a partir da janela até achar o espacinho.|
4:20|ep|4:21|4:26|No mesmo esgoto.|Na antena, um ponto para cada smoke.|São duas smokes, jogadas do mesmo jeito.
4:47|ep|4:48|4:53|No mesmo esgoto.|No desenho da lâmpada.|
4:57|ep|4:58|5:02|No mesmo esgoto.|No cantinho do telhado.|
5:23|ep|5:32|5:41|No cantinho da mureta.|Na quina do telhado que o vídeo marca para o cemitério.|
5:43|ep|5:43|5:46|No mesmo lugar da smoke do cemitério.|Na outra quina do telhado.|
6:03|ep|6:06|6:14|No canto da porta vermelha.|No meio do risquinho.|
6:20|ep|6:23|6:28|De frente para a torre.|No risquinho do meio da torre.|`,
'_7dClPVj1yA':`0:22|ep|0:27|0:33|Na parede que o vídeo mostra.|No meio da região marcada.|
0:42|ep|0:43|0:47|Na mesma parede.|No quadradinho preto.|
0:57|ep|1:02|1:04|Na mesma parede.|O ponto aparece no vídeo.|Ela bate no pilar antes de cair.
1:15|ep|1:18|1:21|Na mesma parede.|No quadradinho da porta.|Serve no lugar da smoke da areia.
1:33|ep|1:35|1:41|Na mesma parede.|No meio do X.|
2:00|ep|2:09|2:16|Bem travado na parte que o vídeo mostra.|No meio do triângulo.|
2:26|ep|2:28|2:32|No mesmo lugar.|No desenho em forma de V.|
2:46|ep|2:51|2:55|No mesmo lugar.|Bem no cantinho.|
3:17|eap|3:33|3:43|Encostado no canto. A planta atrapalha, então agacha.|Na região que o vídeo marca.|
3:52|eacp|3:57|4:06|No mesmo canto, agachado.|Na folha que sobra da planta.|Aperta W, anda um pouquinho e solta no pulo.
4:34|eap|4:36|4:42|No mesmo canto, agachado.|No bloquinho.|`,
'QkS5WeBR7JE':`2:15|e|2:52|2:59|Trava na ponta do para-choque do caminhão.|Segue a linha entre as duas janelas, alinhada com a garagem, até o final.|Se ela cair na rampa, deixa brecha para a empilhadeira.
3:17|ep|3:24|3:29|Trava na porta de metal.|Na ponta da marca de ferrugem.|
4:04|bp|4:31|4:36|No lugar que o vídeo mostra, indo para a porta azul.|Na parte mais alta da linha, um pouco para a esquerda.|O autor corrige a mira para a esquerda aos 5:24.
4:39|e|4:39|4:42|No mesmo lugar.|Na ponta da telha, subindo até a altura da nuvem.|
5:36|ec|5:38|5:42|Na garagem.|Entre os dois quadrados.|
5:52|ec|6:12|6:21|Vindo pelo céu, antes de descer.|Entre o cano e a outra parte da parede.|
6:51|b|7:04|7:09|Trava na parte sem acabamento.|Sobe até o encontro das duas linhas.|Só com o esquerdo ela passa do ponto.
7:41|e|7:47|7:50|No caminho do rush.|Alto, na região que o vídeo marca.|Mirar baixo deixa brecha para o CT.
8:05|z|8:12|8:21|Na região que o vídeo mostra, sem encostar na parede.|Bem alto, no X.|Segura o botão esquerdo, anda para a frente agachando e solta.
8:29|e|8:33|8:42|Na pontinha, subindo pelo mesmo lugar da smoke do CT.|No encontro da parte quebrada.|
8:57|e|9:09|9:13|Trava na caixa.|No encontro das duas janelas, um pouquinho acima.|
9:17|ep|9:28|9:44|No caminho do bomb A.|Um pouco antes da ponta da placa.|Boa para enganar no 1 contra 1.
10:04|ep|10:10|10:14|Saindo da base, trava no ponto que o vídeo mostra.|Entre as duas pontas da grade, um pouco acima.|
10:19|ep|10:23|10:29|Trava na região da porta verde.|Entre a porta verde e a faixa vermelha da direita.|
10:59|ecp|11:05|11:13|Atrás do bombeiro grafitado na parede.|Embaixo do cantinho do quarto degrau.|
11:24|ecp|11:28|11:33|Quase na base TR.|Na parte de baixo da faixa verde.|Corre sem mexer a mira e pula quando passar a faixa de pedestre.
11:54|e?|12:02|12:08|Um jogador de cada lado, encostado.|Quem está na direita mira na peça da esquerda, e quem está na esquerda mira na direita.|`,
'fU1UrDTRHM4':`0:50|e|0:55|0:59|No cantinho que o vídeo mostra.|Na junção da antena.|
1:15|epd|1:17|1:21|Na frente da lixeira.|O ponto aparece no vídeo.|Dá uma andadinha com D e já pula soltando.
1:36|bp|1:44|1:54|No lugar que o vídeo mostra. Dele saem as duas smokes.|Na linha do tijolinho com uma quebra.|
1:59|e|1:59|2:03|No mesmo lugar.|Sobe até a linha e vai um pouquinho para a direita da quina.|
2:15|e?|2:18|2:22|Na quina que o vídeo mostra.|Sobe e mira na quina.|
4:01|e|4:10|4:13|No cantinho.|Na esquerda, no ponto do vídeo.|
4:16|ep|4:19|4:24|Na frente do ponto que o vídeo mostra.|No meio da quebradinha da linha.|
4:30|ep|4:36|4:40|No MF, do lado da porta.|No limite da linha da janela.|
4:45|ep|4:54|4:58|Na base TR.|No alto da bordinha, um pouquinho para a esquerda.|
5:10|e|5:15|5:21|Atrás da caixa de correio.|Sobe pela quina até a linha da varanda.|
5:57|ep|6:01|6:06|Na quininha da base.|Na linha, no limite da esquerda.|Vai com flash: sobra brecha atrás.
6:20|ecp|6:26|6:31|Do lado do caminhão.|Um pouquinho acima da linha.|Corre e pula quando as duas partes se juntarem.
6:41|ec|6:49|6:54|Em cima, depois de um passinho.|No meio da linha do tonel.|Solta quando a mira passar um pouquinho do telhado.
7:07|ep|7:15|7:19|Atrás do caminhão, na linha.|Na quina que o vídeo marca.|
7:20|ep|7:20|7:26|No mesmo lugar.|Embaixo da janela, no primeiro ladrilho da esquerda depois do meio.|
7:32|ec|7:36|7:39|Na linha que o vídeo mostra.|No cantinho do fundo.|
7:46|ep|7:49|7:52|Travado do lado, no cantinho.|No limite da quina.|
8:00|ep|8:04|8:08|No meio da quininha.|No pontinho que o vídeo marca.|
8:14|ep|8:20|8:25|No cantinho, fora do escuro.|Na quina do L do reboco.|
8:31|ep|8:36|8:45|Na caixa gorda.|Na tábua de três pregos: embaixo do prego, à direita, onde começa a sombra.|
8:59|e?|9:07|9:12|No cantinho que o vídeo mostra.|Imagina um quadradinho e mira na quina dele.|
9:20|ep|9:25|9:31|Na segunda pilastra.|Na quina da madeirinha, não no meio.|
9:41|epw|9:44|9:49|Na quina.|Divide a caixa em duas partes e mira um pouquinho acima do meio.|
10:00|ep|10:02|10:05|Na quina.|No meio do ponto que o vídeo marca.|
10:14|e?|10:16|10:22|No mesmo lugar.|Embaixo do primeiro detalhe da linha, rente à quina.|
10:41|ep|10:43|10:52|No meio.|Na quina entre o tijolinho magro e o gordo.|
10:57|ep|11:02|11:11|No pontinho em frente.|Num dos três buraquinhos, um pouco para a direita.|
11:19|ep|11:27|11:31|Atrás das raízes, saindo da base.|Na quina do telhado.|
11:39|ep|11:46|11:51|Em cima dos tijolinhos.|No terceiro ponto da direita, em cima, no meio.|
11:58|ep|12:00|12:06|No mesmo lugar.|Na quina que fica entre as três.|`,
'pgqlkVrz0NE':`0:28|epd|0:33|0:43|Grudado no lado esquerdo da lixeira.|No desenho em forma de V, um pouquinho para o lado.|Aperta D e Espaço ao mesmo tempo.
0:54|ep|1:03|1:11|Grudado no lado esquerdo da lixeira.|Na pontinha do V do tapete.|
1:29|e?|1:35|1:40|No cantinho.|Na ponta da antena, um pouquinho abaixo.|
1:44|e?|1:44|1:47|No mesmo cantinho.|Na pontinha que o vídeo marca.|
1:49|e?|1:50|1:55|No mesmo cantinho.|No meio, nem na ponta nem na esquerda.|
2:12|e?|2:18|2:21|Encostado na carroça.|Na pontinha que o vídeo marca.|
2:29|e?|2:30|2:33|No outro lado, em pé.|Na pontinha da antena.|
2:42|e?|2:43|2:48|Encostado na ponta.|Na pontinha que o vídeo marca.|
2:52|ep|2:52|2:55|Na outra ponta.|O ponto aparece no vídeo.|
3:08|ep|3:17|3:20|No lugar que o vídeo mostra.|Na pontinha.|
3:24|e?|3:24|3:27|No mesmo lugar.|Na pontinha da janela.|`,
'Kmhz5_MUSeI':`0:46|ep|0:53|0:57|Encostado na lixeira.|No quadradinho.|
1:07|epd|1:25|1:28|Encostado na lixeira.|Na junção da madeira com a grade preta.|Começa a andar com D e solta no pulo.
1:39|e|1:40|1:45|Encostado na lixeira, no mesmo lugar da ligação.|Na ponta da antena.|
1:55|ep|2:02|2:07|Encostado no ponto que o vídeo mostra.|Na quina.|
2:25|ep|2:28|2:32|Na parede, no meio da curva.|Na metade da madeira que está para fora.|
2:45|e?|2:49|2:55|Encostado na madeira.|Na junção das madeiras.|
2:58|e|3:03|3:11|Encostado na mesma madeira.|Na quina do tijolo, um pouco para o lado.|
3:56|e?|4:10|4:19|No lugar que o vídeo mostra. Dele saem as três smokes.|Na quina do castelinho.|
4:21|e?|4:21|4:24|No mesmo lugar.|No meio da segunda janela.|
4:26|e?|4:26|4:45|No mesmo lugar.|Na quina de cima do castelo, do outro lado.|O autor erra a primeira e acerta aos 4:44, mirando na quina de cima.`,
'xY_UHlgm6DE':`0:27|ep|0:30|0:36|Colado no degrau.|Na parte de cima da figura do tapete.|
0:46|ep|0:50|0:54|Encostado na lixeira.|No meio da grade, na parte de cima.|
1:06|eacp|1:09|1:14|No lado oposto da escada, agachado.|Em cima da antena.|Anda agachado e solta no pulo depois de passar do ponto. O autor acha difícil.
1:31|ep|1:42|1:47|Encostado na lixeira.|Na quininha da figura do tapete.|
1:54|ep|1:56|2:00|Encostado na parede.|No meio da quina da janela.|`,
'R22t0panRBI':`0:05|e|0:07|0:10|No lugar que o vídeo mostra, depois de dominar a banana.|Na ponta do telhado.|
0:15|e|0:17|0:28|Perto da parede vermelha.|Alinha com as lâmpadas do varal e sobe.|`,
'vrs8OsMqxXY':`0:00|ea?|0:03|0:07|Grudado na parede, agachado.|Na segunda lâmpada.|`,
'G7HJgaT_tZ8':`0:00|e?|0:06|0:15|Grudado no barril.|Alinha com a torre e com a lâmpada, e vai um pouquinho para a direita.|`,
'ZaZjUWGO2rE':`0:00|e|0:12|0:16|Grudado no barril.|Sobe a mira pela torre até o ponto que o vídeo marca.|`,
'M1alD-zuMeE':`0:00|ep|0:03|0:07|Grudado na quina.|Na terceira madeira da parede.|
0:11|ep|0:15|0:17|Anda pela linha até o fim da sombra.|Embaixo do quadrado.|`,
'xKbTAIVTkS4':`0:00|ep|0:02|0:08|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:17|ep|0:19|0:25|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:31|ep|0:33|0:40|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:47|ep|0:48|0:57|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
1:05|ep|1:07|1:14|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
1:21|ep|1:22|1:32|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
1:37|ep|1:39|1:46|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
1:55|ep|1:57|2:04|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
2:12|ep|2:16|2:26|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
2:33|ep|2:36|2:44|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
2:54|ep|2:56|3:04|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|`,
'I09XXpxtglc':`0:00|ep|0:02|0:07|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:12|ep|0:14|0:22|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:30|ep|0:32|0:35|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|
0:40|ep|0:42|0:46|No respawn que o vídeo mostra.|O quadro branco do vídeo amplia o ponto.|`,
'gJF0m31xQR8':`0:00|ec|0:01|0:04|Encostado no ponto que o vídeo mostra.|Usa o traço da mira no ponto marcado.|
0:09|ep|0:10|0:12|No mesmo lugar.|Um pouquinho mais para baixo.|
0:27|ep|0:30|0:35|Travado no ponto que o vídeo mostra.|O ponto aparece no vídeo.|
0:41|epw|0:43|0:46|No mesmo lugar.|O ponto aparece no vídeo.|
0:51|ep|0:51|0:54|No mesmo lugar.|O ponto aparece no vídeo.|`,
'ZtMd8QHocuA':`1:42|e?|1:52|2:01|Travado no cantinho.|Na parte de cima da janela, bem no meio.|
2:08|epw|2:09|2:17|No mesmo lugar.|Na quininha de baixo.|Dedo do meio no W e dedão no Espaço, juntos.
2:51|epw|3:02|3:12|No ponto que o vídeo mostra.|Na quininha, alinhada com a ponta do corrimão.|Protege quem passa por fora.
4:59|epw|5:02|5:07|Na frente do pneu.|Embaixo da peça cinza, na parte preta.|
5:18|e|5:20|5:28|No outro ponto que o vídeo mostra.|No cruzamento das duas partes com a parede branca.|
5:43|ea|5:49|6:02|Encostado na quina, agachado.|Na linha que o vídeo marca.|Ela bate e cai na frente do Terra.
6:16|e?|6:18|6:23|No ponto que o vídeo mostra.|Na linha da peça azul, bem embaixo.|Muito em cima ela bate e volta.
8:18|ec|9:01|9:22|Em cima, alinhado com o corrimão.|Um pouquinho para a esquerda da grade, na parte branca.|O autor testa outras antes. A boa começa aos 8:56.
11:02|e?|11:16|11:24|Do lado do ponto que o vídeo mostra.|Na grade amarela.|
14:28|e?|14:33|14:39|No bomb A, do lado CT.|O ponto aparece no vídeo.|Melhor curta do que longa, para o TR queimar por mais tempo.`,
'oTdUuhK_ITY':`0:14|ep|0:19|0:21|No ponto que o vídeo mostra. São três smokes.|Um ponto para cada smoke, um depois do outro.|
0:47|ecp|1:04|1:11|Sobe a escada correndo.|No ponto que o vídeo mostra no fim da escada.|Continua correndo e solta no pulo quando chegar na janela.
1:56|ec|2:03|2:14|Alinhado com a solda, com a mira toda para baixo.|Na terceira listra, no meio dela.|Anda um pouco para a frente e solta.`
};
