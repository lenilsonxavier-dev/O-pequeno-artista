import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, RotateCcw, Heart, Star, CheckCircle2, XCircle, HelpCircle, Award, Users, Bot, Palette } from "lucide-react";
import confetti from "canvas-confetti";

export interface QuestionItem {
  pergunta: string;
  opcoes: string[];
  correta: number; // index
}

const ART_QUESTIONS: QuestionItem[] = [
  {
    pergunta: "Qual é o menor elemento das artes visuais?",
    opcoes: ["Cor", "Forma", "Ponto", "Volume"],
    correta: 2
  },
  {
    pergunta: "Uma sequência de pontos forma:",
    opcoes: ["Textura", "Linha", "Cor", "Ritmo"],
    correta: 1
  },
  {
    pergunta: "A textura representa:",
    opcoes: ["Movimento", "Luz", "Sensação de superfície", "Perspectiva"],
    correta: 2
  },
  {
    pergunta: "Qual elemento possui altura e largura?",
    opcoes: ["Linha", "Forma", "Cor", "Ponto"],
    correta: 1
  },
  {
    pergunta: "Vermelho, azul e amarelo são:",
    opcoes: ["Cores secundárias", "Cores primárias", "Cores neutras", "Cores frias"],
    correta: 1
  },
  {
    pergunta: "O que cria sensação de profundidade em um desenho?",
    opcoes: ["Textura", "Ponto", "Perspectiva", "Ritmo"],
    correta: 2
  },
  {
    pergunta: "O contraste entre o claro e o escuro representa:",
    opcoes: ["Cor", "Valor tonal (Luz e Sombra)", "Linha", "Forma"],
    correta: 1
  },
  {
    pergunta: "Quando repetimos linhas ou formas de maneira organizada criamos:",
    opcoes: ["Volume", "Equilíbrio", "Ritmo e Padrão", "Contraste"],
    correta: 2
  },
  {
    pergunta: "O espaço tridimensional ocupado por um objeto é chamado de:",
    opcoes: ["Cor", "Textura", "Linha", "Volume"],
    correta: 3
  },
  {
    pergunta: "Romero Britto é famoso mundialmente por qual estilo de arte?",
    opcoes: ["Pop Art vibrante com padrões e cores alegres", "Esculturas de pedra cinza", "Pinturas de escuridão", "Desenhos preto e branco sem cor"],
    correta: 0
  },
  {
    pergunta: "Quais são elementos marcantes nas obras de Romero Britto?",
    opcoes: ["Corações, traços pretos marcantes e cores vivas", "Formatos tristes", "Apenas sombras escuras", "Linhas apagadas"],
    correta: 0
  }
];

interface TicTacToeGameProps {
  onAddPoints: (pts: number) => void;
}

function playAudioEffect(type: "correct" | "wrong" | "win" | "click") {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === "click") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === "correct") {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.2);
      });
    } else if (type === "wrong") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === "win") {
      const notes = [440, 554.37, 659.25, 880, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.25, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.35);
      });
    }
  } catch (e) {
    // Ignored
  }
}

