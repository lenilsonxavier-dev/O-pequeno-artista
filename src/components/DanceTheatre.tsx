import { useState } from "react";
import { Sparkles, Star, Moon, Sun, Music, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import PincelAudioButton from "./PincelAudioButton";
import { PINCEL_MAGICO_ICON } from "../utils/quirinoAudio";

interface Tradition {
  id: string;
  name: string;
  emoji: string;
  color: string;
  songtext: string;
  choreography: string;
  items: string[];
  audioId: string;
  extraAudioIds?: string[];
}

const traditions: Tradition[] = [
  {
    id: "boi",
    name: "Bumba Meu Boi 🐂",
    emoji: "🐂",
    color: "bg-red-500",
    songtext: "É boi! É boi! É bumba de Maranhão! O Boi do Quirino dança no terreiro da nossa escola!",
    choreography: "Dê três pulinhos felizes para o lado esquerdo, balance os ombros e gire como um boizinho faceiro!",
    items: ["Boi de Fitas", "Catirina", "Pajé Curador", "Seu Francisco"],
    audioId: "danca_bumba_meu_boi_01",
    extraAudioIds: ["conceito_danca_01", "teatro_rua_01"]
  },
  {
    id: "marinho",
    name: "Cavalo Marinho 🐴",
    emoji: "🐴",
    color: "bg-blue-500",
    songtext: "O Cavalo Marinho chegou na cidade! Chapéu de fita, pandeiro e pandeireiro!",
    choreography: "Finja estar cavalgando em um cavalinho de cabo de vassoura de ouro! Salte e grite: UHUU!",
    items: ["Galante", "Mateus da gaita", "Pandeiristas", "Cavaleiros"],
    audioId: "danca_cavalo_marinho_01",
    extraAudioIds: ["teatro_rua_01", "conceito_instrumentos_01"]
  },
  {
    id: "caboclos",
    name: "Caboclinhos 🏹",
    emoji: "🏹",
    color: "bg-emerald-500",
    songtext: "Nas matas de Pernambuco, as setas cantam e o arco faz estalar no ritmo da flauta!",
    choreography: "Agache-se como um guerreiro na floresta, estale os dedos e pule bem rápido batendo palmas no chão!",
    items: ["Chefe da Tribo", "Flautistas", "Caciques", "Pequenos Caboclos"],
    audioId: "danca_caboclinho_01",
    extraAudioIds: ["conceito_ritmo_01"]
  },
  {
    id: "coco",
    name: "Coco de Roda 🥥",
    emoji: "🥥",
    color: "bg-yellow-500",
    songtext: "Quebra coco, joga a casca fora! É na batida do tamanco de madeira agora!",
    choreography: "Bata o pé direito no chão duas vezes fortes (Plac, Plac), depois dê as mãos em roda para quem está do seu lado!",
    items: ["Roda de Crianças", "Mestre Cantor", "Tamancos de Madeira"],
    audioId: "danca_coco_01",
    extraAudioIds: ["danca_sapateado_01"]
  },
  {
    id: "frevo",
    name: "Frevo ☂️",
    emoji: "☂️",
    color: "bg-pink-500",
    songtext: "Com a sombrinha colorida girando no ar, o Frevo faz os pés voarem no ritmo da alegria!",
    choreography: "Segure uma sombrinha imaginária bem alta, dê passinhos rápidos trocando os pés e gire sorrindo!",
    items: ["Passista", "Sombrinha", "Trombone", "Bandeira"],
    audioId: "danca_frevo_01",
    extraAudioIds: ["conceito_tipos_danca_01"]
  },
  {
    id: "samba_roda",
    name: "Samba de Roda 🥁",
    emoji: "🥁",
    color: "bg-amber-500",
    songtext: "Palmas na roda, pandeiro e viola! Todo mundo canta junto no terreiro!",
    choreography: "Forme um círculo, bata palmas bem marcadas e faça um miudinho alegre com os pés no chão!",
    items: ["Sambadeira", "Pandeiro", "Atabaque", "Roda de Palmas"],
    audioId: "danca_samba_roda_01",
    extraAudioIds: ["danca_samba_01", "danca_jongo_01", "artista_heitor_prazeres_01"]
  },
  {
    id: "bale",
    name: "Balé & Jazz ✨",
    emoji: "🩰",
    color: "bg-purple-500",
    songtext: "Na ponta dos pés ou com saltos cheios de energia, o corpo desenha no espaço!",
    choreography: "Estique os braços como asas bem longas, fique na pontinha dos pés e faça um giro bem leve!",
    items: ["Bailarina", "Coreógrafo", "Palco Iluminado", "Música Clássica"],
    audioId: "danca_bale_01",
    extraAudioIds: ["danca_jazz_01", "danca_contemporanea_01", "artista_degas_01"]
  },
  {
    id: "urbana",
    name: "Danças Urbanas & Forró 🎧",
    emoji: "🎧",
    color: "bg-indigo-500",
    songtext: "Das ruas da cidade ao arrasta-pé nordestino, cada ritmo convida o corpo para uma nova dança!",
    choreography: "Misture passos de estátua congelada do Hip-Hop com um giro animado de Forró!",
    items: ["Dançarino Urbano", "Sanfoneiro", "DJ do Ritmo", "Plateia"],
    audioId: "danca_urbana_01",
    extraAudioIds: ["danca_forro_01", "teatro_musical_01"]
  }
];

export default function DanceTheatre({ onAddPoints }: { onAddPoints: (pts: number) => void }) {
  const [selectedTradition, setSelectedTradition] = useState<Tradition>(traditions[0]);

  const [showActors, setShowActors] = useState(true);
  const [showScenery, setShowScenery] = useState(true);
  const [showLights, setShowLights] = useState(true);
  const [showCostumes, setShowCostumes] = useState(true);
  const [pointsClaimed, setPointsClaimed] = useState<string[]>([]);

  const togglePointClaim = (actionId: string) => {
    if (pointsClaimed.includes(actionId)) return;
    setPointsClaimed([...pointsClaimed, actionId]);
    onAddPoints(80);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-center md:text-left flex flex-col gap-2">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Dança e Teatro Mágico 🎭💃</h1>
          <p className="text-lg text-gray-500 font-bold">
            Gerencie seu palco virtual, ouça o Pincel Mágico e dance as tradições brasileiras e do mundo!
          </p>
        </div>
        <PincelAudioButton trackId="conceito_objetivos_danca_01" label="Por que Dançamos?" />
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Stage Simulator Settings (Left Column) */}
        <div className="bg-white rounded-[32px] p-6 md:p-8 border-4 border-yellow-100 shadow-md space-y-8 h-fit">
          <div>
            <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <Star className="text-yellow-500 fill-current w-5 h-5" /> 1. Escolha a Festa ou Estilo:
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {traditions.map((trad) => (
                <button
                  key={trad.id}
                  onClick={() => setSelectedTradition(trad)}
                  className={`py-3 px-2.5 rounded-2xl font-black text-xs text-center border-2 transition-all cursor-pointer ${
                    selectedTradition.id === trad.id
                      ? "bg-orange-500 border-orange-600 text-white shadow-md scale-102"
                      : "bg-gray-50 border-gray-100 text-gray-700 hover:border-orange-200"
                  }`}
                >
                  <span className="text-xl block mb-1">{trad.emoji}</span>
                  {trad.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="text-yellow-500 fill-current w-5 h-5" /> 2. Elementos de Teatro:
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setShowActors(!showActors)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all cursor-pointer ${showActors ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🎭 Personagens/Atores</span>
                <span>{showActors ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>

              <button
                onClick={() => setShowScenery(!showScenery)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all cursor-pointer ${showScenery ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🌳 Cenário Natural</span>
                <span>{showScenery ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>

              <button
                onClick={() => setShowLights(!showLights)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all cursor-pointer ${showLights ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>☀️ Iluminação (Sol/Lua)</span>
                <span>{showLights ? "DIA ☀️" : "NOITE 🌙"}</span>
              </button>

              <button
                onClick={() => setShowCostumes(!showCostumes)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border-2 font-black text-sm transition-all cursor-pointer ${showCostumes ? "bg-green-50 border-green-400 text-green-900" : "bg-gray-50 border-gray-100 text-gray-400"}`}
              >
                <span>🎀 Fitas e Adereços</span>
                <span>{showCostumes ? "LIGADO! 🌟" : "DESLIGADO"}</span>
              </button>
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 space-y-2">
              <span className="text-xs font-black text-gray-500 uppercase">Curiosidades de Teatro:</span>
              <div className="flex flex-wrap gap-2">
                <PincelAudioButton trackId="teatro_sombras_01" compact />
                <PincelAudioButton trackId="teatro_musical_01" compact />
              </div>
            </div>
          </div>
        </div>

        {/* Visual Palco Virtual (Middle and Right Column combined) */}
        <div className="lg:col-span-2 space-y-8">
          <div className={`w-full rounded-[48px] border-8 border-white shadow-2xl relative overflow-hidden transition-all duration-500 h-[390px] p-6 flex flex-col justify-between ${showLights ? "bg-linear-to-b from-sky-400 to-amber-100" : "bg-linear-to-b from-indigo-950 to-indigo-800"}`}>
            {showLights ? (
              <Sun className="w-16 h-16 text-yellow-300 fill-current animate-spin [animation-duration:12s] absolute top-6 right-8" />
            ) : (
              <Moon className="w-14 h-14 text-yellow-100 fill-current absolute top-6 right-8 animate-pulse" />
            )}

            {showScenery && (
              <div className="absolute bottom-12 left-0 w-full flex justify-between px-6 pointer-events-none opacity-90">
                <span className="text-6xl select-none">🌴</span>
                <span className="text-6xl select-none">🎄</span>
                <span className="text-5xl select-none">🌵</span>
                <span className="text-6xl select-none">🌴</span>
              </div>
            )}

            {showCostumes && (
              <div className="absolute top-1 left-0 w-full flex justify-around select-none">
                <span className="text-2xl text-yellow-300 animate-bounce">🎀</span>
                <span className="text-2xl text-pink-400 animate-bounce [animation-delay:0.3s]">🎀</span>
                <span className="text-2xl text-cyan-400 animate-bounce [animation-delay:0.6s]">🎀</span>
                <span className="text-2xl text-purple-400 animate-bounce [animation-delay:0.2s]">🎀</span>
              </div>
            )}

            {/* Mid stage message sound track with live Pincel audio */}
            <div className="bg-black/50 backdrop-blur-xs p-4 rounded-2xl max-w-lg mx-auto text-center border border-white/20 z-10 space-y-2.5">
              <span className="text-xs font-black text-yellow-400 uppercase tracking-widest block">📢 Trilha Sonora do Palco:</span>
              <p className="text-white text-sm sm:text-base font-bold leading-tight flex items-center justify-center gap-2">
                <Music className="w-4 h-4 text-pink-300 shrink-0" />
                "{selectedTradition.songtext}"
              </p>
              <div className="flex justify-center">
                <PincelAudioButton
                  trackId={selectedTradition.audioId}
                  compact
                  label={`Pincel Mágico: ${selectedTradition.name}`}
                />
              </div>
            </div>

            {/* Actors/Characters in action */}
            <div className="flex justify-center items-end gap-4 sm:gap-6 h-36 z-10 select-none relative flex-wrap">
              <AnimatePresence>
                {showActors && selectedTradition.items.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ scale: 0, y: 50 }}
                    animate={{
                      scale: 1,
                      y: 0,
                      x: [0, idx % 2 === 0 ? 10 : -10, 0]
                    }}
                    transition={{
                      x: { repeat: Infinity, duration: 1.5 + idx * 0.2, ease: "easeInOut" },
                      scale: { duration: 0.3 }
                    }}
                    exit={{ scale: 0, y: 50 }}
                    className="flex flex-col items-center bg-white/90 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border-2 border-yellow-200 shadow-lg text-center"
                  >
                    <span className="text-2xl sm:text-3xl block filter drop-shadow-md">
                      {item === "Boi de Fitas" ? "🐂" : item === "Catirina" ? "👩‍🌾" : item === "Mateus da gaita" ? "🤡" : selectedTradition.emoji}
                    </span>
                    <span className="text-[10px] uppercase font-black text-gray-800 tracking-tight mt-1">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="w-full bg-linear-to-r from-amber-800 to-amber-700 h-6 rounded-lg border-t-4 border-yellow-400" />
          </div>

          {/* Extra Pincel Audio Links for Selected Tradition */}
          {selectedTradition.extraAudioIds && selectedTradition.extraAudioIds.length > 0 && (
            <div className="bg-white rounded-[28px] p-5 border-4 border-yellow-100 shadow-sm space-y-3">
              <span className="text-xs font-black text-orange-600 uppercase tracking-wider flex items-center gap-2">
                <img
                  src={PINCEL_MAGICO_ICON}
                  alt="Pincel Mágico"
                  className="w-5 h-5 rounded-full object-cover border border-orange-300 shrink-0"
                />
                Aprofunde com o Pincel Mágico sobre este estilo:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedTradition.extraAudioIds.map((id) => (
                  <PincelAudioButton key={id} trackId={id} compact />
                ))}
              </div>
            </div>
          )}

          {/* Choreography Directives / Challenges */}
          <div className="bg-yellow-50 rounded-[32px] p-8 border-4 border-yellow-200 border-dashed space-y-6">
            <div className="flex items-center gap-3">
              <Smile className="w-8 h-8 text-orange-500" />
              <h3 className="text-2xl font-black text-orange-950">Seu Desafio Físico de Coreografia!🕺</h3>
            </div>
            <p className="text-xl font-bold leading-relaxed text-orange-900">
              {selectedTradition.choreography}
            </p>

            <button
              onClick={() => togglePointClaim(selectedTradition.id)}
              disabled={pointsClaimed.includes(selectedTradition.id)}
              className={`w-full py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all cursor-pointer ${pointsClaimed.includes(selectedTradition.id) ? "bg-green-100 text-green-700 border-2 border-green-300" : "bg-orange-500 text-white hover:bg-orange-600 shadow-[0_6px_0_0_#9a3412] active:translate-y-1 active:shadow-none"}`}
            >
              {pointsClaimed.includes(selectedTradition.id) ? (
                <>Desafio Concluído! +80 Desbloqueados ⭐</>
              ) : (
                <>Eu Fiz Essa Dança! (+80 Estrelas ⭐)</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
