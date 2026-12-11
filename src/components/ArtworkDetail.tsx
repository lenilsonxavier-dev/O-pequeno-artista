import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { artworks, initialMissions } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Play, CheckCircle2, Info, Sparkles, Smile, 
  HelpCircle, Heart, Award, ExternalLink, RotateCcw, Trash2, Palette, Check 
} from "lucide-react";
import ArtImage from "./ArtImage";
import PincelAudioButton from "./PincelAudioButton";
import { catalog, getArtworkSubject, getAudiosForArtwork, PINCEL_MAGICO_ICON, SUBJECT_META } from "../utils/quirinoAudio";

interface ArtworkDetailProps {
  completedMissions?: string[];
  onCompleteMission?: (missionId: string, points: number) => void;
  onAddPoints?: (pts: number) => void;
}

const CHALLENGE_QUESTIONS: { 
  [key: string]: { 
    question: string; 
    options: string[]; 
    answerIndex: number; 
    successMsg: string; 
    hint: string; 
  } 
} = {
  "m-rupestre": {
    question: "Como nossos antepassados faziam a maravilhosa tinta vermelha nas cavernas antigas?",
    options: [
      "🔴 Eles misturavam pó de terra vermelha triturada com água ou gordura de fruta!",
      "🎨 Eles compravam potinhos de tinta guache na mercearia!",
      "🥫 Eles usavam extrato de tomate com sal!"
    ],
    answerIndex: 0,
    successMsg: "Excelente, explorador! Nossos ancestrais usavam argila vermelha (óxido de ferro) misturada com água e resinas naturais para pintar histórias eternas! 🦌✨",
    hint: "Dica: Pense nos materiais naturais que existiam nas matas há milhares de anos!"
  },
  "m-sons-natureza": {
    question: "Qual o elemento da natureza que faz um assobio lindo nas copas das matas, ensinando os primeiros humanos a soprarem?",
    options: [
      "💨 O vento forte bagunçando as folhas e galhos do bambuzal!",
      "🦁 Um leão rugindo no meio do bosque",
      "📱 Um celular tocando despertador de manhã"
    ],
    answerIndex: 0,
    successMsg: "Magnífico, detetive de sons! O sopro do vento nas árvores e bambus inspirou as primeiras flautas de bambu e sementes! 🍃🎶",
    hint: "Dica: É transparente, invisível, mas mexe todas as folhas da floresta!"
  },
  "m-boi": {
    question: "Qual o principal bicho brilhante da famosa festa folclórica do Bumba Meu Boi que dança alegre com fitas coloridas?",
    options: [
      "🐱 Um gatinho muito fofo que ronrona",
      "🐂 Um Boi glorioso, decorado com luzes brilhantes, miçangas e fitas!",
      "🦄 Um unicórnio que voa nas nuvens"
    ],
    answerIndex: 1,
    successMsg: "Uhuuuu! O Boizinho brilha com fantasias de veludo cheias de miçangas, espelhinhos e purpurina, encantando a noite todinha! 🐂🌟",
    hint: "Dica: É o personagem que dá o nome para essa folia maranhense!"
  },
  "m-caboclinhos": {
    question: "De que material especial os dançarinos do Caboclinho fazem seus arcos com flechas para estalar no ritmo rápido das flautas?",
    options: [
      "🪵 De madeiras leves e finas esculpidas à mão!",
      "🧊 De cubos de gelo tirados da geladeira",
      "🍫 De barras de chocolate crocantes"
    ],
    answerIndex: 0,
    successMsg: "Sensacional! Eles usam preias de madeira super flexíveis para poder estalar rápido acompanhando as flautas e batidas aceleradas! 🏹🌾",
    hint: "Dica: É um material marrom que vem dos troncos de árvores da floresta!"
  },
  "m-abaporu": {
    question: "Que elemento de deserto verde e redondo fica bem do ladinho do homem de pé gigante no famoso quadro 'Abaporu'?",
    options: [
      "🎄 Um pinheirinho verde de Natal",
      "🌵 Um cacto redondo e espinhoso sob o Sol dourado!",
      "🥦 Um raminho de brócolis cozido"
    ],
    answerIndex: 1,
    successMsg: "Esplêndido! É um cacto mandacaru sob o céu azul e o sol em fatias, representando a força da vegetação do Nordeste brasileiro! 🌵🌻",
    hint: "Dica: É uma planta típica do Sertão que adora sol!"
  },
  "m-pipas": {
    question: "O que os meninos de pés descalços estão soltando alto no vento no famoso quadro de Cândido Portinari?",
    options: [
      "🪁 Pipas coloridas voando soltas no céu!",
      "✈️ Aviões de verdade",
      "🚁 Helicópteros barulhentos"
    ],
    answerIndex: 0,
    successMsg: "Sensacional! As pipas voam no céu da infância humilde pintada com muito amor por Portinari! 🪁🌾",
    hint: "Dica: Elas sobem com a ajuda de uma linha longa e do vento forte!"
  },
  "m-da-vinci": {
    question: "Por que o olhar e o sorriso da Mona Lisa chamam tanto a atenção quando olhamos fixamente para ela?",
    options: [
      "🧙‍♀️ Ela usa um super óculos de realidade virtual invisível",
      "🎨 Leonardo usou sombras de tintas bem suaves ('Sfumato') que fazem sua expressão parecer real!",
      "🥱 Ela estava com muito sono e quase bocejando"
    ],
    answerIndex: 1,
    successMsg: "Excelente! Da Vinci aplicou fumaças de tintas finíssimas nos cantos dos olhos e da boca para criar esse mistério fascinante! 👁️✨",
    hint: "Dica: É um truque genial de pintura usando sombras e fumaça!"
  }
};

const UNSCRAMBLE_DATA: Record<string, { answer: string; shuffled: string[]; hint: string; successMsg: string }> = {
  "m-coco-roda": {
    answer: "COCO",
    shuffled: ["O", "C", "O", "C"],
    hint: "Dica: Redondo, marrom por fora, água doce dentro, vindo do coqueiro!",
    successMsg: "Parabéns, Pequeno Brincante! Você formou COCO! No coco de roda, os tamancos cantam imitando a quebra do coco na praia! 🥥🌴"
  },
  "m-tarsila-monstros": {
    answer: "CUCA",
    shuffled: ["U", "C", "A", "C"],
    hint: "Dica: O jacaré verde das histórias infantis mais famosas do Brasil pintado por Tarsila!",
    successMsg: "Arrasou! Você formou CUCA! Ela é um mostrinho muito fofo que Tarsila pintou para nos ensinar sobre nossas lendas! 🦖✨"
  },
  "m-van-gogh": {
    answer: "ESTRELA",
    shuffled: ["E", "T", "S", "L", "A", "R", "E"],
    hint: "Dica: Coisas brilhantes amarelas que piscam alto no céu à noite!",
    successMsg: "Incrível! Você formou ESTRELA! O céu de Vincent gura e dança cheio de espirais de luz brilhante! 🌟🌌"
  },
  "m-carolina-diario": {
    answer: "DIARIO",
    shuffled: ["A", "I", "O", "D", "R", "I"],
    hint: "Dica: Caderno precioso onde escrevemos tudo que acontece em nossa vidinha!",
    successMsg: "Fantástico, escritor! Você formou DIÁRIO! Carolina Maria de Jesus catava papéis e escrevia em seus diários lindos segredos da vida! 📖✍️"
  }
};

const TRUE_FALSE_DATA: Record<string, { statement: string; answer: boolean; successMsg: string; failMsg: string }> = {
  "m-cavalo-marinho": {
    statement: "No Cavalo Marinho, o dançarino carnavalesco usa um enorme chapéu enfeitado de fitas coloridas que voam ao vento enquanto ele recita poesias rítmicas!",
    answer: true,
    successMsg: "Perfeito! É Verdadeiro! O chapéu de fitas coloridas brilha e balança na maior festa de teatro folclórico de rua do país! 🐴🌈",
    failMsg: "Quase! O Cavalo Marinho usa sim esses incríveis e gigantescos chapéus de fitas de cetim coloridas no Nordeste!"
  },
  "m-teatro-faz-de-conta": {
    statement: "Para podermos brincar de teatro e fingir ser um pirata ou um dinossauro, precisamos comprar figurinos caros de lojas de grife em São Paulo, senão a peça não vale de nada!",
    answer: false,
    successMsg: "Muito bem! É Falso! No teatro e no faz de conta, um simples pedaço de pano vira capa de mago e a nossa mente cria o cenário mais belo! 🎭🧸",
    failMsg: "Lembre-se: com imaginação pura e amor, qualquer papelão ou lençol velho vira uma armadura espacial brilhante de astronauta!"
  },
  "m-lona-magica": {
    statement: "Os palhaços, acrobatas e malabaristas do circo realizam suas piruetas fantásticas no ar nos ensinando sobre coragem, equilíbrio e como a persistência realiza sonhos!",
    answer: true,
    successMsg: "Exato! É Verdadeiro! O circo é a união da graça, da gargalhada e de treinos incríveis feitos por amor à alegria das pessoas! 🎪🎈",
    failMsg: "Ah! Os artistas de circo começam a praticar desde pequenos para mostrar equilíbrio e arrancar lindos sorrisos!"
  },
  "m-daiara-voz": {
    statement: "Os murais de Daiara Tukano, pintados do tamanho de prédios gigantes nas grandes capitais, servem apenas para sujar e não têm nenhum significado sobre a preservação indígena brasileira.",
    answer: false,
    successMsg: "É isso aí! É Falso! Os murais mostram toda a beleza e os mistérios dos povos indígenas, enchendo de cor e vida as selvas de pedra das cidades! 🦜🌲",
    failMsg: "Que pena! Os murais gigantescos de Daiara trazem mensagens maravilhosas sobre a preservação e valorização da cultura e floresta indígena!"
  }
};