export default function TicTacToeGame({ onAddPoints }: TicTacToeGameProps) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [cellQuestions, setCellQuestions] = useState<QuestionItem[]>([]);
  const [activeCellIndex, setActiveCellIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<"correct" | "wrong" | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [winner, setWinner] = useState<"X" | "O" | "draw" | null>(null);
  const [rewardClaimed, setRewardClaimed] = useState<boolean>(false);

  // Initialize questions mapping for cells
  const initGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinningLine(null);
    setWinner(null);
    setActiveCellIndex(null);
    setSelectedOption(null);
    setAnswerFeedback(null);
    setRewardClaimed(false);

    // Shuffle question bank
    const shuffled = [...ART_QUESTIONS].sort(() => Math.random() - 0.5);
    setCellQuestions(shuffled.slice(0, 9));
  };

  useEffect(() => {
    initGame();
  }, []);

  // Check winner
  const checkWinner = (currentBoard: (string | null)[]) => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return { winnerPlayer: currentBoard[a] as "X" | "O", line: pattern };
      }
    }

    if (currentBoard.every(cell => cell !== null)) {
      return { winnerPlayer: "draw" as const, line: null };
    }

    return null;
  };

  // When a player clicks an unplaced cell
  const handleCellClick = (index: number) => {
    if (board[index] !== null || winner !== null || activeCellIndex !== null) return;
    playAudioEffect("click");
    setActiveCellIndex(index);
    setSelectedOption(null);
    setAnswerFeedback(null);
  };

  // Submit question answer
  const handleAnswerSubmit = (optionIndex: number) => {
    if (activeCellIndex === null || answerFeedback !== null) return;
    setSelectedOption(optionIndex);

    const question = cellQuestions[activeCellIndex];
    if (optionIndex === question.correta) {
      setAnswerFeedback("correct");
      playAudioEffect("correct");

      setTimeout(() => {
        const newBoard = [...board];
        newBoard[activeCellIndex] = currentPlayer;
        setBoard(newBoard);

        const result = checkWinner(newBoard);
        if (result) {
          setWinner(result.winnerPlayer);
          if (result.line) setWinningLine(result.line);
          playAudioEffect("win");

          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 }
          });

          if (!rewardClaimed) {
            onAddPoints(100);
            setRewardClaimed(true);
          }
        } else {
          setCurrentPlayer(prev => (prev === "X" ? "O" : "X"));
        }

        setActiveCellIndex(null);
        setSelectedOption(null);
        setAnswerFeedback(null);
      }, 1200);
    } else {
      setAnswerFeedback("wrong");
      playAudioEffect("wrong");

      setTimeout(() => {
        setSelectedOption(null);
        setAnswerFeedback(null);
      }, 1400);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner Romero Britto style */}
      <div className="bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 rounded-[32px] p-6 md:p-8 text-gray-900 border-4 border-black shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-md">
              <Palette className="w-4 h-4 text-pink-400" /> Estilo Romero Britto
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_3px_0_#000] tracking-tight">
              Jogo da Velha Pop Art! 💖⭐
            </h2>
            <p className="text-gray-900 font-extrabold text-sm md:text-base max-w-xl bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl border-2 border-black">
              Responda às perguntas sobre artes visuais para conquistar as casas no tabuleiro com Corações (❌) e Estrelas (⭕)!
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/95 p-4 rounded-2xl border-3 border-black shadow-lg shrink-0">
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500 rounded-2xl border-2 border-black flex items-center justify-center text-white text-2xl font-black shadow-sm mx-auto">
                💖
              </div>
              <span className="text-xs font-black uppercase text-gray-800 mt-1 block">Jogador X</span>
            </div>
            <span className="font-black text-xl text-gray-400">VS</span>
            <div className="text-center">
              <div className="w-12 h-12 bg-cyan-400 rounded-2xl border-2 border-black flex items-center justify-center text-gray-900 text-2xl font-black shadow-sm mx-auto">
                ⭐
              </div>
              <span className="text-xs font-black uppercase text-gray-800 mt-1 block">Jogador O</span>
            </div>
          </div>
        </div>
      </div>

      {/* Game Turn & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-yellow-50 p-4 rounded-3xl border-3 border-yellow-300 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Vez de Jogar:</span>
          <div className={`px-5 py-2 rounded-2xl border-3 border-black font-black text-sm flex items-center gap-2 shadow-sm ${
            currentPlayer === "X" ? "bg-pink-500 text-white" : "bg-cyan-400 text-gray-900"
          }`}>
            <span>{currentPlayer === "X" ? "💖 Jogador ❌ (Coração)" : "⭐ Jogador ⭕ (Estrela)"}</span>
          </div>
        </div>

        <button
          onClick={initGame}
          className="bg-orange-500 hover:bg-orange-600 text-white font-black px-5 py-2.5 rounded-2xl border-2 border-black shadow-[0_4px_0_0_#000] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 text-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reiniciar Jogo
        </button>
      </div>

      {/* 3x3 Tic Tac Toe Grid Board */}
      <div className="max-w-md mx-auto aspect-square bg-yellow-300 p-4 rounded-[36px] border-4 border-black shadow-[0_10px_0_0_#000] relative">
        <div className="grid grid-cols-3 grid-rows-3 gap-3 w-full h-full">
          {board.map((cellValue, idx) => {
            const isWinningCell = winningLine?.includes(idx);

            return (
              <motion.button
                key={idx}
                whileHover={{ scale: cellValue === null ? 1.03 : 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCellClick(idx)}
                disabled={cellValue !== null || winner !== null}
                className={`relative w-full h-full rounded-2xl border-3 border-black font-black text-4xl flex items-center justify-center transition-all cursor-pointer select-none shadow-[0_5px_0_0_rgba(0,0,0,0.8)] ${
                  isWinningCell
                    ? "bg-green-400 border-green-950 scale-105 ring-4 ring-green-300 z-10"
                    : cellValue === "X"
                    ? "bg-pink-400 text-white"
                    : cellValue === "O"
                    ? "bg-cyan-300 text-gray-900"
                    : "bg-white hover:bg-amber-100"
                }`}
              >
                {cellValue === "X" && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="drop-shadow-md">
                    💖
                  </motion.span>
                )}
                {cellValue === "O" && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="drop-shadow-md">
                    ⭐
                  </motion.span>
                )}
                {cellValue === null && (
                  <span className="text-xs font-black text-amber-800/40 opacity-50 flex flex-col items-center gap-0.5">
                    <HelpCircle className="w-5 h-5" />
                    <span>Casa {idx + 1}</span>
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Question Modal Dialog */}
      <AnimatePresence>
        {activeCellIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-amber-50 rounded-[36px] p-6 md:p-8 max-w-lg w-full border-4 border-black shadow-[0_12px_0_0_#000] space-y-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b-3 border-black pb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center text-sm ${
                    currentPlayer === "X" ? "bg-pink-500 text-white" : "bg-cyan-400 text-gray-900"
                  }`}>
                    {currentPlayer === "X" ? "💖" : "⭐"}
                  </div>
                  <span className="font-black text-sm uppercase text-gray-900">
                    Desafio do Jogador {currentPlayer === "X" ? "X (Coração)" : "O (Estrela)"}
                  </span>
                </div>
                <span className="bg-yellow-300 font-black text-xs px-3 py-1 rounded-full border-2 border-black">
                  Casa #{activeCellIndex + 1}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 leading-snug">
                  {cellQuestions[activeCellIndex]?.pergunta}
                </h3>
              </div>

              <div className="space-y-2.5">
                {cellQuestions[activeCellIndex]?.opcoes.map((opcao, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrect = optIdx === cellQuestions[activeCellIndex].correta;

                  let optStyle = "bg-white text-gray-900 border-2 border-black hover:bg-yellow-100 shadow-[0_4px_0_0_#000]";
                  if (answerFeedback && isSelected) {
                    if (answerFeedback === "correct") {
                      optStyle = "bg-green-400 text-green-950 border-2 border-black shadow-[0_4px_0_0_#000]";
                    } else {
                      optStyle = "bg-red-400 text-white border-2 border-black shadow-[0_4px_0_0_#000]";
                    }
                  } else if (answerFeedback && isCorrect) {
                    optStyle = "bg-green-200 text-green-900 border-2 border-black";
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={answerFeedback !== null}
                      onClick={() => handleAnswerSubmit(optIdx)}
                      className={`w-full p-4 rounded-2xl text-left font-black text-sm md:text-base transition-all flex items-center gap-3 cursor-pointer ${optStyle}`}
                    >
                      <span className="w-7 h-7 rounded-full bg-yellow-300 border-2 border-black text-xs font-black flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{opcao}</span>
                      {answerFeedback && isSelected && answerFeedback === "correct" && (
                        <CheckCircle2 className="w-6 h-6 text-green-900 shrink-0" />
                      )}
                      {answerFeedback && isSelected && answerFeedback === "wrong" && (
                        <XCircle className="w-6 h-6 text-white shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answerFeedback === "correct" && (
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-green-100 border-2 border-green-600 p-3 rounded-2xl text-center text-green-900 font-black text-sm flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" /> RESPOSTA CORRETA! Casa conquistada! 🎉
                </motion.div>
              )}

              {answerFeedback === "wrong" && (
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-red-100 border-2 border-red-600 p-3 rounded-2xl text-center text-red-900 font-black text-sm flex items-center justify-center gap-2">
                  <XCircle className="w-5 h-5 text-red-600" /> Resposta Incorreta! Tente novamente!
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Winner Modal */}
      <AnimatePresence>
        {winner !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="bg-yellow-300 rounded-[40px] p-8 md:p-10 max-w-md w-full text-center border-6 border-black shadow-[0_16px_0_0_#000] space-y-6 relative overflow-hidden">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-black flex items-center justify-center mx-auto shadow-md text-5xl">
                {winner === "X" ? "💖" : winner === "O" ? "⭐" : "🤝"}
              </div>

              <div className="space-y-2">
                <span className="bg-black text-white font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-yellow-400" /> Resultado do Jogo
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                  {winner === "draw"
                    ? "Deu Velha! 🤝"
                    : `Vitória do Jogador ${winner === "X" ? "X (Coração) 💖" : "O (Estrela) ⭐"}!`}
                </h2>
                <p className="text-gray-900 font-extrabold text-sm">
                  {winner === "draw"
                    ? "Excelente partida! Ambos demonstraram muito conhecimento em artes!"
                    : "Parabéns! Você respondeu corretamente às perguntas e alinhou a trinca no estilo Pop Art!"}
                </p>
              </div>

              <div className="bg-white p-4 rounded-3xl border-3 border-black shadow-inner space-y-1">
                <p className="text-xs font-black text-gray-500 uppercase tracking-widest">Estrelas Bônus Conquistadas</p>
                <p className="text-3xl font-black text-orange-600 flex items-center justify-center gap-2">
                  <Star className="w-8 h-8 text-yellow-500 fill-current" /> +100 Estrelas ⭐
                </p>
              </div>

              <button
                onClick={initGame}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-2xl border-3 border-black text-lg shadow-[0_6px_0_0_#000] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" /> Jogar Novamente
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
