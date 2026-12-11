import { useState } from "react";
import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import PincelAudioButton from "./PincelAudioButton";
import { PINCEL_MAGICO_ICON } from "../utils/quirinoAudio";

interface HistoryStory {
  id: string;
  title: string;
  period: string;
  summary: string;
  story: string;
  emoji: string;
  color: string;
  gameTip: string;
  audioIds: string[];
}

const artHistoryStories: HistoryStory[] = [
  {
    id: "h-rock",
    title: "O Pincel de Caverna 🦴🎨",
    period: "A Primeira Arte da Terra",
    summary: "Como as pessoas antigas pintavam usando terra preta, vermelha, carvão e gordura de coco nas pedras das cavernas!",
    story: "Sabia que muito antes de inventarem as tintas em bisnaga, as crianças das cavernas já desenhavam seus bichos favoritos? Elas sopravam pó colorido através de ossos de animais e deixavam a marca de suas mãozinhas na rocha! No Brasil, o Parque da Serra da Capivara é como uma galeria aberta gigante com desenhos de mais de dezenas de milhares de anos!",
    emoji: "🦌",
    color: "from-amber-500 to-orange-700",
    gameTip: "Tente achar um carvão ou terra vermelha no quintal e desenhe em uma pedra lisa!",
    audioIds: ["conceito_pintura_01", "conceito_desenho_01"]
  },
  {
    id: "h-classic",
    title: "Grécia e Roma Antiga: O Período Clássico 🏛️✨",
    period: "Antiguidade Clássica",
    summary: "Colunas gigantes, esculturas perfeitas e o nascimento do teatro ao ar livre!",
    story: "Na Grécia e em Roma antigas, os artistas adoravam observar a harmonia e a proporção do corpo humano e construir templos de mármore branco com colunas enormes. Foi também nessa época que grandes anfiteatros de pedra reuniam milhares de pessoas para assistir a histórias de heróis e comédias!",
    emoji: "🏺",
    color: "from-sky-500 to-indigo-700",
    gameTip: "Monte um pequeno palco com almofadas na sala e conte uma história usando gestos grandes!",
    audioIds: ["historia_classico_01", "historia_teatro_01"]
  },
  {
    id: "h-middle-ages",
    title: "Castelos, Vitrais e Iluminuras 🏰🌈",
    period: "Idade Média",
    summary: "Livros pintados à mão com ouro e janelas coloridas que brilhavam com a luz do sol!",
    story: "Durante a Idade Média, os artistas decoravam livros inteiros à mão usando tintas brilhantes e folhas de ouro. Nas grandes igrejas e castelos, criavam vitrais — quebra-cabeças gigantes de vidro colorido que transformavam a luz do sol em um arco-íris mágico lá dentro!",
    emoji: "🏰",
    color: "from-purple-600 to-indigo-800",
    gameTip: "Cole pedacinhos de papel celofane colorido na janela e veja a luz mudar de cor!",
    audioIds: ["historia_idade_media_01"]
  },
  {
    id: "h-renaissance",
    title: "Os Super Clássicos de Itália 🏛️",
    period: "Renascimento · Da Vinci, Michelangelo e Rafael",
    summary: "Grandes gênios que inventavam máquinas voadoras, dominavam a perspectiva e esculpiam o mármore!",
    story: "Leonardo da Vinci era tão curioso que passava horas observando o voo dos pássaros para desenhar máquinas voadoras! Michelangelo olhava blocos gigantes de mármore e dizia que as estátuas já moravam lá dentro, bastando tirar as sobras. E Rafael encantava a todos com pinturas suaves cheias de equilíbrio!",
    emoji: "🦉",
    color: "from-amber-600 to-rose-700",
    gameTip: "Olhe para as nuvens no céu e tente achar o formato de bichos escondidos lá!",
    audioIds: ["historia_renascimento_01", "artista_leonardo_01", "artista_michelangelo_01", "artista_rafael_01"]
  },
  {
    id: "h-baroque",
    title: "Luz, Sombra e Emoção no Barroco 🕯️🎭",
    period: "Período Barroco · Caravaggio e Rembrandt",
    summary: "Quadros que parecem um palco de teatro com lanternas apontadas para os personagens!",
    story: "No Barroco, os pintores adoravam criar movimento e drama usando luz bem forte de um lado e sombras profundas do outro. Caravaggio e Rembrandt faziam as pessoas nas telas parecerem vivas, quase saindo do quadro para conversar com a gente!",
    emoji: "🕯️",
    color: "from-stone-600 to-amber-800",
    gameTip: "Apague a luz do quarto e ilumine um brinquedo com uma lanterna de lado para ver as sombras!",
    audioIds: ["historia_barroco_01", "artista_caravaggio_01", "artista_rembrandt_01"]
  },
  {
    id: "h-romantic",
    title: "Tempestades, Sonhos e Romantismo 🌊🌩️",
    period: "Romantismo",
    summary: "Quando a natureza selvagem e os grandes sentimentos tomaram conta das telas e da música!",
    story: "Os artistas românticos acreditavam que a emoção e a imaginação eram mais importantes que qualquer regra rígida. Eles pintavam mares agitados, montanhas gigantes, pores do sol dramáticos e aventuras cheias de mistério!",
    emoji: "⛵",
    color: "from-cyan-600 to-slate-800",
    gameTip: "Escolha uma música bem emocionante e desenhe livremente o que ela faz você imaginar!",
    audioIds: ["historia_romantico_01"]
  },
  {
    id: "h-modern-europe",
    title: "O Céu Gira e Dança ✨🌌",
    period: "Arte Moderna · Van Gogh e Frida Kahlo",
    summary: "Artistas que usavam as pinceladas para pintar o vento, o brilho das estrelas e as próprias emoções!",
    story: "Van Gogh achava que as estrelas do céu deviam brilhar tão forte que criavam ondas e redemoinhos de luz! Já a Frida Kahlo morava em uma casa azul vibrante no México e se pintava cercada por seus animaizinhos preferidos: macacos ruidosos e papagaios verdes!",
    emoji: "🌻",
    color: "from-blue-600 to-yellow-500",
    gameTip: "Pinte uma folha usando as cores que representam sua felicidade!",
    audioIds: ["historia_moderno_01", "artista_van_gogh_01", "artista_frida_kahlo_01"]
  },
  {
    id: "h-brazilian-moderns",
    title: "Nosso Brasil Multicultural 🇧🇷🌳",
    period: "Modernismo Brasileiro · Tarsila, Portinari e Amigos",
    summary: "As cores do nosso país, as brincadeiras nas ruas e os monstros engraçados de nossa cultura!",
    story: "Tarsila do Amaral passava as férias na fazenda ouvindo histórias sobre assombrações e sacis. Quando cresceu, desenhou o 'Abaporu'! Seu amigo Portinari adorava pintar meninos soltando pipas, enquanto Anita Malfatti, Di Cavalcanti, Alfredo Volpi e Carybé enchiam nossas telas de festa popular e brasilidade!",
    emoji: "🪁",
    color: "from-green-500 to-yellow-600",
    gameTip: "Faça um desenho usando apenas guache verde, amarelo e azul, como a bandeira do Brasil!",
    audioIds: ["artista_tarsila_01", "artista_portinari_01", "artista_malfatti_01", "artista_volpi_01", "artista_carybe_01"]
  },
  {
    id: "h-modern-indigenous",
    title: "A Arte Sagrada da Floresta 🏹🦜",
    period: "Daiara Tukano e Arte Indígena",
    summary: "As belas e tradicionais pinturas de linhas que protegem quem as usa e contam histórias da mata!",
    story: "A arte indígena não fica presa em museus; ela vive nas cestas de taquara, nos vasos de cerâmica e na pele das pessoas! Daiara Tukano é uma maravilhosa artista indígena contemporânea que pinta murais da altura de prédios inteiros, mostrando a força e a beleza dos cantos sagrados da Amazônia!",
    emoji: "🦜",
    color: "from-teal-500 to-green-700",
    gameTip: "Observe estampas de animais brasileiros e faça um padrão geométrico no seu caderno!",
    audioIds: ["cultura_arte_indigena_01", "cultura_pintura_corporal_indigena_01"]
  },
  {
    id: "h-women-power",
    title: "Palavras, Cores e Casas Coloridas 🏚️🏘️",
    period: "Carolina Maria de Jesus, Francina Ndimande e Arte Africana",
    summary: "Mulheres fantásticas que usaram a escrita e a pintura para transformar o mundo!",
    story: "Carolina Maria de Jesus catava papéis e neles registrava um diário fantástico de resistência e sabedoria! Já na África do Sul, Francina Ndimande pintava as paredes de sua comunidade usando penas de galinha, desenhando triângulos e listras super coloridas em fachadas gigantes!",
    emoji: "🏘️",
    color: "from-pink-500 to-purple-600",
    gameTip: "Pegue papéis velhos que iriam para o lixo e faça um pequeno livrinho de histórias!",
    audioIds: ["cultura_arte_africana_01", "cultura_mascaras_africanas_01", "artista_djanira_01", "artista_georgina_01"]
  }
];

