// Lista de aulas do site. Para adicionar uma, copie uma linha de AULAS e troque os dados.
//   id:       o codigo do video no YouTube (o que vem depois de "v=" no link)
//   mapas:    mirage, inferno, dust2, nuke, ancient, anubis, cache, basico
//   tipos:    smoke, flash, molotov, he (pode ficar vazio: [])
//   idioma:   pt ou en
//   nome:     o titulo que aparece no site
//   original: o titulo do video no YouTube
// A ordem aqui e a ordem em que as aulas aparecem.

var MAPAS = [
  {id:'mirage',  nome:'Mirage',  cor:'#dba75f', texto:'#1d282c'},
  {id:'inferno', nome:'Inferno', cor:'#a5402c', texto:'#ffffff'},
  {id:'dust2',   nome:'Dust 2',  cor:'#e8cf87', texto:'#1d282c'},
  {id:'nuke',    nome:'Nuke',    cor:'#2b659a', texto:'#ffffff'},
  {id:'ancient', nome:'Ancient', cor:'#3d6748', texto:'#ffffff'},
  {id:'anubis',  nome:'Anubis',  cor:'#17757c', texto:'#ffffff'},
  {id:'cache',   nome:'Cache',   cor:'#a3b04a', texto:'#1d282c'},
  {id:'basico',  nome:'Básico',  cor:'#344247', texto:'#ffffff'}
];

