import { Artwork, Mission, Quiz, Lesson } from "./types";


export const artworks: Artwork[] = [
  // Arte Rupestre e Origens
  {
    id: "arte-rupestre",
    title: "Pintura Rupestre",
    artist: "Nossos Antepassados",
    year: "Há milhares de anos",
    description: "Desenhos divertidos de animais e pessoas feitos nas paredes das cavernas usando terra vermelha e carvão!",
    imageUrl: "https://i.imgur.com/3eoSP4i.jpg",
    educationalContent: "Antes de existir papel ou lápis de cor, as pessoas das cavernas contavam suas histórias pintando na rocha! No Parque da Serra da Capivara, no Piauí, temos milhares dessas pinturas preciosas!",
    category: "origens",
    emoji: "🦌",
    color: "from-amber-600 to-orange-800"
  },
  {
    id: "origens-musica",
    title: "Sons da Natureza",
    artist: "Origens da Música",
    year: "Tempos Antigos",
    description: "Como os primeiros seres humanos criavam batidas com pedras, conchas e faziam flautas de bambu e sementes!",
    imageUrl: "https://i.imgur.com/vV5nwST.jpeg",
    educationalContent: "A música nasceu quando os humanos tentaram imitar o canto dos passarinhos, a chuva e as batidas do próprio coração batendo palmas e pés no chão!",
    category: "origens",
    emoji: "🥁",
    color: "from-emerald-500 to-teal-700"
  },
  // Tradições Brasileiras
  {
    id: "festa-boi",
    title: "Bumba Meu Boi",
    artist: "Festa e Teatro do Povo",
    year: "Tradição Popular",
    description: "Um boi dançarino que brilha no escuro, cercado por música alegre e personagens engraçados!",
    imageUrl: "https://i.imgur.com/JEUqht0.jpeg",
    educationalContent: "Essa festa conta a engraçada história de Catirina e Chico, e de um boi muito especial que ressuscita graças à pajelança e à força da comunidade!",
    category: "tradicoes",
    emoji: "🐂",
    color: "from-red-500 to-pink-600"
  },
  {
    id: "cavalo-marinho",
    title: "Cavalo Marinho",
    artist: "Tradição de Pernambuco",
    year: "Sotaque Nordestino",
    description: "Um teatro dançado na rua com dezenas de personagens mágicos, palhaços e animais encantados!",
    imageUrl: "https://i.imgur.com/8GWCXa5.png",
    educationalContent: "No Cavalo Marinho, as pessoas usam máscaras e chapéus brilhantes feitos de fitas coloridas enquanto dançam e recitam versos engraçados!",
    category: "tradicoes",
    emoji: "🐴",
    color: "from-blue-500 to-indigo-700"
  },
  {
    id: "caboclinhos",
    title: "Caboclinhos",
    artist: "Dança dos Guerreiros",
    year: "Pernambuco e Paraíba",
    description: "Crianças e adults dançam fantasiados de indígenas com cocares lindos ao ritmo rápido de flautas!",
    imageUrl: "https://i.imgur.com/zWzNhGH.jpeg",
    educationalContent: "A dança representa os povos indígenas que viviam nas matas brasileiras. Os dançarinos seguram arcos e flechas de madeira e fazem som de estalo no ritmo!",
    category: "tradicoes",
    emoji: "🏹",
    color: "from-lime-500 to-green-700"
  },
  {
    id: "coco-roda",
    title: "Coco de Roda",
    artist: "Brincadeira Cantada",
    year: "Tradição do Litoral",
    description: "Todo mundo de mãos dadas, batendo tamancos de madeira e cantando versos poéticos!",
    imageUrl: "https://i.imgur.com/3DynY2s.jpeg",
    educationalContent: "O Coco nasceu nas praias e campos do Nordeste, onde o povo cantava enquanto quebrava coco! O som do tamanco no chão do terreiro cria um ritmo hipnotizante!",
    category: "tradicoes",
    emoji: "🥥",
    color: "from-yellow-500 to-amber-700"
  },
  // Elementos da Arte
  {
    id: "artes-visuais-elementos",
    title: "Cores e Linhas",
    artist: "Segredos Visuais",
    year: "Tudo o que vemos",
    description: "Como usar linhas retas, curvas, pontos e cores quentes ou frias para criar desenhos mágicos!",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    educationalContent: "Os elementos visuais são as pecinhas que constroem nossa arte: o PONTO é a pecinha menor, a LINHA é um ponto andando, e as CORES transmitem nossos sentimentos!",
    category: "elementos",
    emoji: "🎨",
    color: "from-rose-500 to-purple-600"
  },
  {
    id: "teatro-elementos",
    title: "O Jogo do Faz de Conta",
    artist: "Elementos do Teatro",
    year: "Arte de Atuar",
    description: "Você pode ser o que quiser no teatro: um dinossauro, um mestre da cozinha ou um astronauta!",
    imageUrl: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=800",
    educationalContent: "O teatro precisa de três coisas mágicas: o ATOR (quem faz o papel), o PERSONAGEM (quem o ator finge ser) e a PLATEIA (quem assiste e aplaude!), além de luz e figurino!",
    category: "elementos",
    emoji: "🎭",
    color: "from-sky-500 to-blue-700"
  },
  {
    id: "danca-elementos",
    title: "O Corpo em Movimento",
    artist: "Elementos da Dança",
    year: "Ritmo da Vida",
    description: "Como nosso corpo usa o espaço ao redor, o tempo rápido ou lento e o peso para expressar sentimentos!",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800",
    educationalContent: "Dançar é desenhar com o próprio corpo no ar! Podemos fazer movimentos grandes como uma árvore no vento de tempestade, ou pequenos como uma formiguinha!",
    category: "elementos",
    emoji: "💃",
    color: "from-purple-500 to-fuchsia-700"
  },
  {
    id: "circo-magia",
    title: "A Lona Mágica",
    artist: "O Circo",
    year: "Alegria e Dança",
    description: "Palhaços, malabaristas com chaves e bolas coloridas, e acrobatas que parecem voar no céu!",
    imageUrl: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=800",
    educationalContent: "O circo é uma das artes mais antigas do mundo! Nos ensina sobre coragem, equilíbrio e como a risada pode aproximar as pessoas mais diferentes!",
    category: "elementos",
    emoji: "🎪",
    color: "from-orange-500 to-red-600"
  },
  {
    id: "arte-indigena",
    title: "Pinturas do Corpo e da Terra",
    artist: "Artes Indígenas",
    year: "Milinar",
    description: "Os grafismos geométricos incríveis criados por povos indígenas com tintas de plantas urucum e jenipapo!",
    imageUrl: "https://i.imgur.com/DML5Yfk.jpeg",
    educationalContent: "Os desenhos têm significados especiais: cada um representa animais da floresta, como a pele da jiboia, o carapaça do jabuti ou as garras da onça!",
    category: "elementos",
    emoji: "🏹",
    color: "from-emerald-600 to-lime-700"
  },
  // Personalidades de Destaque
  {
    id: "tarsila-amaral",
    title: "Abaporu",
    artist: "Tarsila do Amaral",
    year: "1928",
    description: "Um gigante amigável de pé enorme cochilando debaixo do sol quente e do lado de um cacto verde!",
    imageUrl: "https://i.imgur.com/M7lSaXM.jpg",
    educationalContent: "Tarsila amava as cores vivas como rosa, azul do céu e amarelo sol. Ela desenhou o Abaporu para representar as cores e a força do nosso lindo Brasil!",
    category: "obras",
    emoji: "🌻",
    color: "from-green-500 to-yellow-500",
    externalUrl: "https://artsandculture.google.com/asset/abaporu-tarsila-do-amaral/TQHAp-91XGmWhg?hl=en"
  },
  {
    id: "tarsila-monstros",
    title: "Os Monstros Amigos de Tarsila",
    artist: "Tarsila do Amaral",
    year: "1929",
    description: "Seres misteriosos e simpáticos da floresta desenhados por Tarsila em um cenário cheio de magia colorida!",
    imageUrl: "https://i.imgur.com/OGwgEyV.jpeg",
    educationalContent: "Tarsila adorava pintar monstros amigáveis baseados nas histórias de arrepiar e folclore brasileiro que as babás contavam para ela na fazenda!",
    category: "obras",
    emoji: "🦖",
    color: "from-yellow-400 to-emerald-600",
    externalUrl: "https://artsandculture.google.com/asset/the-cuca-tarsila-do-amaral/sQEbeCOtQ6U5bA"
  },
  {
    id: "candido-portinari",
    title: "Meninos Soltando Pipa",
    artist: "Cândido Portinari",
    year: "1903-1962",
    description: "Ele pintou as crianças de sua infância rindo, jogando futebol com bola de meia e soltando pipa!",
    imageUrl: "https://i.imgur.com/Ez71KL2.jpeg",
    educationalContent: "Portinari nasceu no interior de São Paulo em uma plantação de café. Ele adorava pintar os pés descalços dos meninos na terra roxa do Brasil!",
    category: "obras",
    emoji: "🪁",
    color: "from-blue-400 to-amber-600"
  },
  {
    id: "vincent-van-gogh",
    title: "Céu que Gira",
    artist: "Vincent van Gogh",
    year: "1853-1890",
    description: "Conhecido pelo quadro famoso 'A Noite Estrelada', onde o céu parece dançar e pulsar!",
    imageUrl: "https://i.imgur.com/V0qviLK.jpeg",
    educationalContent: "Vincent usava sua pincelada grossa para fazer o vento e o brilho das estrelas se mexerem na tela! Ele amava o amarelo forte dos girassóis!",
    category: "obras",
    emoji: "✨",
    color: "from-indigo-800 to-yellow-600",
    externalUrl: "https://artsandculture.google.com/asset/the-starry-night/bgEuwDxel93-Pg?hl=en"
  },
  {
    id: "leonardo-da-vinci",
    title: "O Sorriso Curioso",
    artist: "Leonardo da Vinci",
    year: "1452-1519",
    description: "O inventor e pintor que criou a Mona Lisa, aquela moça que parece sorrir de canto quando olhamos!",
    imageUrl: "https://i.imgur.com/hZuVkcg.jpg",
    educationalContent: "Leonardo era cientista, arquiteto e criador de protótipos de máquinas voadoras! Ele usava fumaça azul para dar profundidade aos fundos de suas pinturas.",
    category: "obras",
    emoji: "🦉",
    color: "from-amber-700 to-rose-700",
    externalUrl: "https://artsandculture.google.com/asset/portrait-of-lisa-gherardini-wife-of-francesco-del-giocondo-known-as-monna-lisa-la-gioconda-or-mona-lisa-1503-1519-leonardo-di-ser-piero-da-vinci-dit-l%C3%A9onard-de-vinci-1452-1519-paris-mus%C3%A9e-du-louvre/uQGZ28lYUJ3OGw?hl=en"
  },
  {
    id: "michelangelo",
    title: "Paredes Que Contam Histórias",
    artist: "Michelangelo Buonarroti",
    year: "1475-1564",
    description: "Ele pintou o teto inteiro de uma igreja gigante deitado de costas em um andaime de madeira!",
    imageUrl: "https://i.imgur.com/llErTdc.jpeg",
    educationalContent: "Michelangelo adorava esculpir mármore duro e dizia que apenas libertava os bonecos que já estavam presos dentro da pedra!",
    category: "obras",
    emoji: "🏛️",
    color: "from-stone-500 to-zinc-700"
  },
  {
    id: "frida-kahlo",
    title: "Natureza e Flores na Cabeça",
    artist: "Frida Kahlo",
    year: "1907-1954",
    description: "Uma maravilhosa pintora mexicana que decorava seu cabelo com flores e andava com macaquinhos!",
    imageUrl: "https://i.imgur.com/EqHzrZ1.jpeg",
    educationalContent: "Frida pintava retratos de si mesma para mostrar que, mesmo com dores no corpo, ela tinha asas na sua imaginação!",
    category: "obras",
    emoji: "🌺",
    color: "from-red-600 to-amber-500",
    externalUrl: "https://artsandculture.google.com/asset/sem-t%C3%ADtulo-autorretrato-com-colar-de-espinhos-e-beija-flor-frida-kahlo/MwHFAKi5c5lw2g?hl=pt-BR"
  },
  {
    id: "daiara-tukano-pers",
    title: "A Voz Indígena Moderna",
    artist: "Daiara Tukano",
    year: "Povo Ye'pá Mahsã",
    description: "Artista moderna, muralista e defensora dos animais e florestas através do grafismo sagrado!",
    imageUrl: "https://i.imgur.com/U1nys0q.jpeg",
    educationalContent: "Daiara fez grandes murais em prédios de São Paulo para que todas as pessoas da cidade pudessem lembrar e escutar o canto sagrado da floresta!",
    category: "obras",
    emoji: "🦜",
    color: "from-teal-600 to-green-600"
  },
  {
    id: "carolina-maria-jesus",
    title: "O Diário das Palavras de Ouro",
    artist: "Carolina Maria de Jesus",
    year: "1914-1977",
    description: "Uma moradora de favela que catava papel reciclável para comprar comida e escreveu o livro mais lindo do Brasil!",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    educationalContent: "Seu livro chama-se 'Quarto de Despejo'. Ela nos ensina que as palavras guardam nossos sonhos e que a leitura pode nos levar a realidades extraordinárias!",
    category: "obras",
    emoji: "📖",
    color: "from-pink-500 to-orange-500"
  },
  {
    id: "francina-ndimande",
    title: "Mural das Cores Gigantes",
    artist: "Francina Ndimande",
    year: "Tribo Ndebele - África",
    description: "Essa artista usava pincéis de penas de galinha para pintar fachadas inteiras de casas com triângulos!",
    imageUrl: "https://i.imgur.com/JWSr8Mu.jpeg",
    educationalContent: "A tradição Ndebele da África do Sul passa a pintura geométrica de mãe para filha. Suas casas parecem deliciosas barras de chocolate coloridas!",
    category: "obras",
    emoji: "🏘️",
    color: "from-purple-600 to-amber-500"
  }
];