export default function HistorySection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-center md:text-left flex flex-col gap-2">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Histórias Curtas da Arte 📚✨</h1>
          <p className="text-lg text-gray-500 font-bold">
            Viaje no tempo com lendas divertidas, ouça o Pincel Mágico e descubra os segredos dos criadores!
          </p>
        </div>
        <PincelAudioButton
          trackId="historia_resumo_periodos_01"
          label="Ouvir Resumo da Linha do Tempo"
        />
      </div>

      <div className="grid gap-6">
        {artHistoryStories.map((story) => {
          const isExpanded = expandedId === story.id;
          return (
            <motion.div
              key={story.id}
              layout
              className={`bg-white rounded-[32px] p-6 md:p-8 border-4 transition-all shadow-md overflow-hidden ${isExpanded ? "border-orange-300" : "border-yellow-50 hover:border-orange-100"}`}
            >
              <div
                onClick={() => setExpandedId(isExpanded ? null : story.id)}
                className="flex items-center gap-6 cursor-pointer justify-between"
              >
                <div className="flex items-center gap-5">
                  <div className={`w-16 h-16 rounded-[20px] bg-linear-to-br ${story.color} flex items-center justify-center text-3xl text-white shadow-inner shrink-0`}>
                    {story.emoji}
                  </div>
                  <div>
                    <span className="text-xs font-black text-orange-500 uppercase tracking-widest">{story.period}</span>
                    <h3 className="text-2xl font-black text-gray-900 leading-tight">{story.title}</h3>
                  </div>
                </div>
                <button className="bg-orange-100 text-orange-600 px-4 py-2 rounded-xl font-black text-sm uppercase shrink-0 cursor-pointer">
                  {isExpanded ? "Fechar" : "Ler!"}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t-2 border-dashed border-yellow-100 space-y-6"
                  >
                    <p className="text-xl text-gray-700 font-bold leading-relaxed">
                      {story.story}
                    </p>

                    {story.audioIds.length > 0 && (
                      <div className="bg-amber-50 p-5 rounded-[24px] border-2 border-amber-200 space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-amber-900 uppercase tracking-wider">
                          <img
                            src={PINCEL_MAGICO_ICON}
                            alt="Pincel Mágico"
                            className="w-5 h-5 rounded-full object-cover border border-amber-400 shrink-0"
                          />
                          Ouça a narração do Pincel Mágico sobre essa época
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {story.audioIds.map((id) => (
                            <PincelAudioButton key={id} trackId={id} compact />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="bg-orange-50 p-6 rounded-[24px] border-2 border-orange-100 space-y-2">
                      <span className="text-xs font-black bg-orange-200 text-orange-700 px-3 py-1 rounded-full uppercase tracking-wider">
                        Desafio no Quintal! 🏡
                      </span>
                      <p className="text-gray-800 font-bold leading-snug">
                        {story.gameTip}
                      </p>
                    </div>

                    <div className="flex justify-between items-center bg-yellow-50 p-4 rounded-xl text-sm font-bold text-gray-600">
                      <span className="flex items-center gap-2 text-orange-500 font-black">
                        <Heart className="w-5 h-5 fill-current text-red-500" /> Curiosidade Histórica
                      </span>
                      <span>Viagem no Tempo Quirino</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
