import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, RefreshCw, Palette, Star, Info, HelpCircle, Flame, Droplets, Sun, Moon } from "lucide-react";
import confetti from "canvas-confetti";
import PincelAudioButton from "./PincelAudioButton";

export interface ColorItem {
  nome: string;
  hex: string;
  grupo: "primaria" | "secundaria" | "terciaria" | "neutra" | "especial";
  descricao?: string;
}

export const PALETTE_COLORS: ColorItem[] = [
  // Primárias
  { nome: "Vermelho", hex: "#E34234", grupo: "primaria", descricao: "Cor primária quente e cheia de energia!" },
  { nome: "Amarelo", hex: "#F7D44A", grupo: "primaria", descricao: "Cor primária brilhante como o sol!" },
  { nome: "Azul", hex: "#2E5A9C", grupo: "primaria", descricao: "Cor primária serena como o céu e o mar!" },
  
  // Secundárias
  { nome: "Laranja", hex: "#FF8C42", grupo: "secundaria", descricao: "Cor secundária (Vermelho + Amarelo)" },
  { nome: "Verde", hex: "#5FAD56", grupo: "secundaria", descricao: "Cor secundária (Amarelo + Azul)" },
  { nome: "Roxo", hex: "#AA6DC9", grupo: "secundaria", descricao: "Cor secundária (Azul + Vermelho)" },

  // Terciárias
  { nome: "Vermelho-Alaranjado", hex: "#F57C4A", grupo: "terciaria" },
  { nome: "Amarelo-Alaranjado", hex: "#F6AE3D", grupo: "terciaria" },
  { nome: "Amarelo-Esverdeado", hex: "#C9D94B", grupo: "terciaria" },
  { nome: "Verde-Azulado", hex: "#3C9B6B", grupo: "terciaria" },
  { nome: "Azul-Arroxeado", hex: "#5A4A9C", grupo: "terciaria" },
  { nome: "Rosa-Avermelhado", hex: "#D65C8C", grupo: "terciaria" },

  // Neutras & Luz/Sombra
  { nome: "Branco", hex: "#FFFFFF", grupo: "neutra", descricao: "Luz pura! Clareia as cores criando tons pastéis!" },
  { nome: "Preto", hex: "#222222", grupo: "neutra", descricao: "Sombra pura! Escurece as cores criando tons profundos!" },
  { nome: "Marrom", hex: "#8B4513", grupo: "neutra", descricao: "Tom terroso acolhedor!" }
];

const COMPLEMENTARES_MAP: Record<string, { nome: string; hex: string }> = {
  "Vermelho": { nome: "Verde", hex: "#5FAD56" },
  "Vermelho-Alaranjado": { nome: "Verde-Azulado", hex: "#3C9B6B" },
  "Laranja": { nome: "Azul", hex: "#2E5A9C" },
  "Amarelo-Alaranjado": { nome: "Azul-Arroxeado", hex: "#5A4A9C" },
  "Amarelo": { nome: "Roxo", hex: "#AA6DC9" },
  "Amarelo-Esverdeado": { nome: "Rosa-Avermelhado", hex: "#D65C8C" },
  "Verde": { nome: "Vermelho", hex: "#E34234" },
  "Verde-Azulado": { nome: "Vermelho-Alaranjado", hex: "#F57C4A" },
  "Azul": { nome: "Laranja", hex: "#FF8C42" },
  "Azul-Arroxeado": { nome: "Amarelo-Alaranjado", hex: "#F6AE3D" },
  "Roxo": { nome: "Amarelo", hex: "#F7D44A" },
  "Rosa-Avermelhado": { nome: "Amarelo-Esverdeado", hex: "#C9D94B" },
  "Branco": { nome: "Preto", hex: "#222222" },
  "Preto": { nome: "Branco", hex: "#FFFFFF" },
  "Marrom": { nome: "Azul Claro", hex: "#7EC8E3" }
};

interface ColorLabGameProps {
  onAddPoints: (pts: number) => void;
}

function hexToRgb(hex: string) {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const bigint = parseInt(h, 16);
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
}