export const initialMissions: Mission[] = [
  {
    id: "m-rupestre",
    title: "O Pincel de Barro",
    description: "Descubra como pintar usando terra vermelha molhada nas cavernas de antigamente!",
    artworkId: "arte-rupestre",
    rewardPoints: 100,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-sons-natureza",
    title: "Caçador de Sons",
    description: "Escute os pios e sopros no jogo dos Sons da Natureza!",
    artworkId: "origens-musica",
    rewardPoints: 120,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-boi",
    title: "Passinhos do Boizinho",
    description: "Imite o boi dançando na Festa do Bumba Meu Boi e ganhe estrelas!",
    artworkId: "festa-boi",
    rewardPoints: 120,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-cavalo-marinho",
    title: "Chapéu de Fitas",
    description: "Fale se galopar de máscara e fitas no Cavalo Marinho é bem divertido!",
    artworkId: "cavalo-marinho",
    rewardPoints: 110,
    type: "true_false",
    status: "available"
  },
  {
    id: "m-caboclinhos",
    title: "Eco das Flechas",
    description: "Será que você sabe estalar seu arco no ritmo das flautas dos Caboclinhos?",
    artworkId: "caboclinhos",
    rewardPoints: 130,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-coco-roda",
    title: "Batida do Tamanco",
    description: "Desembaralhe a frondosa fruta da palmeira que usamos no Coco de Roda!",
    artworkId: "coco-roda",
    rewardPoints: 115,
    type: "unscramble",
    status: "available"
  },
  {
    id: "m-cores-linhas",
    title: "Pincelando Sentimentos",
    description: "Brinque de criar e pintar uma linda tela abstrata de Cores e Linhas!",
    artworkId: "artes-visuais-elementos",
    rewardPoints: 140,
    type: "color_paint",
    status: "available"
  },
  {
    id: "m-teatro-faz-de-conta",
    title: "A Varinha do Ator",
    description: "Mostre o que você sabe no Verdadeiro ou Falso do Jogo do Faz de Conta!",
    artworkId: "teatro-elementos",
    rewardPoints: 120,
    type: "true_false",
    status: "available"
  },
  {
    id: "m-danca-corpo",
    title: "Estátua Animada!",
    description: "Toque nos pontos da Estátua para encontrar novas poses divertidas!",
    artworkId: "danca-elementos",
    rewardPoints: 110,
    type: "click_detail",
    status: "available"
  },
  {
    id: "m-lona-magica",
    title: "Equilíbrio do Palhaço",
    description: "Teste se você sabe rir e equilibrar as coisas sob a nossa Lona Mágica!",
    artworkId: "circo-magia",
    rewardPoints: 125,
    type: "true_false",
    status: "available"
  },
  {
    id: "m-pinturas-indigenas",
    title: "Segredos Geométricos",
    description: "Ligue os grafismos do corpo e da terra aos seus verdadeiros bichos correspondentes!",
    artworkId: "arte-indigena",
    rewardPoints: 135,
    type: "match_words",
    status: "available"
  },
  {
    id: "m-abaporu",
    title: "O Pé Gigante",
    description: "Encontre o cacto redondo e resolva o mistério do incrível Abaporu!",
    artworkId: "tarsila-amaral",
    rewardPoints: 150,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-tarsila-monstros",
    title: "Mistérios da Tarsila",
    description: "Desembaralhe o nome dos monstros divertidos da infância de Tarsila!",
    artworkId: "tarsila-monstros",
    rewardPoints: 140,
    type: "unscramble",
    status: "available"
  },
  {
    id: "m-pipas",
    title: "Cores ao Alvo",
    description: "Descubra quantas crianças estão voando pipas na maravilhosa obra de Portinari!",
    artworkId: "candido-portinari",
    rewardPoints: 150,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-van-gogh",
    title: "Espiral de Estrelas",
    description: "Desembaralhe as estrelas brilhantes no Céu que Gira de Van Gogh!",
    artworkId: "vincent-van-gogh",
    rewardPoints: 130,
    type: "unscramble",
    status: "available"
  },
  {
    id: "m-da-vinci",
    title: "Enigma da Mona Lisa",
    description: "Desvende detalhes engraçados sobre o Sorriso Curioso de Leonardo!",
    artworkId: "leonardo-da-vinci",
    rewardPoints: 120,
    type: "quiz",
    status: "available"
  },
  {
    id: "m-michelangelo",
    title: "Deitado no Andaime",
    description: "Complete a palavra misteriosa nas Paredes que Contam Histórias de Michelangelo!",
    artworkId: "michelangelo",
    rewardPoints: 130,
    type: "fill_blank",
    status: "available"
  },
  {
    id: "m-frida-flores",
    title: "Cabelo Florido",
    description: "Procure os macaquinhos brincalhões que estão escondidos no retrato da Frida!",
    artworkId: "frida-kahlo",
    rewardPoints: 140,
    type: "click_detail",
    status: "available"
  },
  {
    id: "m-daiara-voz",
    title: "Caminho do Grafismo",
    description: "Decida se o formoso mural de Daiara Tukano representa o canto sagrado da floresta!",
    artworkId: "daiara-tukano-pers",
    rewardPoints: 120,
    type: "true_false",
    status: "available"
  },
  {
    id: "m-carolina-diario",
    title: "Livro de Papel de Ouro",
    description: "Desembaralhe o diário genial da Carolina Maria de Jesus!",
    artworkId: "carolina-maria-jesus",
    rewardPoints: 140,
    type: "unscramble",
    status: "available"
  },
  {
    id: "m-francina-mural",
    title: "Mosaicos Ndebele",
    description: "Preencha as linhas e pinte as lindas fachadas das casas na África do Sul!",
    artworkId: "francina-ndimande",
    rewardPoints: 130,
    type: "color_paint",
    status: "available"
  }
];

