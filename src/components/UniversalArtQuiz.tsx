import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, RotateCcw, Star, CheckCircle2, XCircle, ArrowRight, Award, Globe, BookOpen } from "lucide-react";
import confetti from "canvas-confetti";
import { getAudiosForUniversalQuiz } from "../utils/quirinoAudio";
import PincelAudioButton from "./PincelAudioButton";

export interface QuestionData {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string; // Keep correct string so option shuffling is easy
  feedback: string;
}

const UNIVERSAL_QUESTIONS_BANK: QuestionData[] = [
  {
    id: "jaider-esbell",
    question: "Jaider Esbell pintou o coração do mundo com cores que parecem mágicas. Quais cores ele usou para representar a floresta?",
    options: ["Verde, azul e amarelo", "Vermelho, preto e branco", "Roxo, laranja e cinza", "Rosa, marrom e dourado"],
    correctAnswer: "Verde, azul e amarelo",
    feedback: "🌿 Isso mesmo! Jaider usou verde, azul e amarelo para mostrar a força da floresta amazônica. Ele acreditava que a natureza tem espírito!"
  },
  {
    id: "tarsila-abaporu",
    question: "Tarsila do Amaral pintou um quadro muito famoso com um personagem de pernas e braços enormes. Qual é o nome dessa obra?",
    options: ["O Abaporu", "A Noite Estrelada", "O Grito", "A Mona Lisa"],
    correctAnswer: "O Abaporu",
    feedback: "🖼️ Acertou! 'Abaporu' é uma das pinturas mais importantes do Brasil. Tarsila gostava de usar cores fortes e formas diferentes para mostrar nossa cultura."
  },
  {
    id: "portinari-murais",
    question: "Candido Portinari pintou murais gigantes sobre a paz e a guerra. Onde estão esses murais?",
    options: ["Na sede da ONU em Nova York", "No Museu do Louvre", "No Cristo Redentor", "Na Biblioteca de São Paulo"],
    correctAnswer: "Na sede da ONU em Nova York",
    feedback: "🌍 Exato! Os murais 'Guerra e Paz' ficam na ONU, em Nova York. Portinari queria mostrar que a paz é muito importante para o mundo."
  },
  {
    id: "frida-duas-fridas",
    question: "Frida Kahlo pintou duas versões de si mesma de mãos dadas. O que essa pintura representa?",
    options: ["Tristeza e força", "Alegria e brincadeira", "Férias na praia", "Um dia na escola"],
    correctAnswer: "Tristeza e força",
    feedback: "💔❤️ Isso! 'As Duas Fridas' mostra sentimentos de tristeza e também força. Frida usou a arte para expressar o que sentia."
  },
  {
    id: "beatriz-milhazes",
    question: "Beatriz Milhazes adora pintar com muitas cores, círculos e flores. Qual palavra melhor descreve suas obras?",
    options: ["Alegres e cheias de energia", "Tristes e escuras", "Geométricas e frias", "Pequenas e sem graça"],
    correctAnswer: "Alegres e cheias de energia",
    feedback: "🎉 Beatriz cria uma verdadeira festa de cores! Suas obras são alegres e cheias de vida, como o próprio Brasil."
  },
  {
    id: "romero-britto",
    question: "Romero Britto ficou famoso por pintar com cores vibrantes e formas felizes. O que ele gosta de espalhar com sua arte?",
    options: ["Felicidade", "Tristeza", "Medo", "Tédio"],
    correctAnswer: "Felicidade",
    feedback: "😊 Romero Britto quer espalhar felicidade pelo mundo! Suas obras coloridas estão em museus e praças de vários países."
  },
  {
    id: "vik-muniz",
    question: "Vik Muniz cria arte com materiais diferentes, como chocolate, lixo e açúcar. Como ele faz para mostrar suas obras?",
    options: ["Ele fotografa as criações", "Ele pinta com pincel", "Ele esculpe em madeira", "Ele canta suas obras"],
    correctAnswer: "Ele fotografa as criações",
    feedback: "📸 Vik Muniz monta as imagens com materiais e depois fotografa! Ele mostra que a arte pode nascer de qualquer lugar, até do lixo."
  },
  {
    id: "da-vinci-mona-lisa",
    question: "Leonardo da Vinci pintou um dos retratos mais famosos do mundo. Qual é o nome dessa pintura?",
    options: ["A Mona Lisa", "A Última Ceia", "O Grito", "A Noite Estrelada"],
    correctAnswer: "A Mona Lisa",
    feedback: "🖼️ Mona Lisa! Leonardo também foi inventor e estudou o corpo humano. Ele era muito curioso e criativo."
  },
  {
    id: "van-gogh-noite",
    question: "Van Gogh pintou um céu cheio de espirais e estrelas brilhantes. Qual é o nome dessa obra?",
    options: ["A Noite Estrelada", "O Quarto", "Girassóis", "O Campo de Trigo"],
    correctAnswer: "A Noite Estrelada",
    feedback: "🌙 'A Noite Estrelada' é uma das pinturas mais famosas do mundo. Van Gogh usava pinceladas fortes para mostrar emoções."
  },
  {
    id: "picasso-cubismo",
    question: "Picasso criou um estilo de arte onde os rostos são vistos de vários ângulos ao mesmo tempo. Como se chama esse estilo?",
    options: ["Cubismo", "Impressionismo", "Surrealismo", "Pop Art"],
    correctAnswer: "Cubismo",
    feedback: "🧊 Cubismo! Picasso gostava de mostrar as pessoas e objetos como se fossem quebra-cabeças, com formas geométricas."
  },
  {
    id: "conceicao-evaristo",
    question: "Conceição Evaristo escreve histórias de mulheres fortes e guerreiras. Qual desses livros é dela?",
    options: ["Olhos d'Água", "Quarto de Despejo", "Dom Casmurro", "O Pequeno Príncipe"],
    correctAnswer: "Olhos d'Água",
    feedback: "📖 'Olhos d'Água' é um livro de contos incríveis! Conceição começou a estudar já adulta e hoje é uma das maiores escritoras do Brasil."
  },
  {
    id: "carolina-maria-jesus",
    question: "Carolina Maria de Jesus escreveu um diário contando sua vida na favela. Qual é o nome desse diário?",
    options: ["Quarto de Despejo", "Coração na Aldeia", "Torto Arado", "A Queda do Céu"],
    correctAnswer: "Quarto de Despejo",
    feedback: "📔 'Quarto de Despejo' mostra a força de Carolina e sua luta pela família. Seu livro emocionou o mundo inteiro!"
  },
  {
    id: "machado-de-assis",
    question: "Machado de Assis foi o primeiro presidente de uma importante instituição brasileira de letras. Qual é o nome dela?",
    options: ["Academia Brasileira de Letras", "Escola de Samba", "Museu de Arte", "Biblioteca Nacional"],
    correctAnswer: "Academia Brasileira de Letras",
    feedback: "📚 A Academia Brasileira de Letras foi fundada por Machado! Ele escreveu livros famosos como 'Dom Casmurro' e 'Memórias Póstumas'."
  },
  {
    id: "daniel-munduruku",
    question: "Daniel Munduruku é um escritor indígena que conta histórias da floresta. Qual é o tema principal de seus livros?",
    options: ["Cultura e natureza indígenas", "Futebol e esportes", "Naves espaciais", "Reis e rainhas"],
    correctAnswer: "Cultura e natureza indígenas",
    feedback: "🌳 Daniel escreve sobre a sabedoria indígena e o respeito à natureza. Ele já escreveu mais de 50 livros para crianças!"
  },
  {
    id: "yayoi-kusama",
    question: "Yayoi Kusama é famosa por usar um padrão que se repete em suas obras. Que padrão é esse?",
    options: ["Bolinhas", "Listras", "Quadrado", "Triângulo"],
    correctAnswer: "Bolinhas",
    feedback: "🔴 Bolinhas! Yayoi cria salas cheias de espelhos e bolinhas que parecem infinitas. Ela diz que as bolinhas a ajudam a espalhar amor."
  },
  {
    id: "daiara-tukano",
    question: "Daiara Tukano pinta murais gigantes em prédios e galerias. O que inspira suas obras de arte?",
    options: ["A floresta, os rios e os cantos sagrados indígenas", "Carros e corridas", "Doces e brinquedos virtuais", "Robôs do futuro"],
    correctAnswer: "A floresta, os rios e os cantos sagrados indígenas",
    feedback: "🌊 Isso! Daiara leva a força dos rios e das tradições indígenas para a grande cidade!"
  },
  {
    id: "dali-relogios",
    question: "Salvador Dalí pintava imagens parecidas com sonhos muito malucos. O que acontecia com os relógios em sua pintura famosa?",
    options: ["Eles pareciam derreter", "Eles viravam robôs", "Eles voavam como pássaros", "Eles explodiam em confete"],
    correctAnswer: "Eles pareciam derreter",
    feedback: "⏰ Incrível! 'A Persistência da Memória' mostra relógios moles derretendo sob o sol do surrealismo!"
  },
  {
    id: "claude-monet",
    question: "Claude Monet adorava pintar ao ar livre observando o sol. O que ele mais gostava de pintar no seu jardim em Giverny?",
    options: ["Nenúfares (flores d'água) e pontes japonesas", "Arranha-céus de metal", "Dinossauros de brinquedo", "Carros antigos"],
    correctAnswer: "Nenúfares (flores d'água) e pontes japonesas",
    feedback: "🌸 Perfeito! Monet pintou centenas de telas mostrando a luz refletida nas flores da água de seu jardim!"
  }
];