var AULAS = [
  // Mirage
  {id:'1Y72G3BeHOs', mapas:['mirage'], tipos:['smoke'], idioma:'pt', nome:'Todas as smokes da Mirage', original:'Todas as Smokes da Mirage CS2 (Guia Completo 2026)', canal:'Giltão Gamer', canalUrl:'https://www.youtube.com/@giltaogamer997'},
  {id:'5z0_E1cLPQk', mapas:['mirage'], tipos:['smoke'], idioma:'pt', nome:'As smokes essenciais da Mirage', original:'AS ÚNICAS SMOKES que você PRECISA SABER para jogar MIRAGE no CS2', canal:'caiobafk', canalUrl:'https://www.youtube.com/@caiobafk'},
  {id:'vZeenwiiEw4', mapas:['mirage'], tipos:['smoke'], idioma:'pt', nome:'Smokes da Mirage que tu precisa saber', original:'Essas São as Smokes da Mirage que Você PRECISA Saber!', canal:'Flashbang', canalUrl:'https://www.youtube.com/@Flashbangfps'},
  {id:'7AkYnIrpLAI', mapas:['mirage'], tipos:['smoke'], idioma:'en', nome:'O essencial da Mirage em 6 minutos', original:'CS2 Mirage All Essential Utilities in 6 Min | #csgo #cs2 #counterstrike2 #counterstrike', canal:'Falcons TV', canalUrl:'https://www.youtube.com/@FalconssTv'},
  {id:'MJ-dtTYTUS8', mapas:['mirage'], tipos:['smoke'], idioma:'en', nome:'Smokes da Mirage para 2026', original:'CS2 Mirage Smokes You NEED to Know in 2026', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'hcCWxV-tCPg', mapas:['mirage'], tipos:['smoke'], idioma:'en', nome:'Bomb A: CT, jungle e escada do mesmo lugar', original:'INSANE MIRAGE A SMOKES from ONE SPOT!! (CT + Jungle + Stairs Smoke) on Mirage [TUTORIAL] - CS2', canal:'NealGuides FPS Tutorials & in-depth Guides', canalUrl:'https://www.youtube.com/@nealguidesFPS'},
  {id:'nqDWS1wOmaQ', mapas:['mirage'], tipos:['smoke'], idioma:'en', nome:'Smoke da jungle jogada do meio', original:'Mirage Jungle Smoke From Mid - CS2 TUTORIAL', canal:'NadesOutHere', canalUrl:'https://www.youtube.com/@NadesOutHere'},
  {id:'owe73Ghl6LA', mapas:['mirage'], tipos:['flash'], idioma:'en', nome:'Pop flash na Mirage', original:'learn this STYLISH Mirage Pop Flash in CS2', canal:'Flasher CS2', canalUrl:'https://www.youtube.com/@xQc'},

  // Inferno
  {id:'M2kHdNlCghk', mapas:['inferno','mirage','nuke'], tipos:['smoke'], idioma:'pt', nome:'Smokes essenciais de vários mapas', original:'SMOKES que você PRECISA SABER no CS2 (atualizado)', canal:'ALEX', canalUrl:'https://www.youtube.com/@oalexcs'},
  {id:'3kxIkabsA1E', mapas:['inferno'], tipos:['molotov'], idioma:'pt', nome:'Molotov na tripla', original:'MOLOTOV NA TRIPLA NA INFERNO #cs2', canal:'CS SHORTS', canalUrl:'https://www.youtube.com/@csshorts93'},
  {id:'fWDE1KH9odg', mapas:['inferno'], tipos:['smoke','flash','molotov','he'], idioma:'en', nome:'Guia completo de granadas da Inferno', original:'The ULTIMATE Inferno Nades Guide For CS2', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'iMaHs6zY1GU', mapas:['inferno'], tipos:['smoke','molotov'], idioma:'en', nome:'Execução completa na bomb B', original:'FULL Inferno B Execute – Smokes & Molotovs You NEED (CS2)', canal:'jawat CS2', canalUrl:'https://www.youtube.com/@jawatcs2'},
  {id:'dUbg55CHeYM', mapas:['inferno'], tipos:['smoke'], idioma:'en', nome:'Guia de smokes da Inferno', original:'CS2 Inferno Smokes Guide | TSM', canal:'TSM', canalUrl:'https://www.youtube.com/@TSM'},

  // Dust 2
  {id:'wY5vwkT5ALQ', mapas:['dust2'], tipos:['smoke'], idioma:'pt', nome:'Todas as smokes do lado TR', original:'TODAS AS SMOKES DA DUST 2 LADO TR CS2! (Guia Completo 2026)', canal:'Giltão Gamer', canalUrl:'https://www.youtube.com/@giltaogamer997'},
  {id:'HY85NcZMrAg', mapas:['dust2'], tipos:['smoke'], idioma:'en', nome:'Smokes da Dust 2 para 2026', original:'CS2 Dust 2 Smokes You NEED to Know in 2026', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'H3p67oMSPCE', mapas:['dust2'], tipos:['smoke'], idioma:'en', nome:'Smokes essenciais do lado TR', original:'Every Essential T Side Smoke Lineup Dust 2 (2026)', canal:'Koori', canalUrl:'https://www.youtube.com/@KooriCS'},
  {id:'UDRxqvKZZiY', mapas:['dust2'], tipos:['smoke','flash','molotov'], idioma:'en', nome:'Granadas fáceis para as bombs A e B', original:'CS2 Dust 2 - A and B easy effective lineups 2026', canal:'HappyAsianKidd', canalUrl:'https://www.youtube.com/@HappyAsianKidd'},
  {id:'TQawADeklpI', mapas:['dust2'], tipos:['smoke'], idioma:'en', nome:'Smokes para entrar na bomb B', original:'CS2 Smoke Entry Guide! WIN More Rounds with These Dust2 B-Site SMOKE Lineups!', canal:'Clutch Game', canalUrl:'https://www.youtube.com/@clutchgamestudios'},

  // Nuke
  {id:'6_WAimVYF0I', mapas:['nuke'], tipos:['smoke','molotov','flash','he'], idioma:'en', nome:'Granadas essenciais da Nuke', original:'Essential CS2 NUKE Nades Guide - MUST KNOW (2026)', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'wqD0QGfFYoc', mapas:['nuke'], tipos:['smoke','flash','molotov','he'], idioma:'en', nome:'Granadas da Nuke que tu precisa aprender', original:'Nuke Nades YOU MUST LEARN in CS2', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'wVhTqHR4RkA', mapas:['nuke'], tipos:['smoke'], idioma:'en', nome:'Smokes da área externa', original:'CS2 Nuke Outside Smokes', canal:'CS LAB', canalUrl:'https://www.youtube.com/@CS-LAB'},
  {id:'Ga8QI0s8ZPE', mapas:['nuke'], tipos:['smoke'], idioma:'en', nome:'Área externa com só duas smokes', original:'CS2 NUKE Outside smokes (only 2 needed) | CS2 afap', canal:'CS as fast as possible - FNScence', canalUrl:'https://www.youtube.com/@FNScence'},
  {id:'Sb9vNel_3n4', mapas:['nuke'], tipos:['smoke'], idioma:'en', nome:'Área externa direto da base TR', original:'How to Smoke Outside from T Spawn on Nuke | CS2', canal:'HardReset.Info', canalUrl:'https://www.youtube.com/@HardresetInfo'},

  // Ancient
  {id:'yKfqS1Lnufc', mapas:['ancient'], tipos:['smoke'], idioma:'pt', nome:'As melhores smokes da Ancient', original:'Aprenda as Melhores Smokes de Ancient (CS2 2025) – Guia Rápido e Atualizado', canal:'opurplee', canalUrl:'https://www.youtube.com/@opurpleeD'},
  {id:'NXTgB2AXWKw', mapas:['ancient'], tipos:['smoke','molotov','flash','he'], idioma:'en', nome:'Guia de granadas da Ancient', original:'CS2 ANCIENT NADE GUIDE - IMPORTANT SMOKES, MOLLYS, FLASHES AND GRENADES!', canal:'Reesy', canalUrl:'https://www.youtube.com/@Reesycs'},
  {id:'XxxZMQFLPak', mapas:['ancient'], tipos:['smoke'], idioma:'en', nome:'Smokes instantâneas do cotovelo', original:'ALL Ancient Instant Elbow Smokes in CS2 - NEW UPDATED LINEUPS', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'VPbEbpAg4iU', mapas:['ancient'], tipos:['smoke'], idioma:'en', nome:'Smokes instantâneas da janela', original:'ALL Ancient Instant Window Smokes in CS2 - NEW Updated Lineups', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'OUGp66K9IiY', mapas:['ancient'], tipos:['smoke'], idioma:'en', nome:'Guia de smokes da Ancient', original:'CS2 Ancient Smokes Guide | By TSM Lx', canal:'TSM', canalUrl:'https://www.youtube.com/@TSM'},

  // Anubis
  {id:'ZMzsbaTLptQ', mapas:['anubis'], tipos:['smoke','molotov','flash'], idioma:'en', nome:'Guia completo de granadas da Anubis', original:'The ONLY Anubis Utility Guide You’ll Ever Need (CS2) | Anubis Smokes CS2', canal:'Zenovi - Counter Strike 2 (CS2)', canalUrl:'https://www.youtube.com/@zenovics'},
  {id:'LRNkovDPEgw', mapas:['anubis'], tipos:['smoke'], idioma:'en', nome:'Todas as smokes da Anubis', original:'ALL CS2 Anubis Smokes You NEED to Know', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'YppqNLtB1Lw', mapas:['anubis'], tipos:['smoke'], idioma:'en', nome:'Smokes do lado TR em menos de 2 minutos', original:'CS2 Anubis - EVERY T-Side Smoke in UNDER 2 MINUTES!', canal:'CS Tactics', canalUrl:'https://www.youtube.com/@CS2Tactics'},
  {id:'hwmhUwg2IH4', mapas:['anubis'], tipos:['smoke'], idioma:'en', nome:'Smokes essenciais para a bomb B', original:'CS2 Anubis - Essential SMOKES for B SITE!', canal:'CS Tactics', canalUrl:'https://www.youtube.com/@CS2Tactics'},
  {id:'kyOukPH8BYg', mapas:['anubis'], tipos:['smoke'], idioma:'en', nome:'Smokes instantâneas do conector', original:'Every Anubis Instant CON Smokes in CS2 - NEW SPAWNS', canal:'Smirky', canalUrl:'https://www.youtube.com/@SmirkyCS'},

  // Cache
  {id:'5gbIC3igve8', mapas:['cache'], tipos:['smoke','flash','molotov','he'], idioma:'en', nome:'Guia completo de granadas da Cache', original:'CS2 Cache Nades You NEED to Know in 2026', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'eI6EnqTgi0E', mapas:['cache'], tipos:['smoke'], idioma:'en', nome:'Smokes da Cache para 2026', original:'CS2 Cache Smokes You Need to Know in 2026', canal:'NartOutHere', canalUrl:'https://www.youtube.com/@NartOutHere'},
  {id:'-W473dgroho', mapas:['cache'], tipos:['smoke'], idioma:'en', nome:'17 smokes de profissionais', original:'17 PRO CACHE SMOKES Every CS2 Player Should Know (2026)', canal:'REROVED', canalUrl:'https://www.youtube.com/@reroved.c'},
  {id:'vSfLVl-tvSA', mapas:['cache'], tipos:['smoke','molotov','flash'], idioma:'en', nome:'Granadas de profissionais no lado TR', original:'T Side Cache Util Guide (Pro lineups)', canal:'Dirt Schlurpy', canalUrl:'https://www.youtube.com/@DirtSchlurpy'},
  {id:'FbvrIRUOzM8', mapas:['cache'], tipos:['smoke','molotov','flash'], idioma:'en', nome:'Granadas essenciais do lado CT', original:'Essential Cache Utility: Smokes, Molotovs & Flashes for CT-Side | CS2 (2026)', canal:'Dream League Gaming', canalUrl:'https://www.youtube.com/@dreamleaguegamingg'},
  {id:'dRpt4ia8oUM', mapas:['cache'], tipos:['smoke'], idioma:'en', nome:'Smoke do meio, a mais fácil', original:'Cache CS2 Mid Smoke (Easiest Lineup)', canal:'S0muel', canalUrl:'https://www.youtube.com/@S0muelYT'},

  // Basico: treino e videos que valem para varios mapas
  {id:'4Sb3amlyil0', mapas:['basico'], tipos:[], idioma:'en', nome:'Como jogar granada pulando', original:'How To Do a Jump Throw in CS2 – Quick Guide', canal:'GuideHub', canalUrl:'https://www.youtube.com/@guidehub99'},
  {id:'CEQdexNnpsQ', mapas:['basico'], tipos:['smoke'], idioma:'en', nome:'Como treinar smokes vendo a trajetória', original:'How to Practice Smokes in CS2 – Grenade Camera Trajectory Guide', canal:'The Useful Stranger', canalUrl:'https://www.youtube.com/@TheUsefulStranger'},
  {id:'P5c9A-uksa4', mapas:['basico'], tipos:['flash'], idioma:'en', nome:'14 pop flashes para jogar sozinho', original:'RANK UP With These 14 SOLO Pop Flashes!', canal:'CS Tactics', canalUrl:'https://www.youtube.com/@CS2Tactics'},
  {id:'4gXJbaWW4IE', mapas:['basico'], tipos:['flash'], idioma:'en', nome:'5 pop flashes para cada mapa', original:'5 Self Pop Flashes For EVERY MAP in CS2', canal:'CS2 Kitchen', canalUrl:'https://www.youtube.com/@cs2kitchen'},
  {id:'h8QOWO7lp7E', mapas:['basico'], tipos:['molotov'], idioma:'en', nome:'Molotovs fáceis em todos os mapas', original:'CS2 - EASY Molotovs on EVERY MAP!', canal:'CS Tactics', canalUrl:'https://www.youtube.com/@CS2Tactics'},
  {id:'cc_QGNekPFU', mapas:['basico'], tipos:['molotov'], idioma:'en', nome:'As molotovs mais jogadas do CS2', original:"These are CS2's MOST THROWN Molotovs!", canal:'CS Tactics', canalUrl:'https://www.youtube.com/@CS2Tactics'},
  {id:'6wLOxfmIIg8', mapas:['basico','mirage','inferno','dust2','ancient'], tipos:['smoke','flash','molotov'], idioma:'en', nome:'Mais de 140 granadas para iniciantes', original:'140+ CS2 Nade Lineups (NOOB Guide)', canal:'Nasty Gaming', canalUrl:'https://www.youtube.com/@Nasty.Gaming1337'},

  // ---------- Mais aulas em portugues ----------
  {id:'pgqlkVrz0NE', idioma:'pt', nome:'As smokes mais fáceis da Mirage', original:'🔥 CS2 MIRAGE: As SMOKES MAIS FÁCEIS e ESSENCIAIS que PRECISAS SABER!', canal:'Idcfps_', canalUrl:'https://www.youtube.com/@Idcfps'},
  {id:'Kmhz5_MUSeI', idioma:'pt', nome:'Guia de smokes da Mirage', original:'Domine TODAS as SMOKES na Mirage - CS2 2025 Guia Completo!', canal:'DiasTerror', canalUrl:'https://www.youtube.com/@diasterror'},
  {id:'xY_UHlgm6DE', idioma:'pt', nome:'Como dominar o meio da Mirage', original:'COMO DOMINAR MEIO DA MIRAGE | CS2', canal:'MRD - CS2', canalUrl:'https://www.youtube.com/@MRDCS2'},
  {id:'fU1UrDTRHM4', idioma:'pt', nome:'28 smokes em vários mapas', original:'28 SMOKES que você PRECISA SABER no CS2', canal:'Giozerinha', canalUrl:'https://www.youtube.com/@giozerinha'},
  {id:'vD-L7wQap0Q', idioma:'pt', nome:'Todas as smokes TR da Inferno', original:'TODAS as Smokes TR da Inferno no CS2! Guia Completo 2026', canal:'Giltão Gamer', canalUrl:'https://www.youtube.com/@giltaogamer997'},
  {id:'R22t0panRBI', idioma:'pt', nome:'Smokes sem brecha no bomb B', original:'CS2 Inferno - Smokes SEM BRECHA no Bomb B', canal:'Atiloso', canalUrl:'https://www.youtube.com/@Atiloso96'},
  {id:'ZaZjUWGO2rE', idioma:'pt', nome:'Smoke da base CT na Inferno nova', original:'Como fazer a smoke base CT perfeita na nova atualização da Inferno #shorts #cs2 #cs2inferno', canal:'Ashzão', canalUrl:'https://www.youtube.com/@Ashmanux'},
  {id:'G7HJgaT_tZ8', idioma:'pt', nome:'Smoke da base CT, da banana', original:'COMO FAZER A NOVA SMOKE NA BASE CT DA BANANA #shorts #cs2 #cs2inferno', canal:'Ashzão', canalUrl:'https://www.youtube.com/@Ashmanux'},
  {id:'vrs8OsMqxXY', idioma:'pt', nome:'A smoke mais fácil do caixão', original:'A SMOKE MAIS FÁCIL PRA ISOLAR O CAIXÃO NA INFERNO #cs2 #shorts #cs2inferno', canal:'Ashzão', canalUrl:'https://www.youtube.com/@Ashmanux'},
  {id:'KIfE8u9FSxM', idioma:'pt', nome:'Smoke do caixão', original:'SMOKE Caixão da INFERNO do CS2 #cs2  #cs #dicas #cs2brasil #brasil #inferno #cs2dicas #smoke', canal:'PhoboSCS2', canalUrl:'https://www.youtube.com/@phoboscs2'},
  {id:'ZtMd8QHocuA', idioma:'pt', nome:'Granadas úteis da Nuke', original:'GRANADAS ÚTEIS na NUKE - Domine FLASHS, SMOKES e MOLOTOVS - Dicas CS2', canal:'CSR', canalUrl:'https://www.youtube.com/@CSRfps'},
  {id:'oTdUuhK_ITY', idioma:'pt', nome:'Smokes padrão da Nuke', original:'🔥💨 SMOKES PADRÃO NA NUKE (CS2) — DOMINE O MAPA COMO UM PRO! 💣🔫 | GUIA RÁPIDO 2025 🚀', canal:'Mayara Moura', canalUrl:'https://www.youtube.com/@Mayaravmouraa'},
  {id:'_7dClPVj1yA', idioma:'pt', nome:'Todas as smokes TR da Ancient', original:'🔥 TODAS AS SMOKES TR NA ANCIENT (CS2) – Guia Completo 2026', canal:'Giltão Gamer', canalUrl:'https://www.youtube.com/@giltaogamer997'},
  {id:'xKbTAIVTkS4', idioma:'pt', nome:'Janelão da Anubis, de cada respawn', original:'TODAS AS INSTANT SMOKES NO JANELÃO FEITAS DA BASE TR! (Anubis CS2) 💣', canal:'Fumaça Fina - CS2', canalUrl:'https://www.youtube.com/@fumacafinacs2'},
  {id:'I09XXpxtglc', idioma:'pt', nome:'Escadão da Anubis, da base CT', original:'TODAS AS INSTANT SMOKES NO ESCADÃO FEITAS DA BASE CT! (Anubis CS2) 💣', canal:'Fumaça Fina - CS2', canalUrl:'https://www.youtube.com/@fumacafinacs2'},
  {id:'cAtK5MHXakk', idioma:'pt', nome:'Execução no bomb A da Anubis', original:'A EXECUÇÃO PERFEITA NO BOMB A DA ANUBIS! Combo de Smokes + Molotov 💣 CS2', canal:'Fumaça Fina - CS2', canalUrl:'https://www.youtube.com/@fumacafinacs2'},
  {id:'M1alD-zuMeE', idioma:'pt', nome:'Smokes para entrar no A da Anubis', original:'SMOKES ESSENCIAIS PRA ENTRAR NO A DA ANUBIS #shorts #cs2 #cs2anubis', canal:'Ashzão', canalUrl:'https://www.youtube.com/@Ashmanux'},
  {id:'gJF0m31xQR8', idioma:'pt', nome:'Smokes dos bombs A e B da Anubis', original:'MELHORES SMOKES NA ANUBIS! BOMB A E B', canal:'IRMANDADE FPS', canalUrl:'https://www.youtube.com/@Irmandadefps25'},
  {id:'QkS5WeBR7JE', idioma:'pt', nome:'As smokes mais importantes da Cache', original:'Aprenda as Smokes MAIS IMPORTANTES da NOVA CACHE DO CS 2 em 10 minutos.', canal:'Cachorro1337', canalUrl:'https://www.youtube.com/@Cachorro1337'}
];