const MATCH_DATA: Record<string, { pairs: { emoji: string; word: string }[]; successMsg: string }> = {
  "m-pinturas-indigenas": {
    pairs: [
      { emoji: "🐆", word: "Pele da Onça" },
      { emoji: "🐢", word: "Casco do Jabuti" },
      { emoji: "🐍", word: "Desenho da Jiboia" }
    ],
    successMsg: "Fascinante! Você ligou todos os grafismos indígenas aos animais correspondentes na floresta! Eles pintam a pele inspirados na natureza sagrada! 🐆🐢🌿"
  }
};

const PAINT_PATTERNS: Record<string, { blocks: string[]; title: string; hint: string }> = {
  "m-cores-linhas": {
    blocks: ["🔴 Círculo das Ideias", "🔵 Linha Espiral Dinâmica", "🟢 Ponto de Conexão", "🟡 Ondas Sentidas", "🟣 Fundo da Imaginação", "🟠 Moldura das Estrelas"],
    title: "Seu Painel Abstrato Gigante",
    hint: "Pressione as latas de tinta abaixo para selecionar a sua cor desejada, depois toque nos blocos acima para colorir tudo do seu jeito!"
  },
  "m-francina-mural": {
    blocks: ["🔴 Grande Triângulo Ndebele", "🔵 Quadrado Central", "🟢 Faixa da Entrada", "🟡 Janela Geométrica", "🟣 Muro de Penas", "🟠 Corrimão de Chocolate"],
    title: "Sua Casa Colorida na Tradição Ndebele",
    hint: "Francina pintava as paredes com penas de galinha! Escolha cores vibrantes abaixo e deixe o mosaico majestoso!"
  }
};

const CLICK_DETAILS_DATA: Record<string, { spots: { name: string; emoji: string }[]; hint: string; successMsg: string }> = {
  "m-danca-corpo": {
    spots: [
      { name: "Pés Saltitantes (Foco no Ritmo)", emoji: "👣" },
      { name: "Mãos no Espaço (Sintonia da Coreografia)", emoji: "🙌" },
      { name: "Cabeça Altiva (Equilíbrio e Postura)", emoji: "🧠" }
    ],
    hint: "Encontre os 3 segredos em movimento que estão piscando de luz pelo palco de dança!",
    successMsg: "Viva! Você ativou as principais partes do corpo no espaço! Agora o pequeno dançarino pode flutuar de alegria! 💃👣"
  },
  "m-frida-flores": {
    spots: [
      { name: "Macaquinho de Estimação Brincalhão", emoji: "🐒" },
      { name: "Flor de Hibisco Vermelha no Cabelo", emoji: "🌺" },
      { name: "Cacto Lindo do Jardim Mexicano", emoji: "🌵" }
    ],
    hint: "Encontre os 3 tesouros tropicais de Frida escondidos na mata selvagem!",
    successMsg: "Parabéns, explorador! Descobrimos o macaquinho, os cactos e os ornamentos que Frida Kahlo carregava no coração e na tela! 🌺🐒"
  }
};

const FILL_BLANK_DATA: Record<string, { sentence: string; options: string[]; answerIndex: number; successMsg: string; hint: string }> = {
  "m-michelangelo": {
    sentence: "Michelangelo pintou o teto inteiro deitado de costas em cima de um ________ de madeira construído nas alturas!",
    options: ["✈️ Avião de brinquedo", "🪵 Andaime gigante", "⛰️ Pico de montanha gelada"],
    answerIndex: 1,
    hint: "Dica: É uma estrutura que os construtores montam para alcançar as partes mais altas de uma parede!",
    successMsg: "Esplêndido! Ele passou quatro anos inteiros deitado de costas em cima de andaimes de madeira para terminar suas belas imagens! 🏛️🎨"
  }
};

