import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, RefreshCw, Eye, Star, CheckCircle2, Play, Award, RotateCcw, Image as ImageIcon } from "lucide-react";
import confetti from "canvas-confetti";

export interface PuzzleItem {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  emoji: string;
  description: string;
}

export const PUZZLE_ITEMS: PuzzleItem[] = [
  {
    id: "puz-1",
    title: "A Grande Onda de Kanagawa",
    artist: "Katsushika Hokusai",
    imageUrl: "https://i.imgur.com/6VvC7Yl.jpg",
    emoji: "🌊",
    description: "A espetacular xilogravura japonesa mostrando a imensa onda em movimento!"
  },
  {
    id: "puz-2",
    title: "O Pé Gigante (Abaporu)",
    artist: "Tarsila do Amaral",
    imageUrl: "https://i.imgur.com/M7lSaXM.jpg",
    emoji: "🌻",
    description: "O gigante mais famoso da arte brasileira sob o sol radiante!"
  },
  {
    id: "puz-3",
    title: "Vertumnus (Imperador Rodolfo II)",
    artist: "Giuseppe Arcimboldo • 1591",
    imageUrl: "https://i.imgur.com/s1Ed4RY.jpg",
    emoji: "🍎",
    description: "O fascinante retrato feito inteiramente com frutas, flores e vegetais!"
  },
  {
    id: "puz-4",
    title: "O Café",
    artist: "Cândido Portinari",
    imageUrl: "https://i.imgur.com/u6cdxuw.jpg",
    emoji: "☕",
    description: "A emblemática pintura retratando a força dos trabalhadores no cafezal!"
  },
  {
    id: "puz-5",
    title: "A Noite Estrelada",
    artist: "Vincent van Gogh",
    imageUrl: "https://i.imgur.com/ianbzK0.jpg",
    emoji: "🌟",
    description: "O vibrante e famoso céu noturno com espirais de luz e estrelas!"
  },
  {
    id: "puz-6",
    title: "Independência ou Morte",
    artist: "Pedro Américo",
    imageUrl: "https://i.imgur.com/GoBvtzG.jpg",
    emoji: "⚔️",
    description: "A monumental pintura histórica da proclamação da independência do Brasil!"
  }
];

interface PuzzleGameProps {
  onAddPoints: (pts: number) => void;
}

function playVictorySound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const startTime = ctx.currentTime + idx * 0.1;
      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  } catch (e) {
    // Audio blocked or unsupported
  }
}