function mixRgbHex(hex1: string, hex2: string, weight = 0.5) {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const r = Math.round(rgb1.r * (1 - weight) + rgb2.r * weight);
  const g = Math.round(rgb1.g * (1 - weight) + rgb2.g * weight);
  const b = Math.round(rgb1.b * (1 - weight) + rgb2.b * weight);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function calculateMixResult(corA: ColorItem, corB: ColorItem): { nome: string; hex: string; tipo: string; fato: string } {
  const nomes = [corA.nome, corB.nome].sort();
  const chave = nomes[0] + " + " + nomes[1];

  // Regras de misturas pré-definidas da Roda RYB e expandidas
  const regrasEspeciais: Record<string, { nome: string; hex: string; tipo: string; fato: string }> = {
    // Primária + Primária = Secundária
    "Amarelo + Azul": { nome: "Verde", hex: "#5FAD56", tipo: "Cor Secundária", fato: "A união do amarelo radiante com o azul profundo cria o verde da natureza!" },
    "Amarelo + Vermelho": { nome: "Laranja", hex: "#FF8C42", tipo: "Cor Secundária", fato: "Misturar vermelho e amarelo gera um laranja vibrante e quente!" },
    "Azul + Vermelho": { nome: "Roxo", hex: "#AA6DC9", tipo: "Cor Secundária", fato: "Vermelho com azul resulta em um roxo místico e elegante!" },

    // Primária + Secundária = Terciária
    "Amarelo + Laranja": { nome: "Amarelo-Alaranjado", hex: "#F6AE3D", tipo: "Cor Terciária", fato: "Tom solar e cítrico muito usado para pintar pôr do sol!" },
    "Laranja + Vermelho": { nome: "Vermelho-Alaranjado", hex: "#F57C4A", tipo: "Cor Terciária", fato: "Uma cor quente avermelhada com um toque de fogo!" },
    "Roxo + Vermelho": { nome: "Rosa-Avermelhado", hex: "#D65C8C", tipo: "Cor Terciária", fato: "Tom de magenta e magenta frutado!" },
    "Azul + Roxo": { nome: "Azul-Arroxeado", hex: "#5A4A9C", tipo: "Cor Terciária", fato: "Cor violeta profunda, lembrando o céu do crepúsculo!" },
    "Azul + Verde": { nome: "Verde-Azulado", hex: "#3C9B6B", tipo: "Cor Terciária", fato: "O famoso tom turquesa e mar azul esmeralda!" },
    "Amarelo + Verde": { nome: "Amarelo-Esverdeado", hex: "#C9D94B", tipo: "Cor Terciária", fato: "Verde limão refrescante e cheio de luz!" },

    // Misturas com Branco (Clareamento / Tons Pastéis)
    "Branco + Vermelho": { nome: "Rosa Claro", hex: "#FFB6C1", tipo: "Tom Pastel (Matiz + Luz)", fato: "Adicionar branco ao vermelho suaviza a cor para um rosa delicado!" },
    "Amarelo + Branco": { nome: "Amarelo Pastel", hex: "#FFF59D", tipo: "Tom Pastel", fato: "Cria um amarelo suave como creme e manteiga!" },
    "Azul + Branco": { nome: "Azul Céu", hex: "#87CEEB", tipo: "Tom Pastel", fato: "Transforma o azul escuro na cor leve de um dia ensolarado!" },
    "Branco + Verde": { nome: "Verde Menta", hex: "#A8E6CF", tipo: "Tom Pastel", fato: "Verde claro refrescante e relaxante!" },
    "Branco + Roxo": { nome: "Lilás Suave", hex: "#E1BEE7", tipo: "Tom Pastel", fato: "Uma tonalidade lavanda delicada e poética!" },
    "Branco + Laranja": { nome: "Pêssego / Salmão", hex: "#FFDAB9", tipo: "Tom Pastel", fato: "Um tom quente e suave de frutas de verão!" },
    "Branco + Marrom": { nome: "Bege / Café com Leite", hex: "#F5F5DC", tipo: "Neutro Claro", fato: "Clarear o marrom produz tons terrosos suaves!" },

    // Misturas com Preto (Escurecimento / Sombras)
    "Preto + Vermelho": { nome: "Vinho / Vermelho Escuro", hex: "#722F37", tipo: "Tom Escuro (Matiz + Sombra)", fato: "Adicionar sombra ao vermelho produz o tom elegante de bordô!" },
    "Azul + Preto": { nome: "Azul Marinho", hex: "#000080", tipo: "Tom Escuro", fato: "Azul profundo usado para representar a noite estrelada!" },
    "Amarelo + Preto": { nome: "Verde Oliva / Olival", hex: "#556B2F", tipo: "Tom Escuro", fato: "O amarelo misturado ao preto ganha um tom verde oliva terroso único!" },
    "Preto + Verde": { nome: "Verde Musgo Escuro", hex: "#1B4D3E", tipo: "Tom Escuro", fato: "Verde fechado característico de florestas densas!" },
    "Laranja + Preto": { nome: "Castanho / Marrom Queimado", hex: "#8B4513", tipo: "Tom Escuro", fato: "O laranja escurecido vira um marrom aconchegante!" },
    "Preto + Roxo": { nome: "Roxo Noturno", hex: "#301934", tipo: "Tom Escuro", fato: "Tom misterioso de violeta bem fechado!" },
    "Branco + Preto": { nome: "Cinza Neutro", hex: "#808080", tipo: "Neutro Acromático", fato: "A mistura direta de luz e sombra cria o cinza clássico!" },

    // Complementares & Misturas Terrosas (Roda RYB)
    "Laranja + Verde": { nome: "Verde Oliva Terroso", hex: "#6B8E23", tipo: "Mistura Secundária", fato: "Duas cores secundárias juntas criam tons naturais e orgânicos!" },
    "Laranja + Roxo": { nome: "Terracota / Tijolo", hex: "#C05A46", tipo: "Mistura Secundária", fato: "Cria um tom quente parecido com cerâmica e argila!" },
    "Roxo + Verde": { nome: "Verde Petróleo Escuro", hex: "#2F4F4F", tipo: "Mistura Secundária", fato: "Uma combinação profunda rica em mistério visual!" },
    "Verde + Vermelho": { nome: "Marrom Terroso Queimado", hex: "#8B4513", tipo: "Cores Complementares", fato: "Cores opostas no círculo cromático se anulam formando marrom neutro!" },
    "Amarelo + Roxo": { nome: "Ocre Dourado / Acinzentado", hex: "#B78F5A", tipo: "Cores Complementares", fato: "O oposto do amarelo é o roxo; juntos formam um tom neutro rico!" },
    "Azul + Laranja": { nome: "Cinza Quente Terroso", hex: "#8E7B6B", tipo: "Cores Complementares", fato: "Complementares neutras criam belos tons para fundo de telas!" }
  };

  if (regrasEspeciais[chave]) {
    return regrasEspeciais[chave];
  }

  if (corA.nome === corB.nome) {
    return {
      nome: corA.nome,
      hex: corA.hex,
      tipo: "Mesma Cor",
      fato: `Misturar ${corA.nome} com ele mesmo resulta na mesma cor intensa!`
    };
  }

  // Mistura cromática padrão por interpolação RGB
  const mixedHex = mixRgbHex(corA.hex, corB.hex);
  return {
    nome: `${corA.nome} + ${corB.nome}`,
    hex: mixedHex,
    tipo: "Mistura Personalizada",
    fato: `Sua alquimia de cores criou a combinação única de ${corA.nome} e ${corB.nome}!`
  };
}

export default function ColorLabGame({ onAddPoints }: ColorLabGameProps) {
  const [selectedColors, setSelectedColors] = useState<ColorItem[]>([]);
  const [discoveredMixes, setDiscoveredMixes] = useState<Set<string>>(new Set());

  const handleSelectColor = (cor: ColorItem) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440 + selectedColors.length * 200, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      }
    } catch (e) {
      // Ignored
    }

    if (selectedColors.length >= 2) {
      setSelectedColors([cor]);
    } else {
      const newSelected = [...selectedColors, cor];
      setSelectedColors(newSelected);

      if (newSelected.length === 2) {
        const mix = calculateMixResult(newSelected[0], newSelected[1]);
        const mixKey = `${newSelected[0].nome}-${newSelected[1].nome}`;

        if (!discoveredMixes.has(mixKey)) {
          setDiscoveredMixes((prev) => new Set(prev).add(mixKey));
          onAddPoints(20);

          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
          });
        }
      }
    }
  };

  const handleReset = () => {
    setSelectedColors([]);
  };

  const cor1 = selectedColors[0] || null;
  const cor2 = selectedColors[1] || null;
  const mixResult = cor1 && cor2 ? calculateMixResult(cor1, cor2) : null;
  const complementar1 = cor1 ? COMPLEMENTARES_MAP[cor1.nome] || null : null;

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 rounded-[32px] p-6 md:p-8 text-white border-4 border-emerald-950 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-emerald-100">
            <Palette className="w-4 h-4 text-yellow-300" /> Alquimia da Arte
          </div>
          <h2 className="text-3xl md:text-4xl font-black leading-tight drop-shadow-md">
            🧪 Laboratório das Cores 🌈
          </h2>
          <p className="text-emerald-50 font-bold text-sm md:text-base max-w-2xl">
            Clique em duas cores na paleta para misturá-las no tubo de ensaio! Descubra cores primárias, secundárias, terciárias e tons pastéis mágicos!
          </p>
        </div>
        <span className="absolute -right-4 -bottom-6 text-9xl opacity-15 select-none">🎨</span>
      </div>

      {/* Mixing Workbench */}
      <div className="bg-white rounded-[36px] p-6 md:p-8 border-4 border-amber-200 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 bg-amber-50/80 p-6 rounded-[28px] border-2 border-amber-200 shadow-inner">
          {/* Slot 1 */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800">1ª Cor Selecionada</span>
            <div
              className="w-24 h-24 rounded-full border-4 border-gray-900 shadow-md transition-all flex items-center justify-center text-center p-2 text-xs font-black"
              style={{ backgroundColor: cor1 ? cor1.hex : "#E2E8F0" }}
            >
              {!cor1 && <span className="text-gray-400">Escolha Cor 1</span>}
              {cor1 && (
                <span className={`px-2 py-1 rounded-full font-black text-[11px] shadow-sm ${
                  cor1.nome === "Branco" || cor1.nome === "Amarelo" ? "text-gray-900 bg-white/80" : "text-white bg-black/40"
                }`}>
                  {cor1.nome}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-4xl animate-bounce">🖌️</span>
            <span className="text-2xl font-black text-amber-900">+</span>
          </div>

          {/* Slot 2 */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800">2ª Cor Selecionada</span>
            <div
              className="w-24 h-24 rounded-full border-4 border-gray-900 shadow-md transition-all flex items-center justify-center text-center p-2 text-xs font-black"
              style={{ backgroundColor: cor2 ? cor2.hex : "#E2E8F0" }}
            >
              {!cor2 && <span className="text-gray-400">Escolha Cor 2</span>}
              {cor2 && (
                <span className={`px-2 py-1 rounded-full font-black text-[11px] shadow-sm ${
                  cor2.nome === "Branco" || cor2.nome === "Amarelo" ? "text-gray-900 bg-white/80" : "text-white bg-black/40"
                }`}>
                  {cor2.nome}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mix Result Box */}
        <AnimatePresence mode="wait">
          {mixResult ? (
            <motion.div
              key={mixResult.nome}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 text-white rounded-[28px] p-6 border-4 border-yellow-400 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-20 h-20 rounded-full border-4 border-yellow-400 shadow-lg shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: mixResult.hex }}
                >
                  <Sparkles className="w-8 h-8 text-yellow-300 drop-shadow-md animate-spin" style={{ animationDuration: "8s" }} />
                </div>
                <div>
                  <span className="bg-yellow-400 text-gray-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
                    ✨ Resultado: {mixResult.tipo}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-yellow-300 leading-tight">
                    {mixResult.nome}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-300 font-bold mt-1 max-w-md leading-relaxed">
                    {mixResult.fato}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0">
                <PincelAudioButton
                  trackId={
                    mixResult.tipo.includes("Secundária")
                      ? "conceito_cor_03"
                      : mixResult.tipo.includes("Terciária")
                      ? "conceito_cor_04"
                      : mixResult.tipo.includes("Pastel") || mixResult.tipo.includes("Escuro") || mixResult.tipo.includes("Neutro")
                      ? "conceito_cor_07"
                      : mixResult.tipo.includes("Complementares")
                      ? "conceito_harmonia_cores_01"
                      : "conceito_cor_01"
                  }
                  label="Ouvir Pincel Mágico"
                  compact
                  onNewDiscovery={() => onAddPoints(10)}
                />
                <span className="bg-emerald-500/20 text-emerald-300 font-black text-xs px-3 py-2 rounded-xl border border-emerald-500/40 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" /> +20 Estrelas
                </span>
              </div>
            </motion.div>
          ) : (
            <div className="bg-amber-50/50 rounded-[28px] p-6 border-2 border-dashed border-amber-300 text-center text-amber-900 font-bold text-sm">
              ✨ Clique em duas cores da paleta abaixo para ver a mágica da mistura acontecer! ✨
            </div>
          )}
        </AnimatePresence>

        {/* Color Palette Buttons */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Palette className="w-4 h-4 text-orange-500" /> Paleta do Artista (Roda Cromatico RYB)
            </h4>
            <button
              onClick={handleReset}
              className="bg-amber-200 hover:bg-amber-300 text-amber-950 font-black text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Limpar Seleção
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {PALETTE_COLORS.map((cor) => {
              const isSelected1 = cor1?.nome === cor.nome;
              const isSelected2 = cor2?.nome === cor.nome;

              return (
                <button
                  key={cor.nome}
                  onClick={() => handleSelectColor(cor)}
                  className={`relative p-3 rounded-2xl border-3 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group hover:scale-105 active:scale-95 shadow-sm ${
                    isSelected1 || isSelected2
                      ? "border-yellow-400 ring-4 ring-yellow-300 scale-105 shadow-md bg-yellow-100"
                      : "border-gray-200 bg-gray-50 hover:border-amber-400"
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-full border-2 border-gray-900 shadow-md group-hover:rotate-6 transition-transform"
                    style={{ backgroundColor: cor.hex }}
                  />
                  <span className="text-[11px] font-black text-gray-800 text-center leading-tight">
                    {cor.nome}
                  </span>

                  {(isSelected1 || isSelected2) && (
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-black shadow-sm">
                      {isSelected1 ? "1" : "2"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Theory Info Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t-2 border-amber-100">
          <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-200 space-y-2">
            <h5 className="text-xs font-black text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-500" /> Cor Complementar (Oposta no Círculo)
            </h5>
            {cor1 && complementar1 ? (
              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-indigo-100 shadow-sm">
                <div>
                  <span className="text-xs text-gray-500 font-bold block">A cor oposta de {cor1.nome} é:</span>
                  <span className="text-base font-black text-indigo-950">{complementar1.nome}</span>
                </div>
                <div
                  className="w-10 h-10 rounded-full border-2 border-gray-900 shadow-inner"
                  style={{ backgroundColor: complementar1.hex }}
                />
              </div>
            ) : (
              <p className="text-xs text-indigo-700/80 font-bold italic">
                Selecione uma cor para descobrir qual é a sua cor complementar perfeita!
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              <PincelAudioButton trackId="conceito_circulo_cromatico_01" label="Círculo Cromático" compact onNewDiscovery={() => onAddPoints(10)} />
              <PincelAudioButton trackId="conceito_harmonia_cores_01" label="Harmonia" compact onNewDiscovery={() => onAddPoints(10)} />
            </div>
          </div>

          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 space-y-3">
            <h5 className="text-xs font-black text-emerald-900 uppercase tracking-widest flex items-center gap-1.5">
              <Info className="w-4 h-4 text-emerald-600" /> Regra do Artista
            </h5>
            <p className="text-xs text-emerald-900 font-bold leading-relaxed">
              💡 <strong>Dica de Pintura:</strong> Primárias + Secundárias criam cores Terciárias. Misturar cores complementares (como Vermelho e Verde) gera tons neutros terrosos incríveis para sombras!
            </p>
            <div className="flex flex-wrap gap-2">
              <PincelAudioButton trackId="conceito_cor_02" label="Primárias" compact onNewDiscovery={() => onAddPoints(10)} />
              <PincelAudioButton trackId="conceito_cor_05" label="Quentes" compact onNewDiscovery={() => onAddPoints(10)} />
              <PincelAudioButton trackId="conceito_cor_06" label="Frias" compact onNewDiscovery={() => onAddPoints(10)} />
              <PincelAudioButton trackId="conceito_escala_cores_01" label="Escala" compact onNewDiscovery={() => onAddPoints(10)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