const ARTIST_BIOGRAPHIES: Record<string, {
  whoWas: string;
  birthYear: string;
  deathYear: string;
  mainWorks: string;
  contributions: string;
}> = {
  "arte-rupestre": {
    whoWas: "Representa a arte de nossos antepassados pré-históricos que habitavam o território brasileiro há milhares de anos, vivendo integrados com a abundante natureza e animais.",
    birthYear: "Há mais de 12.000 anos!",
    deathYear: "Suas ricas heranças, inscrições e gravuras em pedras duram até hoje.",
    mainWorks: "Pinturas de animais selvagens (veados, onças), cenas de rituais, ricas danças coletivas e marcas de mãos humanas em cavernas.",
    contributions: "Criaram as primeiríssimas formas de comunicação visual do nosso território e preservaram a história antiga de nossa fauna e rituais sagrados."
  },
  "origens-musica": {
    whoWas: "Nasceu nas primeiras comunidades e tribos humanas originárias, que encontraram no próprio corpo e na floresta a fonte de todo ritmo primitivo.",
    birthYear: "No início da humanidade",
    deathYear: "Sua herança e centelha musical inspiram todos os ritmos modernos de hoje!",
    mainWorks: "Sons de palmas corporais rítmicas, flautas manuais feitas de canas de bambu, maracás rústicos de sementes e tambores de verdade feitos de troncos.",
    contributions: "Desenvolveram o senso de melodia, acompanhamento de ritmo e ritos rítmicos inspirados inteiramente pelos assobios dos ventos e sons de animais."
  },
  "festa-boi": {
    whoWas: "Uma festa e teatro popular criados por comunidades do Nordeste e Norte brasileiro para festejar a lenda mágica da ressurreição do boi.",
    birthYear: "Meados do Século XVIII (aproximadamente na década de 1750)",
    deathYear: "Continua enchendo as ruas de alegria no Maranhão, Amazonas e outros estados brasileiros!",
    mainWorks: "O glorioso Auto de Bumba Meu Boi, Festividades de São João, cantorias maranhenses e o Festival de Parintins.",
    contributions: "Fundiu teatro popular de rua, dança enérgica, ricas músicas e artesanato de miçangas em uma única celebração vibrante criada pelas comunidades negras e indígenas."
  },
  "cavalo-marinho": {
    whoWas: "Brincantes tradicionais da Zona da Mata de Pernambuco e Paraíba que realizam um teatro de rua dançado super dinâmico e brincalhão.",
    birthYear: "Surgiu durante os anos de colonização nas terras de cana-de-açúcar nordestinas",
    deathYear: "É celebrado intensamente nos fins de ano e de reisados populares até hoje!",
    mainWorks: "Apresentações com mais de 70 personagens mascarados, danças com saltos, toadas de viola e loas de poesia de improviso.",
    contributions: "Preservaram o uso das ricas máscaras folclóricas de folhas, couro e panos de chita, a poesia em décimas cantadas e sapateados sobre dezenas de de tamancos."
  },
  "caboclinhos": {
    whoWas: "Dançarinos populares tradicionais do Caboclinho, que homenageiam os povos indígenas pioneiros do Brasil com muita agilidade corporal e disciplina.",
    birthYear: "Documentado desde o longínquo ano de 1584 em Pernambuco!",
    deathYear: "Continua enchendo as ruas brasileiras de ritmos velozes e energia contagiante!",
    mainWorks: "Cortejos de Caboclinho no Carnaval, danças com flechas de madeira e coreografias como o Guerra e o Perré.",
    contributions: "Presta um valioso tributo às memórias e resistências dos indígenas brasileiros com saltos ágeis e forte percussão cadenciada de arcos floridos."
  },
  "coco-roda": {
    whoWas: "Comunidades tradicionais de trabalhadores do Nordeste que inventaram a batida do Coco para celebrar as colheitas ou as festas do terreiro da fazenda.",
    birthYear: "Finais do século XVII (anos 1600s)",
    deathYear: "Continua vivo em lindas e rítmicas rodas tradicionais de coco por todo o litoral de Alagoas, Paraíba e Pernambuco!",
    mainWorks: "Sons de Coco de Ganzá, canções de Coco de Praia, poemas de Coco de Embolada e ritmos de terreiro acelerados.",
    contributions: "Trouxe o tamancado rítmico que batia e compactava os pisos de barro das casas coloniais, transformando um trabalho duro em festa de sapateado poética."
  },
  "artes-visuais-elementos": {
    whoWas: "Os elementos visuais básicos e mágicos: o Ponto que se move virando Linha, que se conecta virando Forma de cor e cria todo o desenho.",
    birthYear: "Sempre existiram na percepção humana!",
    deathYear: "Estarão presentes em todos os futuros traçados de nossos pequenos artistas!",
    mainWorks: "Quadros de artes famosas, esculturas de mármore e gesso, pinturas rupestres cavernosas e grafites coloridos urbanos.",
    contributions: "Forneceram as ferramentas fundamentais com as quais qualquer pessoa pode desenhar ideias e sentimentos de forma harmônica."
  },
  "teatro-elementos": {
    whoWas: "A arte do faz de conta cênico! A união indispensável entre o Ator, o Personagem fingido, o Texto da história, a Luz e a Plateia.",
    birthYear: "Grécia de mais de 2.500 anos atrás, acompanhando ritos sagrados antigos!",
    deathYear: "Renasce em cada palco e nas brincadeiras infantis de todo dia com sorrisos!",
    mainWorks: "Peças teatrais clássicas, comédias e dramas da história, dramaturgias de rua e encenações circenses.",
    contributions: "Permite que a humanidade se coloque no lugar do outro através da interpretação dramática, estimulando a imaginação e a empatia cênica."
  },
  "danca-elementos": {
    whoWas: "O próprio corpo humano expressando-se no Espaço físico ao redor, com o Tempo dinâmico rápido ou lento e o Peso da gravidade.",
    birthYear: "Desde que os primeiros humanos se juntaram em rodas nas cavernas antigas",
    deathYear: "Continua viva em cada coreografia de frevo, ballet, capoeira e festejos juninos!",
    mainWorks: "Espetáculos de ballet clássico e contemporâneo, ritmos folclóricos regionais de terra e passos espontâneos livres.",
    contributions: "Criou a linguagem expressiva do corpo em movimento, permitindo contar histórias de sentimentos profundos sem precisar de palavras."
  },
  "circo-magia": {
    whoWas: "Famílias de artistas nômades que viajam pelo mundo todo levando alegria de palhaçaria, acrobacias monumentais e malabarismo sob lonas suspensas.",
    birthYear: "Antiguidade remota (forte presença nas dinastias da China clássica e arenas populares de Roma)",
    deathYear: "Continua viajando e gerando lindos sorrisos em vilas e cidades mundiais!",
    mainWorks: "Shows de trapézio de voar, acrobacias em argolas brilhantes, palhaçadas clássicas tradicionais e equilíbrio estonteante.",
    contributions: "Teceu uma fantástica herança de disciplina corporal, coragem física, gargalhadas infantis e democratizou o acesso à arte itinerante."
  },
  "arte-indigena": {
    whoWas: "A identidade visual e ritos estéticos tradicionais passados de geração em geração pelas centenas de povos e etnias indígenas nativas de nosso Brasil.",
    birthYear: "Muito antes do ano de 1500 (raízes nativas ancestrais brasileiras)",
    deathYear: "Permanecem mais vivas e floridas do que nunca em aldeias e exposições de arte contemporânea!",
    mainWorks: "Pinturas no corpo geométricas com jenipapo e urucum, vasos sagrados trabalhados de argila e tapeçarias raras de penas.",
    contributions: "Codificaram profundas cosmologias da floresta em formas simétricas magníficas, ensinando respeito estético e conexão espiritual de equilíbrio com a natureza."
  },
  "tarsila-amaral": {
    whoWas: "Tarsila do Amaral, a grandiosa poetisa das cores brasileiras que revolucionou nossa arte nacional com formas geométricas gigantes e cenários tropicais.",
    birthYear: "1886, em Capivari - SP",
    deathYear: "1973, em São Paulo - SP",
    mainWorks: "As icônicas pinturas brasileiras 'Abaporu' (1928), 'A Cuca' (1924), 'Operários' (1933) e 'Urutu' (1928).",
    contributions: "Inaugurou o movimento modernista nacional antropofágico, valorizando as cores do céu e da terra brasileira, caipiras e as lendas folclóricas do povo."
  },
  "tarsila-monstros": {
    whoWas: "Tarsila do Amaral, brilhante pintora modernista que usou traços e cores fortes para retratar as lendárias e fofas criaturas do folclore brasileiro.",
    birthYear: "1886, em Capivari - SP",
    deathYear: "1973, em São Paulo - SP",
    mainWorks: "As fantásticas pinturas de folclore 'A Cuca' (1924), 'O Touro' (1928) e 'A Floresta' (1929).",
    contributions: "Valorizou o rico folclore infantil brasileiro através de trações modernos, provando que monstros das histórias populares africanas e brasileiras podem ser amigáveis e graciosos."
  },
  "candido-portinari": {
    whoWas: "Cândido Portinari, o mestre caipira brasileiro que pintou a alma de nossas cidades de interior, as plantações de café e as brincadeiras rurais de pipas e futebol.",
    birthYear: "1903, em Brodowski - SP",
    deathYear: "1962, no Rio de Janeiro - RJ",
    mainWorks: "As famosas obras 'Meninos Soltando Pipas' (1947), os afrescos monumentais da paz de 'Guerra e Paz' instalados na ONU e 'Mestiço' (1934).",
    contributions: "Elevou o trabalhador do campo e as crianças mais simples ao ponto mais alto da arte mundial, capturando a ternura brasileira com pinceladas doces e realistas."
  },
  "vincent-van-gogh": {
    whoWas: "Vincent van Gogh, lendário mestre holandês do pós-impressionismo que usava pinceladas enérgicas e cores vibrantes para demonstrar todas as suas sensações.",
    birthYear: "1853, em Zundert - Holanda",
    deathYear: "1890, em Auvers-sur-Oise - França",
    mainWorks: "'A Noite Estrelada' (1889), a série de quadros 'Girassóis' (1888) e o quadro de seu próprio cubículo 'Quarto em Arles' (1888).",
    contributions: "Iniciou o expressionismo inovador ao provar que a pintura deve espelhar com fervor o sentimento do coração, tornando-se um dos pintores mais amados de todos os tempos."
  },
  "leonardo-da-vinci": {
    whoWas: "Leonardo da Vinci, o absoluto gênio renascentista italiano que dominou a pintura, anatomia humana, engenharia e criou dezenas de invenções voadoras.",
    birthYear: "1452, em Anchiano - Itália",
    deathYear: "1519, em Amboise - França",
    mainWorks: "As obras mais famosas da civilização 'Mona Lisa' (1503), 'A Última Ceia' (1498) e o desenho geométrico do 'O Homem Vitruviano' (1490).",
    contributions: "Aperfeiçoou o Sfumato (transição sutil de cores místicas que simulam uma fumaça de neblina invisível) e integrou a ciência da luz às belezas da tela."
  },
  "michelangelo": {
    whoWas: "Michelangelo Buonarroti, um dos diores mestres criadores da escultura e afrescos italianos, que esculpia mármores gigantescos dizendo libertar o boneco preso.",
    birthYear: "1475, em Caprese - Itália",
    deathYear: "1564, em Roma - Itália",
    mainWorks: "Os afrescos monumentais sob o teto da Capela Sistina (1512), a escultura de mármore colossal 'Davi' (1504) e a comovente 'Pietà' (1499).",
    contributions: "Dobrou a representação anatômica humana na escultura e pintura em paredes com uma grandiosidade de músculos e movimentos teatrais que inspiram a arte até hoje."
  },
  "frida-kahlo": {
    whoWas: "Frida Kahlo, a emblemática e corajosa criadora mexicana que usou a pintura como asa e cura, gerando dezenas de ricos retratos repletos de folclores de sua pátria.",
    birthYear: "1907, em Coyoacán - México",
    deathYear: "1954, em Coyoacán - México",
    mainWorks: "'Autorretrato com Colar de Espinhos e Beija-flor' (1940), 'As Duas Fridas' (1939) e 'Viva a Vida, Melancias' (1954).",
    contributions: "Tornou-se ícone mundial de resiliência e autoexpressão sincera, mostrando que a imaginação é livre para quebrar qualquer limitação de saúde do próprio corpo."
  },
  "daiara-tukano-pers": {
    whoWas: "Daiara Tukano (do clã Ye'pá Mahsã), influente artista visual contemporânea, educadora de rituais, muralista de prédios imensos e defensora dos direitos indígenas do Brasil.",
    birthYear: "1982, em São Paulo - SP",
    deathYear: "Continua espalhando cores, sabedorias e lutas indígenas ativamente pelo mundo com sua brilhante arte de murais!",
    mainWorks: "O imenso mural urbano 'Selva Mãe do Rio Foice' (em Belo Horizonte), oficinas de cultura e painéis na alta cúpula nacional e internacional.",
    contributions: "Trouxe o grafismo corporal sagrado e cantos indígenas de cura para o topo dos prédios das grandes cidades, ecoando as lutas pela floresta."
  },
  "carolina-maria-jesus": {
    whoWas: "Carolina Maria de Jesus, uma das escritoras rurais de periferia mais marcantes do Brasil, que de catadora de papel ergueu palavras dignas em diários realistas.",
    birthYear: "1914, em Sacramento - MG",
    deathYear: "1977, em São Paulo - SP",
    mainWorks: "O aclamado livro em diário 'Quarto de Despejo: Diário de uma Favelada' (1960) e a obra 'Pedaços da Fome' (1963).",
    contributions: "Registrou com simplicidade rítmica e realismo contundente as dores e alegrias de sua favela em cadernos achados no lixo, inspirando o poder libertador da palavra autoral."
  },
  "francina-ndimande": {
    whoWas: "Francina Ndimande, virtuosa matriarca tradicional sul-africana do clã Ndebele que se tornou internacionalmente famosa por suas simetrias geométricas pintadas nas paredes externas de casas.",
    birthYear: "1940, na África do Sul",
    deathYear: "2013, na África do Sul",
    mainWorks: "Pinturas de fachadas multicoloridas residenciais tradicionais Ndebele e representações geométricas de sua tribo expostas em museus mundiais.",
    contributions: "Expandiu a técnica tradicional feminina Ndebele (pintar listras e triângulos perfeitos usando penas de pato ou galinha) para novas telas e museus cosmopolitas pelo mundo."
  }
};