export default function PuzzleGame({ onAddPoints }: PuzzleGameProps) {
  const [selectedPuzzle, setSelectedPuzzle] = useState<PuzzleItem | null>(null);
  const [gridSize, setGridSize] = useState<number>(3); // 2, 3, or 4
  const [board, setBoard] = useState<number[]>([]); // current piece indices on grid
  const [selectedTileIndex, setSelectedTileIndex] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [showGuideLines, setShowGuideLines] = useState<boolean>(true);
  const [movesCount, setMovesCount] = useState<number>(0);
  const [isPuzzleSolved, setIsPuzzleSolved] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(false);

  // Initialize or reshuffle puzzle
  const initPuzzle = (puzzle: PuzzleItem, size: number) => {
    setSelectedPuzzle(puzzle);
    setGridSize(size);
    setMovesCount(0);
    setIsPuzzleSolved(false);
    setIsCompleted(false);
    setRewardClaimed(false);
    setSelectedTileIndex(null);

    const totalTiles = size * size;
    let initialArr = Array.from({ length: totalTiles }, (_, i) => i);
    
    // Shuffle ensuring it doesn't start already solved
    let shuffled: number[] = [];
    let isSolved = true;
    let attempts = 0;

    while (isSolved && attempts < 20) {
      shuffled = [...initialArr].sort(() => Math.random() - 0.5);
      attempts++;
      isSolved = shuffled.every((val, idx) => val === idx);
    }

    setBoard(shuffled);
  };

  // Check completion whenever board changes
  useEffect(() => {
    if (!selectedPuzzle || board.length === 0 || isPuzzleSolved) return;

    const solved = board.every((pieceIdx, tilePos) => pieceIdx === tilePos);
    if (solved) {
      setIsPuzzleSolved(true);
      playVictorySound();
      
      // Fire festive confetti explosions
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 250);

      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.4 },
          shapes: ['star', 'circle'],
          colors: ['#FFD700', '#FF5722', '#4CAF50', '#2196F3', '#9C27B0']
        });
      }, 500);

      // Award stars
      if (!rewardClaimed) {
        const bonusPts = gridSize === 2 ? 50 : gridSize === 3 ? 100 : 150;
        onAddPoints(bonusPts);
        setRewardClaimed(true);
      }

      // Show full artwork first, then trigger celebration modal after 2.2 seconds
      const timer = setTimeout(() => {
        setIsCompleted(true);
      }, 2200);

      return () => clearTimeout(timer);
    }
  }, [board, selectedPuzzle, gridSize, isPuzzleSolved, rewardClaimed, onAddPoints]);

  // Handle tile click/tap for swapping
  const handleTileClick = (index: number) => {
    if (isCompleted) return;

    if (selectedTileIndex === null) {
      setSelectedTileIndex(index);
    } else if (selectedTileIndex === index) {
      // Deselect
      setSelectedTileIndex(null);
    } else {
      // Swap tiles
      const newBoard = [...board];
      const temp = newBoard[selectedTileIndex];
      newBoard[selectedTileIndex] = newBoard[index];
      newBoard[index] = temp;

      setBoard(newBoard);
      setSelectedTileIndex(null);
      setMovesCount(prev => prev + 1);
    }
  };

  // Calculate correct pieces count
  const correctPiecesCount = board.filter((pieceIdx, tilePos) => pieceIdx === tilePos).length;
  const totalPieces = gridSize * gridSize;

  return (
    <div className="space-y-8">
      {!selectedPuzzle ? (
        /* Puzzle Selection Menu */
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-[32px] p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10 max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-yellow-300" /> Atividade Interativa
              </div>
              <h2 className="text-3xl md:text-4xl font-black leading-tight">Quebra-Cabeças das Obras de Arte! 🧩🎨</h2>
              <p className="text-white/90 font-bold text-sm md:text-base">
                Escolha uma pintura famosa, ajuste o nível e encaixe todas as peças para ganhar estrelas cintilantes!
              </p>
            </div>
            <span className="absolute -right-4 -bottom-6 text-9xl opacity-20 select-none">🧩</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUZZLE_ITEMS.map((puzzle) => (
              <motion.div
                key={puzzle.id}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-[28px] border-4 border-yellow-100 hover:border-orange-400 p-5 shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="relative h-48 rounded-[20px] overflow-hidden border-2 border-amber-100 bg-amber-50 shadow-inner">
                    <img 
                      src={puzzle.imageUrl} 
                      alt={puzzle.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-black text-orange-600 shadow-sm flex items-center gap-1">
                      <span>{puzzle.emoji}</span> {puzzle.artist}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 leading-tight">{puzzle.title}</h3>
                    <p className="text-xs text-gray-500 font-bold mt-1 line-clamp-2">{puzzle.description}</p>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <span className="block text-[11px] font-black uppercase tracking-wider text-gray-400 text-center">Escolha a Dificuldade:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => initPuzzle(puzzle, 2)}
                      className="bg-green-500 hover:bg-green-600 text-white font-black py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      2x2 (Fácil)
                    </button>
                    <button
                      onClick={() => initPuzzle(puzzle, 3)}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-black py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      3x3 (Médio)
                    </button>
                    <button
                      onClick={() => initPuzzle(puzzle, 4)}
                      className="bg-purple-500 hover:bg-purple-600 text-white font-black py-2 rounded-xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      4x4 (Desafio)
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        /* Active Puzzle Game Playground */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[36px] p-6 md:p-10 border-8 border-yellow-200 shadow-2xl space-y-6 relative overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-amber-50 p-4 rounded-[24px] border border-amber-200">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selectedPuzzle.emoji}</span>
              <div>
                <h3 className="text-xl font-black text-gray-900">{selectedPuzzle.title}</h3>
                <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">{selectedPuzzle.artist}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-orange-100 text-orange-700 font-black px-3 py-1.5 rounded-xl text-xs flex items-center gap-1">
                <Trophy className="w-4 h-4 text-orange-500" /> Peças: {correctPiecesCount} / {totalPieces}
              </span>
              <span className="bg-purple-100 text-purple-700 font-black px-3 py-1.5 rounded-xl text-xs flex items-center gap-1">
                <RotateCcw className="w-4 h-4 text-purple-500" /> Movimentos: {movesCount}
              </span>
              <button
                onClick={() => setSelectedPuzzle(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-black px-4 py-1.5 rounded-xl text-xs transition-all cursor-pointer"
              >
                Trocar Obras 🎨
              </button>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-black">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer ${
                  showPreview ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Eye className="w-4 h-4" /> {showPreview ? "Ocultar Guia" : "Ver Guia Completo"}
              </button>
              <button
                onClick={() => setShowGuideLines(!showGuideLines)}
                className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer ${
                  showGuideLines ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <ImageIcon className="w-4 h-4" /> {showGuideLines ? "Fundo Sombra ON" : "Fundo Sombra OFF"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-400 uppercase">Grade:</span>
              <button
                onClick={() => initPuzzle(selectedPuzzle, 2)}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${gridSize === 2 ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600"}`}
              >
                2x2
              </button>
              <button
                onClick={() => initPuzzle(selectedPuzzle, 3)}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${gridSize === 3 ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600"}`}
              >
                3x3
              </button>
              <button
                onClick={() => initPuzzle(selectedPuzzle, 4)}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${gridSize === 4 ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600"}`}
              >
                4x4
              </button>
              <button
                onClick={() => initPuzzle(selectedPuzzle, gridSize)}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Embaralhar
              </button>
            </div>
          </div>

          {/* Full Reference Modal / Preview */}
          {showPreview && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-orange-50 p-4 rounded-2xl border-2 border-orange-200 flex flex-col items-center gap-2"
            >
              <p className="text-xs font-black text-orange-800">Imagem Completa de Referência:</p>
              <img 
                src={selectedPuzzle.imageUrl} 
                alt="Guia" 
                className="max-h-56 rounded-xl shadow-md border-2 border-white object-contain" 
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}

          {/* Puzzle Game Grid Board */}
          <div className="max-w-md mx-auto aspect-square relative bg-amber-100 rounded-[28px] p-3 border-4 border-amber-300 shadow-inner">
            {/* Faint Ghost guide in background if enabled and not solved */}
            {showGuideLines && !isPuzzleSolved && (
              <img
                src={selectedPuzzle.imageUrl}
                alt="faint-bg"
                className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] object-cover rounded-[20px] opacity-20 pointer-events-none"
                referrerPolicy="no-referrer"
              />
            )}

            {isPuzzleSolved ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative w-full h-full rounded-[20px] overflow-hidden border-4 border-yellow-400 shadow-2xl bg-gray-900 group"
              >
                <img
                  src={selectedPuzzle.imageUrl}
                  alt={selectedPuzzle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">
                  <span className="bg-yellow-400 text-gray-950 font-black text-xs px-3 py-1 rounded-full w-fit shadow-md flex items-center gap-1.5 uppercase tracking-wider mb-1 animate-pulse">
                    <Sparkles className="w-4 h-4 text-orange-600" /> Obra Integral Completa! ✨
                  </span>
                  <h4 className="text-xl md:text-2xl font-black drop-shadow-md leading-tight">{selectedPuzzle.title}</h4>
                  <p className="text-xs font-bold text-amber-200">{selectedPuzzle.artist}</p>
                </div>
              </motion.div>
            ) : (
              <div
                className="grid gap-1.5 w-full h-full relative z-10"
                style={{
                  gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`
                }}
              >
                {board.map((pieceIndex, tilePosition) => {
                  const isSelected = selectedTileIndex === tilePosition;
                  const isCorrect = pieceIndex === tilePosition;

                  // Calculate background position percentage for pieceIndex
                  const r = Math.floor(pieceIndex / gridSize);
                  const c = pieceIndex % gridSize;
                  const posX = gridSize > 1 ? (c / (gridSize - 1)) * 100 : 0;
                  const posY = gridSize > 1 ? (r / (gridSize - 1)) * 100 : 0;

                  return (
                    <motion.button
                      key={tilePosition}
                      whileHover={{ scale: 0.98 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => handleTileClick(tilePosition)}
                      className={`relative w-full h-full rounded-xl overflow-hidden border-2 transition-all cursor-pointer select-none ${
                        isSelected
                          ? "border-yellow-400 ring-4 ring-yellow-300 z-20 scale-105 shadow-xl"
                          : isCorrect
                          ? "border-green-400 ring-2 ring-green-300/60"
                          : "border-white/80 hover:border-orange-300 shadow-sm"
                      }`}
                      style={{
                        backgroundImage: `url("${selectedPuzzle.imageUrl}")`,
                        backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                        backgroundPosition: `${posX}% ${posY}%`
                      }}
                    >
                      {/* Correct piece checkmark indicator */}
                      {isCorrect && (
                        <div className="absolute top-1 right-1 bg-green-500 text-white rounded-full p-0.5 shadow-md">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      )}

                      {/* Selection halo */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-yellow-400/20 animate-pulse border-2 border-yellow-400 rounded-xl flex items-center justify-center">
                          <span className="bg-yellow-400 text-gray-900 font-black text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                            Selecionado
                          </span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          <p className="text-center text-xs text-gray-500 font-bold">
            {isPuzzleSolved 
              ? "✨ Parabéns! A obra completa foi revelada em toda a sua beleza!"
              : "💡 Dica: Toque em uma peça para selecioná-la e depois em outra para trocá-las de lugar!"}
          </p>

          {/* Victory Celebration Modal */}
          <AnimatePresence>
            {isCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
              >
                <div className="bg-white rounded-[40px] p-6 md:p-8 max-w-lg w-full text-center border-8 border-yellow-300 shadow-2xl space-y-5 relative overflow-hidden animate-bounce-short my-auto">
                  <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-400" />

                  {/* Completed Artwork Preview inside Modal */}
                  <div className="relative h-48 md:h-56 rounded-[24px] overflow-hidden border-4 border-amber-200 shadow-md bg-amber-50 mx-auto">
                    <img 
                      src={selectedPuzzle.imageUrl} 
                      alt={selectedPuzzle.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-3 text-white text-left">
                      <span className="text-[11px] font-black uppercase text-yellow-300">{selectedPuzzle.artist}</span>
                      <h3 className="text-lg font-black leading-tight">{selectedPuzzle.title}</h3>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="bg-orange-100 text-orange-600 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-orange-500" /> Parabéns, Pequeno Artista!
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
                      Quebra-Cabeça Concluído! 🎉
                    </h2>
                    <p className="text-gray-600 font-bold text-xs md:text-sm">
                      Você completou a pintura em apenas <span className="text-orange-600 font-extrabold">{movesCount} movimentos</span>!
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-3xl border-4 border-dashed border-amber-300 shadow-sm space-y-1">
                    <p className="text-xs font-black text-amber-600 uppercase tracking-widest">Recompensa Conquistada</p>
                    <p className="text-2xl md:text-3xl font-black text-orange-600 flex items-center justify-center gap-2">
                      <Star className="w-7 h-7 text-yellow-500 fill-current animate-spin" style={{ animationDuration: "6s" }} />
                      +{gridSize === 2 ? 50 : gridSize === 3 ? 100 : 150} Estrelas ⭐
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
                    <button
                      onClick={() => setIsCompleted(false)}
                      className="bg-amber-100 text-amber-900 hover:bg-amber-200 font-black px-5 py-3 rounded-2xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-amber-700" /> Admirar Obra na Tela 🎨
                    </button>
                    <button
                      onClick={() => initPuzzle(selectedPuzzle, gridSize)}
                      className="bg-orange-500 text-white font-black px-5 py-3 rounded-2xl hover:bg-orange-600 transition-all shadow-md text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" /> Jogar Novamente
                    </button>
                    <button
                      onClick={() => setSelectedPuzzle(null)}
                      className="bg-yellow-400 text-gray-900 font-black px-5 py-3 rounded-2xl hover:bg-yellow-500 transition-all shadow-md text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4" /> Outras Obras
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