export const quizzes: Quiz[] = [
  {
    id: "q-tarsila",
    title: "Super Desafio da Tarsila",
    artworkId: "tarsila-amaral",
    questions: [
      {
        question: "Qual o bicho gigante e fantástico que aparece do lado do homem em Abaporu?",
        options: ["Um dragão voador", "Um cacto dourado sob o sol", "Um gatinho listrado"],
        answer: 1
      },
      {
        question: "De que país era Tarsila do Amaral?",
        options: ["França", "Brasil", "Itália"],
        answer: 1
      },
      {
        question: "Qual cor Tarsila NÃO usou no fundo do Abaporu?",
        options: ["Azul celeste", "Amarelo sol", "Roxo escuro"],
        answer: 2
      }
    ]
  },
  {
    id: "q-boi",
    title: "Folia do Bumba Meu Boi",
    artworkId: "festa-boi",
    questions: [
      {
        question: "Na lenda brasileira, qual personagem deseja comer a língua do boi?",
        options: ["Dona Catirina", "O Capitão da mata", "Seu Francisco"],
        answer: 0
      },
      {
        question: "Como o Boizinho brilha nessa bela festa maranhense?",
        options: ["Com lanternas de pilha", "Com fitas brilhantes e miçangas", "Com fogo de verdade"],
        answer: 1
      }
    ]
  },
  {
    id: "q-rupestre",
    title: "Mistério das Cavernas",
    artworkId: "arte-rupestre",
    questions: [
      {
        question: "De onde vinham as tintas para fazer os desenhos nas paredes de pedra?",
        options: ["De canetinhas modernas", "De sementes, folhagens e terra colorida", "De lojas de construção"],
        answer: 1
      },
      {
        question: "Qual parque nacional no Piauí é famoso por esses desenhos mágicos do Brasil?",
        options: ["Serra da Capivara", "Praia do Forte", "Parque das Pipas"],
        answer: 0
      }
    ]
  }
];