export default function ArtworkDetail({ completedMissions = [], onCompleteMission, onAddPoints }: ArtworkDetailProps) {
  const { id } = useParams();
  const artwork = artworks.find(a => a.id === id);
  const artworkMissions = initialMissions.filter(m => m.artworkId === id);
  
  const [activeTab, setActiveTab] = useState<'info' | 'missions' | 'chat'>('info');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [userInput, setUserInput] = useState("");

  // States for active playing mission
  const [selectedMission, setSelectedMission] = useState<any | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [challengeFeedback, setChallengeFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [heartsCount, setHeartsCount] = useState(3);

  // States for gamified types
  // 1. Unscramble state
  const [unscrambleLetters, setUnscrambleLetters] = useState<string[]>([]);
  const [unscrambleSelected, setUnscrambleSelected] = useState<number[]>([]); // indices of clicked letters
  
  // 2. Match words state
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({}); // emoji to word
  
  // 3. Color paint state
  const [chosenBrushColor, setChosenBrushColor] = useState<string>("bg-red-500 text-white");
  const [paintedGrid, setPaintedGrid] = useState<string[]>(Array(6).fill("bg-gray-150 border-gray-300 text-gray-500"));
  
  // 4. Click detail state
  const [revealedDetails, setRevealedDetails] = useState<number[]>([]);
  
  // 5. Fill blank state
  const [selectedBlankOption, setSelectedBlankOption] = useState<number | null>(null);

  const biography = (artwork && ARTIST_BIOGRAPHIES[artwork.id]) || {
    whoWas: artwork ? `Uma maravilhosa expressão artística criada com muito carinho e tradição por ${artwork.artist}.` : "",
    birthYear: artwork ? artwork.year : "Tradição milenar ou criação única",
    deathYear: "Permanece viva encantando a todos!",
    mainWorks: artwork ? artwork.title : "",
    contributions: artwork ? artwork.educationalContent : ""
  };

  const handleBioQuestion = (type: 'whoWas' | 'birthYear' | 'deathYear' | 'mainWorks' | 'contributions') => {
    if (!artwork) return;
    let qText = "";
    let ansText = "";
    switch(type) {
      case 'whoWas':
        qText = `Quem foi ${artwork.artist}? 👤`;
        ansText = biography.whoWas;
        break;
      case 'birthYear':
        qText = `Quando nasceu ${artwork.artist}? 📅`;
        ansText = `${artwork.artist} nasceu em: ${biography.birthYear}.`;
        break;
      case 'deathYear':
        qText = `Qual o ano de falecimento? ✝️`;
        ansText = `O ano de falecimento de ${artwork.artist} foi: ${biography.deathYear}`;
        break;
      case 'mainWorks':
        qText = `Quais são as principais obras de ${artwork.artist}? 🎨`;
        ansText = `Dentre suas principais criações, destacam-se: ${biography.mainWorks}`;
        break;
      case 'contributions':
        qText = `Quais foram suas contribuições para a Arte? 🌍`;
        ansText = biography.contributions;
        break;
    }
    
    setChatMessages(prev => [
      ...prev, 
      { role: 'user', content: qText }, 
      { role: 'assistant', content: ansText }
    ]);
  };

  const handleSendMessage = () => {
    if (!userInput.trim() || !artwork) return;
    
    const lowerInput = userInput.toLowerCase();
    let responseText = "";
    
    if (lowerInput.includes("quem") || lowerInput.includes("autor") || lowerInput.includes("artista")) {
      responseText = biography.whoWas;
    } else if (lowerInput.includes("nasceu") || lowerInput.includes("nascimento") || lowerInput.includes("nasc ")) {
      responseText = `${artwork.artist} nasceu em: ${biography.birthYear}.`;
    } else if (lowerInput.includes("faleceu") || lowerInput.includes("falecimento") || lowerInput.includes("morte") || lowerInput.includes("morreu")) {
      responseText = `O ano de falecimento de ${artwork.artist} foi: ${biography.deathYear}`;
    } else if (lowerInput.includes("obras") || lowerInput.includes("quadros") || lowerInput.includes("principais") || lowerInput.includes("pintou")) {
      responseText = `As principais obras de ${artwork.artist} incluem: ${biography.mainWorks}`;
    } else if (lowerInput.includes("contribui") || lowerInput.includes("importante") || lowerInput.includes("fazer") || lowerInput.includes("ajudou")) {
      responseText = biography.contributions;
    } else if (lowerInput.includes("oi") || lowerInput.includes("olá") || lowerInput.includes("ola")) {
      responseText = `Oláaa, Artista! Sou a obra "${artwork.title}". Estou super feliz de conversar sobre a história de ${artwork.artist} com você! Escolha uma pergunta rápida nos botões ou digite abaixo! 🥳🎨`;
    } else {
      responseText = `Oi, Artista! Que pergunta excelente. Eu conheço tudo sobre a herança artística de ${artwork.artist}! Pergunte sobre quem ele(a) foi, nascimento, falecimento, principais obras ou contribuições por aqui ou clicando nos botões de atalho mágicos! 🌟🎨`;
    }
    
    setChatMessages(prev => [
      ...prev, 
      { role: 'user', content: userInput }, 
      { role: 'assistant', content: responseText }
    ]);
    setUserInput("");
  };

  const startMission = (mission: typeof initialMissions[0]) => {
    setSelectedMission(mission);
    setSelectedAnswer(null);
    setChallengeFeedback(null);
    setHeartsCount(3);

    // Reset all sub-game states
    // A. Unscramble
    if (mission.type === "unscramble") {
      const uData = UNSCRAMBLE_DATA[mission.id];
      if (uData) {
        setUnscrambleLetters(uData.shuffled);
      } else {
        setUnscrambleLetters(["A", "R", "T", "E"]);
      }
      setUnscrambleSelected([]);
    }

    // B. Match
    setSelectedEmoji(null);
    setMatchedPairs({});

    // C. Paint
    setChosenBrushColor("bg-red-500 text-white");
    setPaintedGrid(Array(6).fill("bg-gray-100 border-dashed text-gray-400"));

    // D. Click
    setRevealedDetails([]);

    // E. Fill blank
    setSelectedBlankOption(null);
  };

  const checkAnswer = (optionIdx: number) => {
    if (!selectedMission) return;
    setSelectedAnswer(optionIdx);
    
    const questionData = CHALLENGE_QUESTIONS[selectedMission.id];
    if (!questionData) {
      setChallengeFeedback({
        isCorrect: true,
        message: "Perfeito! Você desvendou o segredo com muita inteligência! 🌟✨"
      });
      if (onCompleteMission) {
        onCompleteMission(selectedMission.id, selectedMission.rewardPoints);
      }
      return;
    }

    if (optionIdx === questionData.answerIndex) {
      setChallengeFeedback({
        isCorrect: true,
        message: questionData.successMsg
      });
      if (onCompleteMission) {
        onCompleteMission(selectedMission.id, selectedMission.rewardPoints);
      }
    } else {
      setHeartsCount(prev => Math.max(0, prev - 1));
      setChallengeFeedback({
        isCorrect: false,
        message: "Quase lá, amiguinho! Tente escolher outra resposta legal! 💪✨"
      });
    }
  };

  // True/False checker
  const checkTrueFalse = (userVal: boolean) => {
    if (!selectedMission) return;
    const tfData = TRUE_FALSE_DATA[selectedMission.id];
    if (!tfData) return;

    if (userVal === tfData.answer) {
      setChallengeFeedback({ isCorrect: true, message: tfData.successMsg });
      if (onCompleteMission) onCompleteMission(selectedMission.id, selectedMission.rewardPoints);
    } else {
      setHeartsCount(prev => Math.max(0, prev - 1));
      setChallengeFeedback({ isCorrect: false, message: tfData.failMsg });
    }
  };

  // Letter Click Unscramble
  const toggleLetter = (letterIdx: number) => {
    if (unscrambleSelected.includes(letterIdx)) {
      setUnscrambleSelected(prev => prev.filter(i => i !== letterIdx));
    } else {
      const nextSelected = [...unscrambleSelected, letterIdx];
      setUnscrambleSelected(nextSelected);

      // Check if complete
      const uData = UNSCRAMBLE_DATA[selectedMission!.id];
      if (uData) {
        const built = nextSelected.map(i => unscrambleLetters[i]).join("");
        if (built.toUpperCase() === uData.answer.toUpperCase()) {
          setChallengeFeedback({ isCorrect: true, message: uData.successMsg });
          if (onCompleteMission) onCompleteMission(selectedMission!.id, selectedMission!.rewardPoints);
        } else if (built.length === uData.answer.length) {
          // Wrong combination
          setHeartsCount(prev => Math.max(0, prev - 1));
          setChallengeFeedback({ 
            isCorrect: false, 
            message: `Puxa, "${built}" não é bem a resposta correta. Pressione "Limpar" e tente novamente! 🧹🌟` 
          });
        }
      }
    }
  };

  // Matching click
  const clickMatchItem = (type: 'emoji' | 'word', value: string) => {
    if (type === 'emoji') {
      setSelectedEmoji(value);
    } else if (type === 'word' && selectedEmoji) {
      // Check if it's correct pair
      const mData = MATCH_DATA[selectedMission!.id];
      if (mData) {
        const correctPair = mData.pairs.find(p => p.emoji === selectedEmoji && p.word === value);
        if (correctPair) {
          const nextPairs = { ...matchedPairs, [selectedEmoji]: value };
          setMatchedPairs(nextPairs);
          setSelectedEmoji(null);

          // Win verification
          if (Object.keys(nextPairs).length === mData.pairs.length) {
            setChallengeFeedback({ isCorrect: true, message: mData.successMsg });
            if (onCompleteMission) onCompleteMission(selectedMission!.id, selectedMission!.rewardPoints);
          }
        } else {
          setHeartsCount(prev => Math.max(0, prev - 1));
          setSelectedEmoji(null);
          setChallengeFeedback({
            isCorrect: false,
            message: "Ops, essa ligação não combina muito! Tente outro par! ✨🔍"
          });
        }
      }
    }
  };

  // Paint block click
  const clickPaintBlock = (blockIdx: number) => {
    const nextPaint = [...paintedGrid];
    nextPaint[blockIdx] = chosenBrushColor;
    setPaintedGrid(nextPaint);
  };

  // Deliver paint masterpieces
  const deliverMasterpiece = () => {
    const paintedCount = paintedGrid.filter(v => !v.includes("bg-gray-100")).length;
    if (paintedCount < 4) {
      setChallengeFeedback({
        isCorrect: false,
        message: "Colora pelo menos 4 blocos geométricos da nossa tela com cores bem alegres! 🎨"
      });
      return;
    }

    setChallengeFeedback({
      isCorrect: true,
      message: "Ficou absolutamente ESPETACULAR! Sua composição de cores está cheia de harmonia e vida! Estrelas conquistadas! 🎨🌈⭐"
    });
    if (onCompleteMission) onCompleteMission(selectedMission!.id, selectedMission!.rewardPoints);
  };

  // Click details
  const clickDetailSpot = (idx: number) => {
    if (revealedDetails.includes(idx)) return;
    const nextDetails = [...revealedDetails, idx];
    setRevealedDetails(nextDetails);

    const cData = CLICK_DETAILS_DATA[selectedMission!.id];
    if (cData && nextDetails.length === cData.spots.length) {
      setChallengeFeedback({ isCorrect: true, message: cData.successMsg });
      if (onCompleteMission) onCompleteMission(selectedMission!.id, selectedMission!.rewardPoints);
    }
  };

  // Fill in blanks
  const selectBlankOptionItem = (idx: number) => {
    setSelectedBlankOption(idx);
    const fData = FILL_BLANK_DATA[selectedMission!.id];
    if (!fData) return;

    if (idx === fData.answerIndex) {
      setChallengeFeedback({ isCorrect: true, message: fData.successMsg });
      if (onCompleteMission) onCompleteMission(selectedMission!.id, selectedMission!.rewardPoints);
    } else {
      setHeartsCount(prev => Math.max(0, prev - 1));
      setChallengeFeedback({
        isCorrect: false,
        message: "Hum, esta palavra não deixa a frase muito certa! Use a dica e tente de novo! ✍️"
      });
    }
  };

  if (!artwork) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 space-y-4">
        <p className="text-2xl font-black text-gray-800">Obra não encontrada! 🎨</p>
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 bg-orange-500 text-white font-black px-6 py-3 rounded-2xl shadow-md"
        >
          <ArrowLeft className="w-5 h-5" /> Voltar para o Caminho das Cores
        </Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto pb-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <Link to="/gallery" className="inline-flex items-center gap-2 text-orange-500 font-black text-lg hover:underline mb-4">
          <ArrowLeft className="w-6 h-6 animate-bounce" /> Voltar para o Caminho das Cores
        </Link>
        
        <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white bg-white relative">
          <ArtImage 
            src={artwork.imageUrl} 
            alt={artwork.title} 
            className="w-full h-auto" 
            emoji={artwork.emoji || "🎨"}
            color={artwork.color || "from-orange-400 to-yellow-400"}
          />
        </div>

        {artwork.externalUrl && (
          <motion.a
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={artwork.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-black py-4 px-6 rounded-3xl mt-4 shadow-lg hover:shadow-xl transition-all border-4 border-white text-lg"
          >
            <Sparkles className="w-6 h-6 animate-pulse text-yellow-300 shrink-0" />
            <span>Ver no Google Arts & Culture 🌐✨</span>
            <ExternalLink className="w-5 h-5 ml-1 shrink-0" />
          </motion.a>
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col h-full bg-white rounded-[40px] p-10 shadow-xl border-4 border-yellow-100 min-h-[600px] overflow-hidden"
      >
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="text-3xl">{artwork.emoji}</span>
            <span className="text-sm font-black bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full uppercase tracking-wider">
              {artwork.category}
            </span>
            {(() => {
              const subj = getArtworkSubject(artwork.id);
              const meta = SUBJECT_META[subj];
              return (
                <Link
                  to={`/sons?assunto=${encodeURIComponent(subj)}`}
                  className="text-xs font-black bg-orange-100 hover:bg-orange-200 text-orange-800 px-3 py-1 rounded-full transition-colors"
                >
                  {meta.emoji} {subj}
                </Link>
              );
            })()}
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-1 leading-tight">{artwork.title}</h1>
          <p className="text-xl text-orange-500 font-black">{artwork.artist} <span className="text-gray-400">({artwork.year})</span></p>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto p-2 bg-yellow-50 rounded-2xl shrink-0">
          <button 
            onClick={() => { setActiveTab('info'); setSelectedMission(null); }}
            className={`flex-1 py-3 px-4 rounded-xl font-black text-sm uppercase transition-all flex items-center justify-center gap-2 shrink-0 ${activeTab === 'info' && !selectedMission ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Info className="w-5 h-5" /> Saber Mais
          </button>
          <button 
            onClick={() => { setActiveTab('missions'); setSelectedMission(null); }}
            className={`flex-1 py-3 px-4 rounded-xl font-black text-sm uppercase transition-all flex items-center justify-center gap-2 shrink-0 ${activeTab === 'missions' || selectedMission ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Award className="w-5 h-5" /> Desafios ({artworkMissions.length})
          </button>
          <button 
            onClick={() => { setActiveTab('chat'); setSelectedMission(null); }}
            className={`flex-1 py-3 px-4 rounded-xl font-black text-sm uppercase transition-all flex items-center justify-center gap-2 shrink-0 ${activeTab === 'chat' && !selectedMission ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Smile className="w-5 h-5" /> Breve Conversa
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedMission ? (
              <motion.div 
                key="active-mission-game"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center bg-purple-50 p-4 rounded-2xl border-2 border-purple-200">
                  <span className="font-black text-purple-900 text-base flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-500 animate-spin" /> Desafio de Estrelas!
                  </span>
                  <div className="flex gap-1.5 items-center">
                    {[...Array(3)].map((_, i) => (
                      <Heart 
                        key={i} 
                        className={`w-6 h-6 shrink-0 ${i < heartsCount ? 'text-rose-500 fill-current animate-pulse' : 'text-gray-200'}`} 
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 rounded-3xl p-6 border-4 border-yellow-200">
                  <h3 className="text-2xl font-black text-orange-950 mb-3">{selectedMission.title}</h3>
                  <p className="text-orange-900 font-bold mb-4">{selectedMission.description}</p>
                  
                  {/* GAME TYPE 1: QUIZ (CHALLENGE_QUESTIONS) */}
                  {selectedMission.type === "quiz" && CHALLENGE_QUESTIONS[selectedMission.id] ? (
                    <div className="space-y-6">
                      <div className="bg-white p-5 rounded-2xl shadow-inner border-2 border-orange-100">
                        <p className="font-black text-lg text-gray-800 leading-snug">
                          {CHALLENGE_QUESTIONS[selectedMission.id].question}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {CHALLENGE_QUESTIONS[selectedMission.id].options.map((option, idx) => {
                          const isThisSelected = selectedAnswer === idx;
                          return (
                            <button
                              key={idx}
                              onClick={() => checkAnswer(idx)}
                              disabled={challengeFeedback?.isCorrect}
                              className={`w-full p-4 rounded-2xl font-black text-lg text-left transition-all border-4 flex items-center justify-between shadow-sm cursor-pointer ${
                                isThisSelected
                                  ? challengeFeedback?.isCorrect
                                    ? "bg-green-100 border-green-400 text-green-900"
                                    : "bg-red-50 border-red-400 text-red-900"
                                  : "bg-white border-yellow-100 text-gray-700 hover:border-orange-300"
                              }`}
                            >
                              <span>{option}</span>
                              {isThisSelected && (
                                <span className="text-xl shrink-0">
                                  {challengeFeedback?.isCorrect ? "✅" : "❌"}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-sm font-bold text-gray-400 select-none">{CHALLENGE_QUESTIONS[selectedMission.id].hint}</p>
                    </div>
                  ) : null}

                  {/* GAME TYPE 2: TRUE OR FALSE */}
                  {selectedMission.type === "true_false" && TRUE_FALSE_DATA[selectedMission.id] ? (
                    <div className="space-y-6">
                      <div className="bg-white p-5 rounded-2xl shadow-inner border-2 border-indigo-100">
                        <p className="font-black text-lg text-indigo-950 leading-relaxed text-center">
                          "{TRUE_FALSE_DATA[selectedMission.id].statement}"
                        </p>
                      </div>

                      <div className="flex gap-4">
                        <button
                          onClick={() => checkTrueFalse(true)}
                          disabled={challengeFeedback?.isCorrect}
                          className="flex-1 bg-green-500 hover:bg-green-600 hover:scale-105 active:scale-95 text-white font-black py-5 px-4 rounded-2xl text-xl shadow border-4 border-white transition-all cursor-pointer flex flex-col items-center gap-1"
                        >
                          <span>👍 VERDADEIRO</span>
                        </button>
                        <button
                          onClick={() => checkTrueFalse(false)}
                          disabled={challengeFeedback?.isCorrect}
                          className="flex-1 bg-rose-500 hover:bg-rose-600 hover:scale-105 active:scale-95 text-white font-black py-5 px-4 rounded-2xl text-xl shadow border-4 border-white transition-all cursor-pointer flex flex-col items-center gap-1"
                        >
                          <span>👎 FALSO</span>
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {/* GAME TYPE 3: UNSCRAMBLE */}
                  {selectedMission.type === "unscramble" && UNSCRAMBLE_DATA[selectedMission.id] ? (
                    <div className="space-y-6">
                      <div className="text-center">
                        <p className="text-sm font-black text-orange-400 tracking-wider">PALAVRA DESCOBERTA:</p>
                        <div className="flex gap-2 justify-center mt-3 min-h-[50px] items-center">
                          {unscrambleSelected.map((idx, i) => (
                            <div 
                              key={i} 
                              className="w-12 h-12 bg-orange-500 text-white text-2xl font-black flex items-center justify-center rounded-2xl border-2 border-white shadow animate-bounce"
                            >
                              {unscrambleLetters[idx]}
                            </div>
                          ))}
                          {unscrambleSelected.length === 0 && (
                            <span className="text-gray-400 font-bold italic">Toque nas letras abaixo para montar! 👇</span>
                          )}
                        </div>
                      </div>

                      {/* Scrambled letter buttons */}
                      <div className="flex justify-center gap-3 flex-wrap bg-white p-4 rounded-2xl border border-yellow-100 shadow-inner">
                        {unscrambleLetters.map((l, idx) => {
                          const isClicked = unscrambleSelected.includes(idx);
                          return (
                            <button
                              key={idx}
                              onClick={() => toggleLetter(idx)}
                              disabled={isClicked || challengeFeedback?.isCorrect}
                              className={`w-14 h-14 rounded-full text-2xl font-black border-4 shadow-md transition-all flex items-center justify-center cursor-pointer ${
                                isClicked 
                                  ? "bg-gray-100 border-gray-200 text-gray-300"
                                  : "bg-amber-100 border-amber-300 text-amber-950 hover:bg-amber-200 active:scale-90"
                              }`}
                            >
                              {l}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-between items-center bg-orange-100/40 p-3 rounded-xl border border-orange-100">
                        <span className="text-xs font-bold text-orange-800">{UNSCRAMBLE_DATA[selectedMission.id].hint}</span>
                        <button
                          onClick={() => setUnscrambleSelected([])}
                          disabled={challengeFeedback?.isCorrect}
                          className="flex items-center gap-1 bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-black transition-all hover:bg-amber-600 disabled:opacity-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Limpar
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {/* GAME TYPE 4: MATCH WORDS (LIGUE O NOME) */}
                  {selectedMission.type === "match_words" && MATCH_DATA[selectedMission.id] ? (
                    <div className="space-y-6">
                      <p className="text-xs font-black text-gray-400 text-center uppercase tracking-wider">LIGUE TOCANDO NO EMOJI E DEPOIS NO NOME CORRETO!</p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {/* Emoji column */}
                        <div className="space-y-2">
                          <p className="text-xs font-black text-purple-900 uppercase">Símbolos:</p>
                          {MATCH_DATA[selectedMission.id].pairs.map((p, i) => {
                            const isAlreadyMatched = matchedPairs[p.emoji] !== undefined;
                            const isSelected = selectedEmoji === p.emoji;
                            return (
                              <button
                                key={i}
                                disabled={isAlreadyMatched || challengeFeedback?.isCorrect}
                                onClick={() => clickMatchItem('emoji', p.emoji)}
                                className={`w-full p-4 rounded-xl text-3xl font-bold flex items-center justify-center border-4 shadow-sm transition-all cursor-pointer ${
                                  isAlreadyMatched 
                                    ? "bg-green-100 border-green-300 opacity-60 text-green-700"
                                    : isSelected
                                      ? "bg-yellow-200 border-amber-400 animate-pulse text-gray-900"
                                      : "bg-white border-purple-100 text-gray-800 hover:border-purple-300"
                                }`}
                              >
                                {p.emoji} {isAlreadyMatched && "✨"}
                              </button>
                            );
                          })}
                        </div>

                        {/* Words column */}
                        <div className="space-y-2">
                          <p className="text-xs font-black text-purple-900 uppercase">Significados:</p>
                          {/* Shuffle descriptors on display of pairs */}
                          {MATCH_DATA[selectedMission.id].pairs.map((p, i) => {
                            const matchedEmoji = Object.keys(matchedPairs).find(k => matchedPairs[k] === p.word);
                            const isAlreadyMatched = !!matchedEmoji;
                            return (
                              <button
                                key={i}
                                disabled={isAlreadyMatched || !selectedEmoji || challengeFeedback?.isCorrect}
                                onClick={() => clickMatchItem('word', p.word)}
                                className={`w-full p-4 h-[68px] rounded-xl font-bold text-xs text-center border-4 shadow-sm transition-all flex items-center justify-center ${
                                  isAlreadyMatched
                                    ? "bg-green-100 border-green-300 text-green-900"
                                    : selectedEmoji 
                                      ? "bg-purple-100 border-purple-300 text-purple-950 hover:bg-purple-200 active:scale-95 cursor-pointer"
                                      : "bg-white border-purple-100 text-gray-500 cursor-not-allowed"
                                }`}
                              >
                                {p.word}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {/* GAME TYPE 5: COLOR & PAINT (COLORA-PINTE-PREENCHA) */}
                  {selectedMission.type === "color_paint" && PAINT_PATTERNS[selectedMission.id] ? (
                    <div className="space-y-6">
                      <p className="text-center font-bold text-sm text-amber-900/80">{PAINT_PATTERNS[selectedMission.id].hint}</p>
                      
                      {/* Interactive block map representing elements being built! */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 bg-white p-4 rounded-3xl border border-yellow-100 shadow-inner">
                        {PAINT_PATTERNS[selectedMission.id].blocks.map((name, idx) => (
                          <button
                            key={idx}
                            onClick={() => clickPaintBlock(idx)}
                            disabled={challengeFeedback?.isCorrect}
                            className={`p-3 rounded-2xl h-24 font-black text-2xl transition-all shadow-md active:scale-95 flex flex-col justify-between items-center text-center cursor-pointer border-4 ${paintedGrid[idx]}`}
                          >
                            <span className="text-xs font-black opacity-80 leading-tight">{name}</span>
                            <Palette className="w-5 h-5 shrink-0" />
                          </button>
                        ))}
                      </div>

                      {/* Paint palette picker */}
                      <div className="p-3 bg-purple-50/50 rounded-2xl border-2 border-purple-100">
                        <p className="text-xs font-black text-purple-950 text-center mb-2 uppercase tracking-wide">🖌️ ESCOLHA O SEU BALDE DE TINTA:</p>
                        <div className="flex gap-2 justify-center">
                          {[
                            { col: "bg-red-500", label: "Vermelho" },
                            { col: "bg-blue-500", label: "Azul" },
                            { col: "bg-yellow-400", label: "Amarelo" },
                            { col: "bg-emerald-500", label: "Verde" },
                            { col: "bg-purple-500", label: "Roxo" },
                            { col: "bg-orange-500", label: "Laranja" }
                          ].map((item, idx) => {
                            const isChosen = chosenBrushColor === item.col;
                            return (
                              <button
                                key={idx}
                                onClick={() => setChosenBrushColor(item.col)}
                                className={`w-8 h-8 rounded-full border-4 shadow-sm relative transition-all active:scale-75 cursor-pointer ${item.col} ${isChosen ? 'border-amber-400 scale-125 ring-2 ring-purple-400' : 'border-white'}`}
                                title={item.label}
                              >
                                {isChosen && <Check className="w-3.5 h-3.5 text-white absolute inset-0 m-auto font-black shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="text-center pt-2">
                        <button
                          onClick={deliverMasterpiece}
                          disabled={challengeFeedback?.isCorrect}
                          className="bg-orange-500 text-white hover:bg-orange-600 font-black py-3 px-8 rounded-2xl text-lg hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer inline-flex items-center gap-2"
                        >
                          <Check className="w-5 h-5" /> Entregar Minha Obra-Prima! 🎨⭐
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {/* GAME TYPE 6: CLICK DETAIL (CLIQUE NO DETALHE) */}
                  {selectedMission.type === "click_detail" && CLICK_DETAILS_DATA[selectedMission.id] ? (
                    <div className="space-y-6">
                      <p className="text-center font-bold text-sm text-yellow-950">{CLICK_DETAILS_DATA[selectedMission.id].hint}</p>

                      <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-3xl border shadow-inner">
                        {CLICK_DETAILS_DATA[selectedMission.id].spots.map((spot, idx) => {
                          const isRevealed = revealedDetails.includes(idx);
                          return (
                            <button
                              key={idx}
                              onClick={() => clickDetailSpot(idx)}
                              disabled={challengeFeedback?.isCorrect}
                              className={`p-4 rounded-2xl h-28 border-4 font-black flex flex-col justify-center items-center gap-2 transition-all shadow active:scale-90 ${
                                isRevealed 
                                  ? "bg-orange-100 border-orange-300 text-orange-950 animate-bounce" 
                                  : "bg-amber-100/50 border-amber-200 text-amber-900 border-dashed hover:border-amber-400 cursor-pointer animate-pulse"
                              }`}
                            >
                              {isRevealed ? (
                                <>
                                  <span className="text-3xl">{spot.emoji}</span>
                                  <span className="text-[10px] uppercase font-black leading-tight">{spot.name}</span>
                                </>
                              ) : (
                                <>
                                  <span className="text-2xl text-amber-500 shrink-0">❓</span>
                                  <span className="text-[9px] uppercase tracking-wide text-amber-600">Procurar</span>
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-center flex-wrap gap-1">
                        {[...Array(CLICK_DETAILS_DATA[selectedMission.id].spots.length)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${i < revealedDetails.length ? 'bg-orange-500 scale-125' : 'bg-gray-200'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* GAME TYPE 7: COMPLETE WITH WORDS (COMPLETE COM A PALAVRA) */}
                  {selectedMission.type === "fill_blank" && FILL_BLANK_DATA[selectedMission.id] ? (
                    <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl shadow-inner border-2 border-orange-100">
                        <p className="font-black text-lg text-gray-800 leading-relaxed text-center">
                          {FILL_BLANK_DATA[selectedMission.id].sentence.split("________").map((part, i) => (
                            <span key={i}>
                              {part}
                              {i === 0 && (
                                <span className={`px-4 py-1 mx-1.5 rounded-lg border-2 font-black ${
                                  challengeFeedback?.isCorrect 
                                    ? 'bg-green-100 border-green-400 text-green-950'
                                    : 'bg-yellow-100 border-yellow-300 text-yellow-950 underline'
                                }`}>
                                  {selectedBlankOption !== null 
                                    ? FILL_BLANK_DATA[selectedMission.id].options[selectedBlankOption]
                                    : "______"}
                                </span>
                              )}
                            </span>
                          ))}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {FILL_BLANK_DATA[selectedMission.id].options.map((option, idx) => {
                          const isPicked = selectedBlankOption === idx;
                          return (
                            <button
                              key={idx}
                              onClick={() => selectBlankOptionItem(idx)}
                              disabled={challengeFeedback?.isCorrect}
                              className={`w-full p-4 rounded-2xl font-black text-lg text-left border-4 transition-all flex items-center justify-between shadow-sm cursor-pointer ${
                                isPicked
                                  ? challengeFeedback?.isCorrect
                                    ? "bg-green-100 border-green-400 text-green-900"
                                    : "bg-red-50 border-red-400 text-red-900"
                                  : "bg-white border-yellow-100 text-gray-700 hover:border-orange-300"
                              }`}
                            >
                              <span>{option}</span>
                              {isPicked && (
                                <span className="text-xl shrink-0">
                                  {challengeFeedback?.isCorrect ? "✅" : "❌"}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-[11px] font-bold text-gray-400 italic text-center select-none">{FILL_BLANK_DATA[selectedMission.id].hint}</p>
                    </div>
                  ) : null}

                  {/* DEFAULT PLAY BUTTON RENDER */}
                  {!CHALLENGE_QUESTIONS[selectedMission.id] && 
                   !TRUE_FALSE_DATA[selectedMission.id] && 
                   !UNSCRAMBLE_DATA[selectedMission.id] && 
                   !MATCH_DATA[selectedMission.id] && 
                   !PAINT_PATTERNS[selectedMission.id] && 
                   !CLICK_DETAILS_DATA[selectedMission.id] && 
                   !FILL_BLANK_DATA[selectedMission.id] ? (
                    <div className="text-center p-8 bg-white rounded-3xl space-y-4">
                      <HelpCircle className="w-16 h-16 text-orange-400 mx-auto animate-bounce" />
                      <p className="font-black text-xl text-gray-800">Pronto para completar essa aventura?</p>
                      <button
                        onClick={() => {
                          if (onCompleteMission) onCompleteMission(selectedMission.id, selectedMission.rewardPoints);
                          setChallengeFeedback({
                            isCorrect: true,
                            message: "Obra explorada! Você realizou o desafio com perfeição! 🌟✨"
                          });
                        }}
                        className="bg-orange-500 text-white font-black py-4 px-10 rounded-2xl hover:bg-orange-600 transition-all text-xl shadow-lg cursor-pointer"
                      >
                        CONCLUIR MISSÃO E GANHAR ESTRELAS ⭐
                      </button>
                    </div>
                  ) : null}

                  {challengeFeedback && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`mt-6 p-5 rounded-2xl text-lg font-bold border-4 text-center ${
                        challengeFeedback.isCorrect 
                          ? "bg-green-50 border-green-300 text-green-900" 
                          : "bg-orange-50 border-orange-200 text-orange-950"
                      }`}
                    >
                      <p>{challengeFeedback.message}</p>
                      {challengeFeedback.isCorrect && (
                        <div className="mt-4 flex flex-col items-center gap-3">
                          <span className="text-3xl animate-bounce">🥳🎉🏆🎈 ⭐+{selectedMission.rewardPoints}</span>
                          <PincelAudioButton
                            trackId={getAudiosForArtwork(artwork.id)[0]?.id || "padrao_resposta_01"}
                            label="Ouvir recado do Pincel Mágico"
                            compact
                            onNewDiscovery={() => onAddPoints?.(10)}
                          />
                          <button
                            onClick={() => setSelectedMission(null)}
                            className="bg-green-600 hover:bg-green-700 text-white font-black py-3 px-8 rounded-xl text-base mt-1 shadow transition-all cursor-pointer"
                          >
                            Voltar para Desafios
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                <button 
                  onClick={() => setSelectedMission(null)}
                  className="font-black text-gray-500 hover:text-gray-700 text-base cursor-pointer"
                >
                  ← Desistir e Voltar
                </button>
              </motion.div>

            ) : (
              <AnimatePresence mode="wait">
                {activeTab === 'info' && (
                  <motion.div 
                    key="info"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="bg-orange-50 p-6 rounded-[32px] border-4 border-orange-100 relative">
                      <Sparkles className="absolute top-4 right-4 text-orange-300 w-8 h-8 shrink-0" />
                      <h4 className="font-black text-lg text-orange-900 mb-3 uppercase tracking-wider">Curiosidade de Ouro! ⭐</h4>
                      <p className="text-orange-900 text-lg font-bold leading-relaxed">{artwork.educationalContent}</p>
                    </div>
                    {(() => {
                      const artworkAudios = getAudiosForArtwork(artwork.id);
                      const musicGenres =
                        artwork.id === "origens-musica"
                          ? catalog.tracks.filter((t) => t.category === "genero")
                          : [];
                      return (
                        <>
                          {artworkAudios.length > 0 && (
                            <div className="bg-yellow-50 p-5 rounded-[32px] border-4 border-yellow-200 space-y-3">
                              <h4 className="font-black text-base text-amber-950 uppercase tracking-wider flex items-center gap-2">
                                <img
                                  src={PINCEL_MAGICO_ICON}
                                  alt="Pincel Mágico"
                                  className="w-6 h-6 rounded-full object-cover border border-amber-400 shrink-0"
                                />
                                Narrações do Pincel Mágico sobre este tema (+10⭐ por áudio novo!)
                              </h4>
                              <div className="flex flex-wrap gap-2.5">
                                {artworkAudios.map((track) => (
                                  <PincelAudioButton
                                    key={track.id}
                                    trackId={track.id}
                                    compact
                                    onNewDiscovery={() => onAddPoints?.(10)}
                                  />
                                ))}
                              </div>
                            </div>
                          )}

                          {musicGenres.length > 0 && (
                            <div className="bg-emerald-50 p-5 rounded-[32px] border-4 border-emerald-200 space-y-3">
                              <h4 className="font-black text-base text-emerald-950 uppercase tracking-wider flex items-center gap-2">
                                <img
                                  src={PINCEL_MAGICO_ICON}
                                  alt="Pincel Mágico"
                                  className="w-6 h-6 rounded-full object-cover border border-emerald-400 shrink-0"
                                />
                                Explorar os 18 Gêneros Musicais com o Pincel Mágico
                              </h4>
                              <p className="text-xs font-bold text-emerald-900">
                                Do Samba e Bossa Nova ao Rock, Jazz, Hip Hop e MPB — toque em qualquer ritmo para ouvir!
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {musicGenres.map((genre) => (
                                  <PincelAudioButton
                                    key={genre.id}
                                    trackId={genre.id}
                                    compact
                                    onNewDiscovery={() => onAddPoints?.(10)}
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      );
                    })()}
                    <div className="text-gray-700 text-lg font-medium leading-relaxed bg-gray-50 p-6 rounded-[32px] border-2 border-gray-100 shadow-inner">
                      <p>{artwork.description}</p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'missions' && (
                  <motion.div 
                    key="missions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    {artworkMissions.length === 0 ? (
                      <div className="text-center p-8 text-gray-400 font-bold">Nenhum desafio registrado para esta obra.</div>
                    ) : (
                      artworkMissions.map(m => {
                        const isCompleted = completedMissions.includes(m.id);
                        return (
                          <div 
                            key={m.id} 
                            className={`p-6 border-4 rounded-[32px] transition-all flex justify-between items-center ${
                              isCompleted 
                                ? "border-green-200 bg-green-50/50" 
                                : "border-gray-100 hover:border-orange-200 bg-gray-50/50 shadow-sm"
                            }`}
                          >
                            <div className="flex-1 mr-4">
                              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                  {m.type}
                                </span>
                                <span className="text-[14px] font-black text-orange-500">+{m.rewardPoints}⭐</span>
                              </div>
                              <h4 className="font-black text-xl text-gray-900">{m.title}</h4>
                              <p className="font-bold text-sm text-gray-500 mt-0.5">{m.description}</p>
                            </div>
                            
                            {isCompleted ? (
                              <div className="flex items-center gap-1.5 text-green-600 font-black text-sm uppercase shrink-0 bg-white border-2 border-green-200 p-3 rounded-2xl shadow-sm">
                                <CheckCircle2 className="w-5 h-5 shrink-0" /> Feito!
                              </div>
                            ) : (
                              <button 
                                onClick={() => startMission(m)}
                                className="bg-orange-500 text-white p-4 rounded-2xl hover:bg-orange-600 transition-all shadow-md hover:scale-110 active:scale-95 shrink-0"
                              >
                                <Play className="w-6 h-6 fill-current" />
                              </button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </motion.div>
                )}

                {activeTab === 'chat' && (
                  <motion.div 
                    key="chat"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col h-full min-h-[350px]"
                  >
                    <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
                      {/* PRE-LOADED ARTIST BIOGRAPHY BOARD */}
                      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-4 border-orange-200 rounded-[32px] p-5 space-y-3 shadow-sm select-none">
                        <div className="flex items-center gap-2 pb-1.5 border-b border-orange-100">
                          <span className="text-2xl animate-pulse">👥</span>
                          <h4 className="font-black text-base text-orange-950 uppercase tracking-wide">Breve Biografia do Artista</h4>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="bg-white p-3 rounded-2xl border border-orange-100/70">
                            <span className="font-black text-orange-600 uppercase tracking-wider block mb-0.5">👤 Quem foi:</span>
                            <p className="text-gray-700 font-bold leading-relaxed">{biography.whoWas}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-white p-3 rounded-2xl border border-orange-100/70">
                              <span className="font-black text-orange-600 uppercase tracking-wider block mb-0.5">📅 Nascimento:</span>
                              <p className="text-gray-700 font-bold">{biography.birthYear}</p>
                            </div>
                            <div className="bg-white p-3 rounded-2xl border border-orange-100/70">
                              <span className="font-black text-orange-600 uppercase tracking-wider block mb-0.5">✝️ Falecimento:</span>
                              <p className="text-gray-700 font-bold">{biography.deathYear}</p>
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-orange-100/70">
                            <span className="font-black text-orange-600 uppercase tracking-wider block mb-0.5">🎨 Principais Obras:</span>
                            <p className="text-gray-700 font-bold leading-relaxed">{biography.mainWorks}</p>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-orange-100/70">
                            <span className="font-black text-orange-600 uppercase tracking-wider block mb-0.5">🌍 Contribuições para a Arte:</span>
                            <p className="text-gray-700 font-bold leading-relaxed">{biography.contributions}</p>
                          </div>
                        </div>
                      </div>

                      {/* CONVERSATION STREAM */}
                      <div className="flex justify-start">
                        <div className="max-w-[85%] p-4 rounded-[24px] rounded-tl-none bg-orange-100 text-orange-950 font-bold border-2 border-orange-200 text-sm">
                          <p>Olá! Sou a obra "{artwork.title}". Estou ansiosa para bater papo sobre a história e vida de quem me criou! Toque nas perguntas rápidas abaixo ou escreva para mim! 👇🎨</p>
                        </div>
                      </div>
                      {chatMessages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-4 rounded-[24px] ${msg.role === 'user' ? 'bg-orange-500 text-white rounded-tr-none shadow-md font-bold text-sm' : 'bg-orange-100 text-orange-950 font-bold border-2 border-orange-200 rounded-tl-none text-sm'}`}>
                            <p className="text-sm leading-relaxed">{msg.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* INTERACTIVE QUESTION CHIPS */}
                    <div className="mb-4">
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-wide mb-2 select-none">Toque para uma brevezinha conversa mágica:</p>
                      <div className="flex gap-2 flex-wrap pb-1">
                        <button 
                          onClick={() => handleBioQuestion('whoWas')}
                          className="bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-purple-200 active:scale-95 transition-all text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          👤 Quem foi?
                        </button>
                        <button 
                          onClick={() => handleBioQuestion('birthYear')}
                          className="bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-purple-200 active:scale-95 transition-all text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          📅 Nascimento
                        </button>
                        <button 
                          onClick={() => handleBioQuestion('deathYear')}
                          className="bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-purple-200 active:scale-95 transition-all text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          ✝️ Falecimento
                        </button>
                        <button 
                          onClick={() => handleBioQuestion('mainWorks')}
                          className="bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-purple-200 active:scale-95 transition-all text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          🎨 Principais Obras
                        </button>
                        <button 
                          onClick={() => handleBioQuestion('contributions')}
                          className="bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-purple-200 active:scale-95 transition-all text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          🌍 Contribuições
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 p-2 bg-yellow-50 rounded-[28px] border-4 border-yellow-200 shadow-inner shrink-0 mt-auto">
                      <input 
                        type="text" 
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Perguntar sobre vida, nascimento, falecimento..."
                        className="flex-1 bg-transparent px-4 py-2 outline-none font-bold text-sm"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={!userInput.trim()}
                        className="bg-orange-500 text-white px-5 py-2.5 rounded-2xl font-black disabled:opacity-50 hover:bg-orange-600 transition-all shadow-md active:scale-95 text-xs uppercase cursor-pointer"
                      >
                        Enviar
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