interface UniversalArtQuizProps {
  onAddPoints: (pts: number) => void;
}

// Helper to shuffle arrays
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function playQuizAudio(type: "correct" | "wrong" | "win") {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    if (type === "correct") {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.18, ctx.currentTime + idx * 0.08);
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
      osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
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
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.1);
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

export default function UniversalArtQuiz({ onAddPoints }: UniversalArtQuizProps) {
  const [currentQuestions, setCurrentQuestions] = useState<{
    data: QuestionData;
    shuffledOptions: string[];
  }[]>([]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [rewardClaimed, setRewardClaimed] = useState(false);

  // Initialize randomized match
  const startNewQuiz = () => {
    // Shuffle all questions and pick 10
    const shuffledQuestions = shuffleArray(UNIVERSAL_QUESTIONS_BANK).slice(0, 10);
    
    // For each question, shuffle options
    const preparedQuestions = shuffledQuestions.map((q) => ({
      data: q,
      shuffledOptions: shuffleArray(q.options)
    }));

    setCurrentQuestions(preparedQuestions);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setIsFinished(false);
    setRewardClaimed(false);
  };

  useEffect(() => {
    startNewQuiz();
  }, []);

  if (currentQuestions.length === 0) {
    return <div className="text-center p-8 text-amber-900 font-black">Carregando o Quiz da Arte Universal...</div>;
  }

  const currentQ = currentQuestions[currentIndex];

  const handleOptionSelect = (optionText: string) => {
    if (hasAnswered) return;
    setSelectedOption(optionText);
    setHasAnswered(true);

    const isCorrect = optionText === currentQ.data.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      playQuizAudio("correct");
    } else {
      playQuizAudio("wrong");
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < currentQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setIsFinished(true);
      playQuizAudio("win");
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      if (!rewardClaimed) {
        const earnedPoints = score * 20 + 50; // Points based on performance
        onAddPoints(earnedPoints);
        setRewardClaimed(true);
      }
    }
  };

  const letters = ["A", "B", "C", "D"];

  return (
    <div className="space-y-6">
      {/* Quiz Banner Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-[32px] p-6 md:p-8 text-white border-4 border-amber-950 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-amber-100">
              <Globe className="w-4 h-4 text-yellow-300" /> Especial para Crianças de 10 Anos
            </div>
            <h2 className="text-3xl md:text-4xl font-black leading-tight drop-shadow-md">
              🎨 Quiz da Arte Universal 🌟
            </h2>
            <p className="text-amber-100 font-extrabold text-sm md:text-base max-w-xl">
              Teste seus conhecimentos sobre mestres da pintura, escritoras brasileiras e artistas indígenas com perguntas aleatórias a cada partida!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/90 text-gray-900 p-4 rounded-2xl border-3 border-amber-950 shadow-lg shrink-0">
            <Trophy className="w-8 h-8 text-yellow-500 shrink-0" />
            <div>
              <span className="text-xs font-black uppercase text-gray-500 block">Pontuação Atual</span>
              <span className="text-2xl font-black text-amber-600">⭐ {score} Acertos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Question Playground */}
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-amber-50/90 rounded-[36px] p-6 md:p-10 border-4 border-amber-300 shadow-xl space-y-6"
          >
            {/* Top Bar Progress */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs md:text-sm font-black text-amber-900 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-orange-600" /> Pergunta {currentIndex + 1} de {currentQuestions.length}
                </span>
                <span className="bg-yellow-300 px-3 py-1 rounded-full border-2 border-amber-800 text-amber-950">
                  Aleatória #{currentIndex + 1}
                </span>
              </div>

              <div className="w-full bg-amber-200/80 h-3.5 rounded-full overflow-hidden border border-amber-300">
                <motion.div
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / currentQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="bg-white p-6 rounded-3xl border-3 border-amber-200 shadow-sm space-y-2">
              <h3 className="text-xl md:text-2xl font-black text-gray-900 leading-relaxed">
                {currentQ.data.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.shuffledOptions.map((opcaoText, optIdx) => {
                const isSelected = selectedOption === opcaoText;
                const isCorrect = opcaoText === currentQ.data.correctAnswer;

                let btnStyle = "bg-white text-gray-900 border-3 border-amber-300 hover:bg-amber-100/80 shadow-[0_4px_0_0_#d97706]";
                if (hasAnswered) {
                  if (isCorrect) {
                    btnStyle = "bg-green-400 text-green-950 border-3 border-green-800 shadow-[0_4px_0_0_#14532d] font-black";
                  } else if (isSelected) {
                    btnStyle = "bg-red-400 text-white border-3 border-red-800 shadow-[0_4px_0_0_#7f1d1d] font-black";
                  } else {
                    btnStyle = "bg-gray-100 text-gray-400 border-2 border-gray-300 opacity-60";
                  }
                }

                return (
                  <button
                    key={optIdx}
                    disabled={hasAnswered}
                    onClick={() => handleOptionSelect(opcaoText)}
                    className={`w-full p-4 md:p-5 rounded-2xl text-left font-black text-sm md:text-base transition-all flex items-center gap-3.5 cursor-pointer ${btnStyle}`}
                  >
                    <span className="w-8 h-8 rounded-full bg-amber-200 border-2 border-amber-800 text-amber-950 text-xs font-black flex items-center justify-center shrink-0">
                      {letters[optIdx]}
                    </span>
                    <span className="flex-1 leading-snug">{opcaoText}</span>
                    {hasAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-green-950 shrink-0" />}
                    {hasAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-white shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Feedback Box */}
            <AnimatePresence>
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-100 border-3 border-amber-400 p-5 rounded-2xl space-y-3 shadow-sm"
                >
                  <p className="text-sm md:text-base font-extrabold text-amber-950 leading-relaxed flex items-start gap-2">
                    <span className="text-xl">✨</span>
                    <span>{currentQ.data.feedback}</span>
                  </p>

                  {(() => {
                    const matched = getAudiosForUniversalQuiz(currentQ.data.id);
                    const fallbackId =
                      currentQ.data.id === "yayoi-kusama"
                        ? "conceito_ponto_01"
                        : currentQ.data.id === "daiara-tukano"
                        ? "cultura_arte_indigena_01"
                        : null;
                    const trackIds =
                      matched.length > 0
                        ? matched.map((t) => t.id)
                        : fallbackId
                        ? [fallbackId]
                        : [];
                    return (
                      <div className="flex flex-wrap gap-2">
                        {trackIds.map((tid) => (
                          <PincelAudioButton
                            key={tid}
                            trackId={tid}
                            compact
                            onNewDiscovery={() => onAddPoints(10)}
                          />
                        ))}
                        <PincelAudioButton
                          trackId="padrao_resposta_01"
                          label="Recado do Pincel Mágico"
                          compact
                          onNewDiscovery={() => onAddPoints(10)}
                        />
                      </div>
                    );
                  })()}

                  <div className="flex justify-end pt-2">
                    <button
                      onClick={handleNextQuestion}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-3.5 rounded-2xl border-2 border-black text-base shadow-[0_4px_0_0_#000] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 cursor-pointer"
                    >
                      {currentIndex < currentQuestions.length - 1 ? (
                        <>Próxima Pergunta <ArrowRight className="w-5 h-5" /></>
                      ) : (
                        <> Ver Resultado Final <Trophy className="w-5 h-5" /></>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Finished Screen */
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-yellow-300 rounded-[40px] p-8 md:p-12 text-center border-6 border-black shadow-[0_16px_0_0_#000] space-y-6"
          >
            <div className="w-24 h-24 bg-white rounded-full border-4 border-black flex items-center justify-center mx-auto shadow-md text-5xl">
              🏆
            </div>

            <div className="space-y-2">
              <span className="bg-black text-white font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1">
                <Award className="w-4 h-4 text-yellow-400" /> Resultado do Quiz
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
                🎉 Fim do Quiz da Arte Universal!
              </h2>
              <p className="text-gray-900 font-extrabold text-base md:text-lg">
                {score === currentQuestions.length
                  ? "🌟 Perfeito! Você é um verdadeiro mestre e gênio da arte universal!"
                  : score >= 7
                  ? "🎨 Maravilha! Você demonstra muito conhecimento sobre grandes artistas e escritoras!"
                  : "👏 Excelente esforço! Continue explorando a história da arte e da literatura!"}
              </p>
            </div>

            {/* Score Showcase */}
            <div className="bg-white p-6 rounded-3xl border-4 border-black shadow-inner max-w-sm mx-auto space-y-2">
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Sua Pontuação Final</span>
              <p className="text-4xl md:text-5xl font-black text-orange-600">
                {score} / {currentQuestions.length}
              </p>
              <div className="pt-2 border-t border-gray-200">
                <span className="text-xs font-black text-emerald-600 flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-current text-yellow-500" /> +{score * 20 + 50} Estrelas Bônus
                </span>
              </div>
            </div>

            {/* Restart Button */}
            <button
              onClick={startNewQuiz}
              className="w-full max-w-sm mx-auto bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-2xl border-3 border-black text-xl shadow-[0_6px_0_0_#000] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-6 h-6" /> Jogar Novamente (Nova Ordem)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