export const lessons: Lesson[] = [
  {
    id: "l-teatro",
    title: "Teatro na Escola Quirino 🎭",
    description: "Venha descobrir como usar seu corpo, voz e imaginação no faz de conta!",
    steps: [
      {
        title: "1. O Corpo Expressivo",
        text: "Nosso corpo fala mais que as palavras! Tente fazer cara de surpreso, depois de assustado e por fim dê uma gargalhada bem alta!",
        emoji: "🤩"
      },
      {
        title: "2. O Objeto Mágico",
        text: "Pegue um lápis ou uma colher. Finja que ele é um microfone espacial, depois um telescópio ou até mesmo uma varinha de fada!",
        emoji: "🪄"
      },
      {
        title: "3. O Figurino Divertido",
        text: "Uma simples toalha ou chapéu pode transformar você em um rei majestoso, um super-herói protetor ou um pirata engraçado!",
        emoji: "🎩"
      }
    ]
  },
  {
    id: "l-danca",
    title: "Dança e Nossos Ritmos 💃🥁",
    description: "Aprenda sobre o Cavalo Marinho, o Coco de Roda e os sons que nos fazem girar!",
    steps: [
      {
        title: "1. Coco de Roda",
        text: "O coco de roda junta toda as crianças em um círculo! Damos dois passos para o lado e batemos os pés bem firme na terra batida!",
        emoji: "🥥"
      },
      {
        title: "2. Cavalo Marinho",
        text: "Dançamos fingindo cavalgar em um cavalo imaginário, girando e pulando com chapéus de fitas muito coloridas que voam ao vento!",
        emoji: "🐴"
      },
      {
        title: "3. Ritmo das Palmas",
        text: "A música nasce também de nossas palmas! Acompanhe o som da flauta batendo palmas no ritmo: fraco, fraco, FORTE!",
        emoji: "👏"
      }
    ]
  }
];
