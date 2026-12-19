import { useState } from "react";
import { lessons } from "../data";
import { ChevronRight, CheckCircle2, ChevronLeft, ArrowLeft, Film, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import PincelAudioButton from "./PincelAudioButton";
import BrazilianDancesPlaylist from "./BrazilianDancesPlaylist";
import { PINCEL_MAGICO_ICON } from "../utils/quirinoAudio";

const LESSON_STEP_AUDIOS: Record<string, Record<number, { trackIds: string[]; label: string }>> = {
  "l-teatro": {
    0: {
      trackIds: ["conceito_teatro_01", "teatro_dramatico_01"],
      label: "Pincel Mágico explica o Teatro e o Corpo Expressivo:",
    },
    1: {
      trackIds: ["teatro_fantoches_01", "teatro_infantil_01"],
      label: "Pincel Mágico conta sobre Fantoches e Teatro Infantil:",
    },
    2: {
      trackIds: ["conceito_tipos_teatro_01", "historia_teatro_01", "teatro_comedia_01"],
      label: "Explore tipos e história do Teatro com o Pincel Mágico:",
    },
  },
  "l-danca": {
    0: {
      trackIds: ["conceito_danca_01", "danca_coco_01"],
      label: "Pincel Mágico explica a Dança e o Coco de Roda:",
    },
    1: {
      trackIds: ["danca_cavalo_marinho_01", "conceito_elementos_danca_01"],
      label: "Ouça com o Pincel Mágico sobre o Cavalo Marinho e os Elementos da Dança:",
    },
    2: {
      trackIds: ["conceito_ritmo_01", "conceito_intensidade_01", "artista_palavra_cantada_01", "artista_tiqueque_01"],
      label: "Ritmo, Intensidade e Música para Brincar com o Pincel Mágico:",
    },
  },
};

export default function OurClasses({ onAddPoints }: { onAddPoints: (pts: number) => void }) {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [lessonTab, setLessonTab] = useState<"licao" | "videos">("licao");
  const [stepIndex, setStepIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const activeLesson = lessons.find((l) => l.id === selectedLessonId);
  const stepAudioGroup = activeLesson ? LESSON_STEP_AUDIOS[activeLesson.id]?.[stepIndex] : undefined;

  const startLesson = (id: string, initialTab: "licao" | "videos" = "licao") => {
    setSelectedLessonId(id);
    setLessonTab(initialTab);
    setStepIndex(0);
  };

  const handleNextStep = () => {
    if (!activeLesson) return;
    if (stepIndex < activeLesson.steps.length - 1) {
      setStepIndex((p) => p + 1);
    } else {
      if (!completedLessons.includes(activeLesson.id)) {
        setCompletedLessons([...completedLessons, activeLesson.id]);
        onAddPoints(200);
      }
      setSelectedLessonId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20 space-y-12">
      <AnimatePresence mode="wait">
        {!selectedLessonId ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            <div className="text-center md:text-left flex flex-col gap-2">
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">🎒 Nossas Aulas na Escola!</h1>
              <p className="text-lg text-gray-500 font-bold">
                Leia e ouça o Pincel Mágico nas nossas aulas de artes e ganhe 200 estrelas por lição!
              </p>
            </div>

            <div className="grid gap-6">
              {lessons.map((lesson) => {
                const isFinished = completedLessons.includes(lesson.id);
                const introAudio = lesson.id === "l-teatro" ? "conceito_teatro_01" : "conceito_danca_01";
                const hasPlaylist = lesson.id === "l-danca";
                return (
                  <div
                    key={lesson.id}
                    className={`rounded-[32px] p-8 border-4 transition-all shadow-md flex flex-col md:flex-row items-center justify-between gap-6 ${isFinished ? "bg-green-50 border-green-200" : "bg-white border-yellow-100 hover:border-orange-200"}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-[20px] bg-amber-100 flex items-center justify-center text-3xl shrink-0">
                        {lesson.id === "l-teatro" ? "🎭" : "💃"}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-gray-900 leading-tight">{lesson.title}</h3>
                        <p className="text-gray-500 font-bold">{lesson.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <PincelAudioButton trackId={introAudio} compact label="Ouvir introdução do Pincel Mágico" />
                          {hasPlaylist && (
                            <button
                              type="button"
                              onClick={() => startLesson(lesson.id, "videos")}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-xs bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-rose-300 transition-colors cursor-pointer"
                            >
                              <Film className="w-3.5 h-3.5" />
                              <span>Playlist: Danças Brasileiras (10 vídeos)</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 w-full md:w-auto flex-wrap">
                      {isFinished && (
                        <span className="text-green-600 font-black flex items-center gap-1.5 text-base bg-white border border-green-300 px-4 py-2 rounded-full shadow-sm">
                          <CheckCircle2 className="w-5 h-5" /> Concluído!
                        </span>
                      )}
                      <button
                        onClick={() => startLesson(lesson.id, "licao")}
                        className="flex-1 md:flex-none bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-4 rounded-2xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Estudar! <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="lesson-reading-flow"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-[40px] p-6 md:p-10 border-8 border-yellow-100 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-4 bg-orange-500" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <button
                onClick={() => setSelectedLessonId(null)}
                className="inline-flex items-center gap-2 text-orange-500 font-black hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" /> Voltar para Nossas Aulas
              </button>

              {activeLesson?.id === "l-danca" && (
                <div className="inline-flex bg-yellow-100 p-1.5 rounded-2xl border-2 border-yellow-200 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLessonTab("licao")}
                    className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                      lessonTab === "licao"
                        ? "bg-orange-500 text-white shadow-sm"
                        : "text-amber-950 hover:bg-yellow-200/70"
                    }`}
                  >
                    <BookOpen className="w-4 h-4" /> Lição da Aula
                  </button>
                  <button
                    type="button"
                    onClick={() => setLessonTab("videos")}
                    className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                      lessonTab === "videos"
                        ? "bg-orange-500 text-white shadow-sm"
                        : "text-amber-950 hover:bg-yellow-200/70"
                    }`}
                  >
                    <Film className="w-4 h-4" /> Danças Brasileiras (10)
                  </button>
                </div>
              )}
            </div>

            {activeLesson && (
              activeLesson.id === "l-danca" && lessonTab === "videos" ? (
                <BrazilianDancesPlaylist onAddPoints={onAddPoints} />
              ) : (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-orange-500 uppercase text-xs sm:text-sm tracking-wider">
                      {activeLesson.title}
                    </span>
                    <span className="font-black text-gray-400 text-xs sm:text-sm tabular-nums">
                      Parte {stepIndex + 1} de {activeLesson.steps.length}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100">
                    <div
                      className="bg-orange-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${((stepIndex + 1) / activeLesson.steps.length) * 100}%` }}
                    />
                  </div>

                  {/* Illustrated Step Card */}
                  <div className="bg-orange-50 rounded-[32px] p-8 md:p-12 border-4 border-orange-100 text-center space-y-6 relative overflow-hidden">
                    <span className="text-8xl block animate-bounce [animation-delay:0.1s] select-none">
                      {activeLesson.steps[stepIndex].emoji}
                    </span>
                    <h2 className="text-3xl font-black text-orange-950">
                      {activeLesson.steps[stepIndex].title}
                    </h2>
                    <p className="text-xl md:text-2xl text-orange-900 font-bold leading-relaxed max-w-2xl mx-auto">
                      {activeLesson.steps[stepIndex].text}
                    </p>
                  </div>

                  {/* Pincel Audio Cards for this lesson step */}
                  {stepAudioGroup && (
                    <div className="bg-yellow-50 border-3 border-yellow-200 rounded-[28px] p-5 space-y-3">
                      <div className="flex items-center gap-2 text-sm font-black text-orange-900">
                        <img
                          src={PINCEL_MAGICO_ICON}
                          alt="Pincel Mágico"
                          className="w-6 h-6 rounded-full object-cover border border-amber-400 shrink-0"
                        />
                        <span>{stepAudioGroup.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {stepAudioGroup.trackIds.map((id) => (
                          <PincelAudioButton key={id} trackId={id} compact />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick callout to open Brazilian Dances Playlist during class */}
                  {activeLesson.id === "l-danca" && (
                    <div className="bg-rose-50 border-3 border-rose-200 rounded-[28px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="font-black text-base text-rose-950 flex items-center gap-2">
                          <Film className="w-5 h-5 text-rose-600 shrink-0" />
                          <span>Playlist: Danças Brasileiras para Aula</span>
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-rose-900">
                          Assista com a turma aos 10 vídeos de Cavalo Marinho, Caboclinho, Frevo, Maracatu, Jongo, Coco e muito mais!
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLessonTab("videos")}
                        className="bg-rose-500 hover:bg-rose-600 text-white font-black text-sm px-5 py-3 rounded-2xl shadow-sm shrink-0 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Film className="w-4 h-4" /> Exibir Vídeos
                      </button>
                    </div>
                  )}

                  {/* Navigation Buttons inside lesson */}
                  <div className="flex justify-between items-center pt-4">
                    <button
                      disabled={stepIndex === 0}
                      onClick={() => setStepIndex((p) => p - 1)}
                      className="px-6 py-4 rounded-2xl bg-gray-50 text-gray-600 font-bold flex items-center gap-2 border border-gray-200 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" /> Anterior
                    </button>
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black text-xl rounded-2xl shadow-lg hover:scale-103 flex items-center gap-2 active:scale-95 cursor-pointer"
                    >
                      {stepIndex < activeLesson.steps.length - 1 ? (
                        <>Seguinte <ChevronRight className="w-6 h-6" /></>
                      ) : (
                        <>Concluir e Ganhar Estrelas! 🎉</>
                      )}
                    </button>
                  </div>
                </div>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
