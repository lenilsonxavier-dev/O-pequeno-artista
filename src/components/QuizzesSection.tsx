import { useState } from "react";
import { quizzes, artworks } from "../data";
import { Trophy, CheckCircle2, XCircle, ArrowRight, Play, Star, Sparkles, Puzzle, Heart, Palette, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import PuzzleGame from "./PuzzleGame";
import TicTacToeGame from "./TicTacToeGame";
import ColorLabGame from "./ColorLabGame";
import UniversalArtQuiz from "./UniversalArtQuiz";
import PincelAudioButton from "./PincelAudioButton";
import { getAudiosForArtwork } from "../utils/quirinoAudio";

interface QuizzesSectionProps {
  points: number;
  onAddPoints: (pts: number) => void;
}

export default function QuizzesSection({ points, onAddPoints }: QuizzesSectionProps) {
  const [activeTab, setActiveTab] = useState<"universal" | "quiz" | "puzzle" | "tictactoe" | "colorlab">("universal");
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const activeQuiz = quizzes.find(q => q.id === selectedQuizId);
  const activeArtwork = activeQuiz ? artworks.find(a => a.id === activeQuiz.artworkId) : null;

  const startQuiz = (id: string) => {
    setSelectedQuizId(id);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleAnswerSubmit = (optionIndex: number) => {
    if (hasAnswered || !activeQuiz) return;
    setSelectedOption(optionIndex);
    setHasAnswered(true);

    const isCorrect = optionIndex === activeQuiz.questions[currentQuestionIndex].answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (!activeQuiz) return;
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      // Finished! Plus points!
      const finalRewardPoints = score * 50; 
      onAddPoints(finalRewardPoints);
      setQuizFinished(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20 space-y-6">
      {/* Top Navigation Tabs for Quizzes, Universal Art Quiz, Puzzles, Tic-Tac-Toe & Color Lab */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 p-1.5 bg-yellow-100/80 backdrop-blur-md rounded-2xl max-w-3xl mx-auto border border-yellow-200 shadow-sm">
        <button
          onClick={() => { setActiveTab("universal"); setSelectedQuizId(null); }}
          className={`flex-1 min-w-[130px] py-3 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "universal"
              ? "bg-orange-500 text-white shadow-md scale-102"
              : "text-amber-900 hover:bg-yellow-200/60"
          }`}
        >
          <Globe className="w-4 h-4 text-yellow-300" /> Arte Universal 🎨
        </button>
        <button
          onClick={() => { setActiveTab("quiz"); setSelectedQuizId(null); }}
          className={`flex-1 min-w-[100px] py-3 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "quiz"
              ? "bg-orange-500 text-white shadow-md scale-102"
              : "text-amber-900 hover:bg-yellow-200/60"
          }`}
        >
          <span>🧠</span> Outros Quizzes
        </button>
        <button
          onClick={() => { setActiveTab("puzzle"); setSelectedQuizId(null); }}
          className={`flex-1 min-w-[120px] py-3 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "puzzle"
              ? "bg-orange-500 text-white shadow-md scale-102"
              : "text-amber-900 hover:bg-yellow-200/60"
          }`}
        >
          <Puzzle className="w-4 h-4 text-yellow-200" /> Quebra-Cabeças
        </button>
        <button
          onClick={() => { setActiveTab("tictactoe"); setSelectedQuizId(null); }}
          className={`flex-1 min-w-[120px] py-3 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "tictactoe"
              ? "bg-orange-500 text-white shadow-md scale-102"
              : "text-amber-900 hover:bg-yellow-200/60"
          }`}
        >
          <Heart className="w-4 h-4 text-pink-300 fill-current" /> Jogo da Velha
        </button>
        <button
          onClick={() => { setActiveTab("colorlab"); setSelectedQuizId(null); }}
          className={`flex-1 min-w-[130px] py-3 px-3 md:px-4 rounded-xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "colorlab"
              ? "bg-orange-500 text-white shadow-md scale-102"
              : "text-amber-900 hover:bg-yellow-200/60"
          }`}
        >
          <Palette className="w-4 h-4 text-yellow-300" /> Lab. de Cores 🧪
        </button>
      </div>

      {activeTab === "universal" ? (
        <UniversalArtQuiz onAddPoints={onAddPoints} />
      ) : activeTab === "puzzle" ? (
        <PuzzleGame onAddPoints={onAddPoints} />
      ) : activeTab === "tictactoe" ? (
        <TicTacToeGame onAddPoints={onAddPoints} />
      ) : activeTab === "colorlab" ? (
        <ColorLabGame onAddPoints={onAddPoints} />
      ) : (
        <AnimatePresence mode="wait">
          {!selectedQuizId ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <div className="text-center md:text-left flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Super Quizzes das Artes! 🧠🎮</h1>
                <p className="text-base md:text-lg text-gray-500 font-bold">Teste sua genialidade e ganhe muitas estrelas!</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {quizzes.map(quiz => {
                  const art = artworks.find(a => a.id === quiz.artworkId);
                  return (
                    <div
                      key={quiz.id}
                      className="bg-white rounded-[36px] p-8 border-4 border-yellow-100 hover:border-orange-300 transition-all shadow-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-3xl">{art?.emoji || "🎨"}</span>
                          <span className="font-black text-orange-500 text-lg uppercase tracking-wider">{art?.artist || "Tradição"}</span>
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 mb-2">{quiz.title}</h3>
                        <p className="text-gray-500 font-bold mb-6">Contém {quiz.questions.length} perguntas super divertidas!</p>
                      </div>
                      <button
                        onClick={() => startQuiz(quiz.id)}
                        className="w-full bg-orange-500 text-white font-black py-4 rounded-2xl text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 shadow-md hover:scale-103 active:scale-97 cursor-pointer"
                      >
                        <Play className="w-5 h-5 fill-current" /> Começar Jogo!
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-playground"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[40px] p-8 md:p-12 border-8 border-yellow-100 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-4 bg-orange-500" />

              {!quizFinished ? (
                <div className="space-y-8">
                  {/* Header info */}
                  <div className="flex justify-between items-center bg-yellow-50 px-6 py-3 rounded-2xl border border-yellow-200">
                    <span className="font-extrabold text-orange-500 uppercase tracking-wider text-sm">
                      {activeQuiz?.title}
                    </span>
                    <span className="font-black text-gray-700 text-sm">
                      Pergunta {currentQuestionIndex + 1} de {activeQuiz?.questions.length}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden">
                    <div
                      className="bg-orange-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex) / (activeQuiz?.questions.length || 1)) * 100}%` }}
                    />
                  </div>

                  {/* The Question */}
                  <h2 className="text-3xl font-black text-gray-900 leading-tight">
                    {activeQuiz?.questions[currentQuestionIndex].question}
                  </h2>

                  {/* Options list */}
                  <div className="grid gap-4">
                    {activeQuiz?.questions[currentQuestionIndex].options.map((option, idx) => {
                      let btnStyle = "border-4 border-gray-100 bg-gray-50 text-gray-800 hover:border-orange-300";
                      let icon = null;

                      if (hasAnswered) {
                        const isCorrectAnswer = idx === activeQuiz.questions[currentQuestionIndex].answer;
                        const isUserSelection = idx === selectedOption;

                        if (isCorrectAnswer) {
                          btnStyle = "border-4 border-green-500 bg-green-50 text-green-950 font-black";
                          icon = <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />;
                        } else if (isUserSelection) {
                          btnStyle = "border-4 border-red-400 bg-red-50 text-red-950 font-black";
                          icon = <XCircle className="w-6 h-6 text-red-500 shrink-0" />;
                        } else {
                          btnStyle = "border-4 border-gray-100 bg-gray-50 text-gray-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={hasAnswered}
                          onClick={() => handleAnswerSubmit(idx)}
                          className={`w-full p-6 rounded-[24px] text-left text-lg font-bold transition-all flex items-center justify-between gap-4 ${btnStyle} cursor-pointer`}
                        >
                          <span className="leading-snug">{option}</span>
                          {icon}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next button + Pincel audio */}
                  {hasAnswered && activeQuiz && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4"
                    >
                      <PincelAudioButton
                        trackId={getAudiosForArtwork(activeQuiz.artworkId)[0]?.id || "padrao_resposta_01"}
                        label="Ouvir dica do Pincel Mágico"
                        compact
                        onNewDiscovery={() => onAddPoints(10)}
                      />
                      <button
                        onClick={nextQuestion}
                        className="bg-orange-500 text-white font-black px-8 py-4 rounded-2xl hover:bg-orange-600 transition-all flex items-center gap-2 text-xl shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        {currentQuestionIndex < (activeQuiz?.questions.length || 1) - 1 ? (
                          <>Próxima Pergunta <ArrowRight className="w-6 h-6" /></>
                        ) : (
                          <>Concluir Quiz! <Trophy className="w-6 h-6" /></>
                        )}
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 space-y-8">
                  <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce mb-4">
                    <Star className="w-12 h-12 text-orange-500 fill-current" />
                  </div>
                  <h2 className="text-5xl font-black text-gray-900">Quiz Terminado! 🎉</h2>
                  <p className="text-2xl font-bold text-gray-500 max-w-md mx-auto leading-tight">
                    Que sensacional! Você acertou <span className="text-green-500 font-extrabold">{score} de {activeQuiz?.questions.length}</span> perguntas!
                  </p>

                  <div className="bg-orange-50 max-w-sm mx-auto p-6 rounded-3xl border-4 border-dashed border-orange-200">
                    <p className="text-sm font-black text-orange-400 uppercase tracking-widest mb-1">Recompensa</p>
                    <p className="text-3xl font-black text-orange-600">+{score * 50} Estrelas ⭐</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                    <button
                      onClick={() => setSelectedQuizId(null)}
                      className="bg-orange-500 text-white font-black px-8 py-4 rounded-2xl text-xl hover:bg-orange-600 transition-all shadow-md hover:scale-105 cursor-pointer"
                    >
                      Escolher Outro Jogo
                    </button>
                    <Link
                      to="/"
                      className="bg-gray-100 text-gray-700 font-black px-8 py-4 rounded-2xl text-xl hover:bg-gray-200 transition-all text-center flex items-center justify-center"
                    >
                      Voltar ao Início
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

