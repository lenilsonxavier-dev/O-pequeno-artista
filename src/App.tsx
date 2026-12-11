import { BrowserRouter as Router, Routes, Route, Link, useSearchParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Palette,
  Trophy,
  ArrowRight,
  Award,
  Sparkles,
  Smile,
  Sparkle,
  RefreshCw,
  Volume2,
  Pause,
  X,
} from "lucide-react";
import { artworks, initialMissions } from "./data";
import { UserProfile } from "./types";
import ArtworkDetail from "./components/ArtworkDetail";
import CertificateGenerator from "./components/CertificateGenerator";
import MissionsList from "./components/MissionsList";
import QuizzesSection from "./components/QuizzesSection";
import HistorySection from "./components/HistorySection";
import DanceTheatre from "./components/DanceTheatre";
import OurClasses from "./components/OurClasses";
import ArtImage from "./components/ArtImage";
import AudioStudio from "./components/AudioStudio";
import PincelAudioButton from "./components/PincelAudioButton";
import {
  SUBJECT_TABS,
  SUBJECT_META,
  PINCEL_MAGICO_ICON,
  getArtworkSubject,
  getAudiosBySubject,
  getAudiosForArtwork,
  getAudioById,
  stopPincelAudio,
  togglePincelAudio,
  usePincelAudioState,
  type SubjectTab,
} from "./utils/quirinoAudio";

interface ExtendedProfile extends UserProfile {
  avatar: string;
  avatarName: string;
  favColor: string;
  isCreated: boolean;
}

const avatarsList = [
  { emoji: "🦊", name: "Raposa Pintora" },
  { emoji: "🦁", name: "Leão Dançarino" },
  { emoji: "🐼", name: "Panda do Teatro" },
  { emoji: "🦄", name: "Unicórnio Músico" },
  { emoji: "🐒", name: "Macaco do Circo" },
  { emoji: "🦖", name: "Dino Rupestre" },
  { emoji: "🦜", name: "Papagaio Cantor" },
  { emoji: "🦉", name: "Coruja Sabichona" },
];

const colorGradients: Record<string, string> = {
  orange: "from-orange-400 to-amber-500 border-orange-300 bg-orange-50",
  pink: "from-pink-400 to-rose-500 border-pink-300 bg-pink-50",
  yellow: "from-yellow-400 to-amber-500 border-yellow-300 bg-yellow-50",
  emerald: "from-emerald-400 to-teal-500 border-emerald-300 bg-emerald-50",
  sky: "from-sky-400 to-blue-500 border-sky-300 bg-sky-50",
  purple: "from-purple-400 to-indigo-500 border-purple-300 bg-purple-50",
};

const Navbar = ({
  profile,
  onReset,
}: {
  profile: ExtendedProfile;
  onReset: () => void;
}) => (
  <nav className="bg-white border-b-4 border-yellow-400 sticky top-0 z-50 px-4 py-3 shadow-md">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-3">
      <Link to="/" className="flex items-center gap-2 font-black text-2xl text-orange-500">
        <Sparkles className="w-8 h-8 text-yellow-500 fill-current animate-pulse shrink-0" />
        <span className="tracking-tight uppercase text-lg sm:text-2xl text-center">
          Pequenos Artistas do Quirino 🎨
        </span>
      </Link>

      {profile.isCreated && (
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <div className="flex items-center gap-4 md:gap-5 text-gray-700 font-black uppercase text-xs flex-wrap justify-center">
            <Link to="/gallery" className="hover:text-orange-500 transition-colors">
              Galeria
            </Link>
            <Link to="/missions" className="hover:text-orange-500 transition-colors">
              Missões
            </Link>
            <Link to="/quizzes" className="hover:text-orange-500 transition-colors">
              Quizzes
            </Link>
            <Link to="/history" className="hover:text-orange-500 transition-colors">
              Histórias
            </Link>
            <Link to="/dancetheatre" className="hover:text-orange-500 transition-colors">
              Dança e Teatro
            </Link>
            <Link to="/classes" className="hover:text-orange-500 transition-colors">
              Nossas Aulas
            </Link>
            <Link
              to="/sons"
              className="inline-flex items-center gap-1.5 bg-orange-100 hover:bg-orange-200 text-orange-700 px-2.5 py-1 rounded-xl transition-colors"
            >
              <img
                src={PINCEL_MAGICO_ICON}
                alt="Pincel Mágico"
                className="w-4 h-4 rounded-full object-cover border border-orange-300 shrink-0"
              />
              Pincel Mágico
            </Link>
          </div>

          <div className="flex items-center gap-2.5 bg-yellow-100 px-3.5 py-1.5 rounded-full border-2 border-yellow-300">
            <span className="text-xl select-none">{profile.avatar}</span>
            <span className="text-xs font-black text-orange-600 uppercase tracking-tight hidden md:inline">
              {profile.displayName}
            </span>
            <div className="w-0.5 h-3 bg-yellow-300" />
            <span className="text-xs font-black text-orange-500 flex items-center gap-0.5 tabular-nums">
              {profile.points} ⭐
            </span>
          </div>
          <button
            onClick={onReset}
            title="Trocar de Personagem"
            className="p-1.5 px-2.5 bg-gray-100 hover:bg-gray-200 border-2 border-gray-300 rounded-xl text-gray-700 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  </nav>
);

const WelcomeScreen = ({
  onRegister,
}: {
  onRegister: (name: string, avatar: { emoji: string; name: string }, color: string) => void;
}) => {
  const [typedName, setTypedName] = useState("");
  const [selectedAvatarIdx, setSelectedAvatarIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState("orange");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedName.trim()) return;
    onRegister(typedName.trim(), avatarsList[selectedAvatarIdx], selectedColor);
  };

  return (
    <div className="max-w-7xl mx-auto py-4 px-4 w-full">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[32px] p-6 md:p-10 shadow-2xl border-6 border-yellow-300 relative overflow-hidden text-center space-y-6"
      >
        <div className="absolute top-0 left-0 w-full h-3 bg-orange-500 animate-pulse" />

        <div className="space-y-2">
          <div className="flex justify-center items-center gap-3 text-5xl animate-bounce">
            <span>🎨</span>
            <img
              src={PINCEL_MAGICO_ICON}
              alt="Pincel Mágico"
              className="w-16 h-16 rounded-full border-4 border-yellow-300 shadow-lg object-cover"
            />
            <span>✨</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight uppercase">
            Olá, Artista!
          </h1>
          <p className="text-gray-500 text-sm md:text-base font-bold leading-tight max-w-lg mx-auto">
            Seja muito bem-vindo ao mundo da arte!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4 w-full">
            <div className="flex-1 space-y-2">
              <label className="block text-base font-black text-gray-800 flex items-center gap-1.5 uppercase">
                <Smile className="text-orange-500 w-5 h-5" /> 1. Qual é o seu nome?
              </label>
              <input
                type="text"
                required
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                placeholder="Digite seu nome ou apelido alegre..."
                className="w-full text-lg font-black bg-yellow-50 px-5 py-3.5 rounded-[20px] border-2 border-yellow-300 outline-none text-orange-900 placeholder-amber-900/40 focus:border-orange-500 transition-all text-center sm:text-left"
              />
            </div>

            <button
              type="submit"
              className="bg-orange-500 font-black text-lg text-white px-10 py-3.5 h-[58px] rounded-[20px] hover:bg-orange-600 transition-all shadow-[0_5px_0_0_#9a3412] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <img
                src="https://i.imgur.com/EqHzrZ1.jpeg"
                alt="Abaporu"
                className="w-6 h-6 rounded-full border border-white object-cover hidden sm:block"
                referrerPolicy="no-referrer"
              />
              <span>ENTRE</span>
            </button>
          </div>

          <div className="flex justify-center sm:justify-start gap-4 py-1">
            {Object.keys(colorGradients).map((col) => (
              <button
                type="button"
                key={col}
                onClick={() => setSelectedColor(col)}
                aria-label={`Cor ${col}`}
                className={`w-9 h-9 rounded-full border-3 cursor-pointer transition-all ${
                  col === "orange"
                    ? "bg-orange-500"
                    : col === "pink"
                    ? "bg-pink-500"
                    : col === "yellow"
                    ? "bg-yellow-400"
                    : col === "emerald"
                    ? "bg-emerald-500"
                    : col === "sky"
                    ? "bg-sky-500"
                    : "bg-purple-500"
                } ${
                  selectedColor === col
                    ? "border-black scale-110 shadow-md ring-4 ring-orange-200"
                    : "border-white shadow-sm hover:border-orange-200"
                }`}
              />
            ))}
          </div>

          <div className="space-y-2">
            <label className="block text-base font-black text-gray-800 flex items-center gap-1.5 uppercase">
              <Sparkles className="text-orange-400 w-5 h-5" /> 2. Escolha seu Mascote Guardião:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {avatarsList.map((av, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedAvatarIdx(idx)}
                  className={`p-4 rounded-[24px] border-4 transition-all flex flex-col items-center justify-center cursor-pointer ${
                    selectedAvatarIdx === idx
                      ? "border-orange-500 bg-orange-50 scale-102 shadow-md"
                      : "border-gray-100 bg-gray-50 hover:border-orange-200 text-gray-600"
                  }`}
                >
                  <span className="text-4xl block mb-2">{av.emoji}</span>
                  <span className="text-xs font-black uppercase text-center leading-tight tracking-tight select-none">
                    {av.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const Dashboard = ({
  profile,
  onReset,
  onAddPoints,
}: {
  profile: ExtendedProfile;
  onReset: () => void;
  onAddPoints: (pts: number) => void;
}) => {
  const [activeSubject, setActiveSubject] = useState<SubjectTab>("Todos");
  const customGrad = colorGradients[profile.favColor] || colorGradients.orange;

  const filteredArtworks =
    activeSubject === "Todos"
      ? artworks
      : artworks.filter((art) => getArtworkSubject(art.id) === activeSubject);

  const subjectAudios = getAudiosBySubject(activeSubject);
  const subjectInfo = SUBJECT_META[activeSubject];

  return (
    <div className="space-y-8 pb-20">
      {/* Dynamic customizable Header */}
      <header
        className={`bg-linear-to-r ${customGrad.split(" ")[0]} ${customGrad.split(" ")[1]} rounded-[28px] p-5 md:p-7 text-white shadow-lg relative overflow-hidden`}
      >
        <div className="absolute top-[-20px] right-[-20px] opacity-15">
          <img
            src="https://i.imgur.com/EqHzrZ1.jpeg"
            alt="Abaporu"
            className="w-40 h-40 rounded-full rotate-12 object-cover border-4 border-white"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl relative z-10 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-4xl md:text-5xl animate-bounce shrink-0">{profile.avatar}</span>
            <h1 className="text-2xl md:text-3xl font-black drop-shadow-md leading-tight">
              Oi, {profile.displayName}!
            </h1>
          </div>
          <p className="text-white/90 text-sm md:text-base font-bold max-w-2xl">
            Sua jornada artística está incrível! Você é um magnífico{" "}
            <span className="underline font-black">{profile.avatarName}</span> e já tem{" "}
            <span className="bg-white/20 px-2.5 py-0.5 rounded-full text-yellow-200 font-extrabold">
              {profile.points} estrelas
            </span>
            !
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              to="/gallery"
              className="bg-white text-orange-600 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md"
            >
              Estudar Galeria <Palette className="w-4 h-4" />
            </Link>
            <Link
              to="/sons"
              className="bg-yellow-300 hover:bg-yellow-200 text-amber-950 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md"
            >
              <img
                src={PINCEL_MAGICO_ICON}
                alt="Pincel Mágico"
                className="w-5 h-5 rounded-full object-cover border border-amber-500 shrink-0"
              />
              Pincel Mágico (132)
            </Link>
            <Link
              to="/missions"
              className="bg-orange-500 hover:bg-orange-600 text-white border-b-2 border-orange-700 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md"
            >
              Aventurar-se no Painel{" "}
              <img
                src="https://i.imgur.com/EqHzrZ1.jpeg"
                alt="Abaporu"
                className="w-5 h-5 rounded-full object-cover border border-white shrink-0 shadow-xs"
                referrerPolicy="no-referrer"
              />
            </Link>
            <button
              onClick={onReset}
              className="bg-purple-500 hover:bg-purple-600 border-b-2 border-purple-700 text-white px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: "8s" }} /> Trocar
              Personagem
            </button>
            {profile.points >= 150 && (
              <Link
                to="/certificate"
                className="bg-green-500 text-white border-b-2 border-green-700 px-5 py-2.5 rounded-xl font-black text-sm hover:scale-102 transition-all flex items-center gap-1.5 shadow-md"
              >
                <Award className="w-4 h-4 animate-pulse" /> Baixar Prêmio!
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 7-Subject Playful Explorer */}
      <section className="bg-white rounded-[32px] p-5 md:p-7 border-4 border-yellow-200 shadow-md space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
              <Sparkle className="text-orange-500 fill-current w-5 h-5" /> Explorar por Assunto
            </h2>
            <p className="text-xs md:text-sm font-bold text-gray-500">
              Escolha um tema para descobrir obras, aulas e ouvir as narrações do Pincel Mágico!
            </p>
          </div>
          <Link
            to={`/sons${activeSubject === "Todos" ? "" : `?assunto=${encodeURIComponent(activeSubject)}`}`}
            className="text-orange-600 font-black text-sm hover:underline inline-flex items-center gap-1 shrink-0"
          >
            Abrir todos os {subjectAudios.length} áudios <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 7 Subject Buttons */}
        <div className="flex flex-wrap gap-2">
          {SUBJECT_TABS.map((subj) => {
            const meta = SUBJECT_META[subj];
            const isActive = activeSubject === subj;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => setActiveSubject(subj)}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm border-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? `${meta.accent} shadow-md scale-102`
                    : "bg-amber-50/70 border-amber-200 text-amber-950 hover:border-orange-400"
                }`}
              >
                <span>{meta.emoji}</span>
                <span>{subj}</span>
              </button>
            );
          })}
        </div>

        {/* Active Subject Highlight Bar */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm font-bold text-amber-950">
            {subjectInfo.emoji} {subjectInfo.description}
          </p>
          {subjectInfo.route && (
            <Link
              to={subjectInfo.route}
              className="bg-orange-500 hover:bg-orange-600 text-white font-black text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              Ir para {activeSubject} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Matching Artworks + Pincel Audio Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
              🎨 Obras & Temas ({filteredArtworks.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredArtworks.slice(0, 4).map((art) => (
                <Link
                  key={art.id}
                  to={`/artwork/${art.id}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 hover:bg-orange-50 border-2 border-gray-100 hover:border-orange-300 transition-all group"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 border-white shadow-sm">
                    <ArtImage
                      src={art.imageUrl}
                      alt={art.title}
                      className="w-full h-full object-cover"
                      emoji={art.emoji}
                      color={art.color}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-black uppercase text-orange-500 block truncate">
                      {SUBJECT_META[getArtworkSubject(art.id)].emoji} {getArtworkSubject(art.id)}
                    </span>
                    <p className="font-black text-sm text-gray-900 truncate group-hover:text-orange-600">
                      {art.title}
                    </p>
                    <p className="text-xs font-bold text-gray-500 truncate">{art.artist}</p>
                  </div>
                </Link>
              ))}
            </div>
            {filteredArtworks.length > 4 && (
              <Link
                to={`/gallery?assunto=${encodeURIComponent(activeSubject)}`}
                className="inline-flex items-center gap-1 text-xs font-black text-orange-600 hover:underline"
              >
                Ver todas as {filteredArtworks.length} obras deste tema <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-5 bg-yellow-50/90 rounded-2xl p-4 border-2 border-yellow-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                <img
                  src={PINCEL_MAGICO_ICON}
                  alt="Pincel Mágico"
                  className="w-5 h-5 rounded-full object-cover border border-amber-400 shrink-0"
                />
                Pincel Mágico ({subjectAudios.length})
              </h3>
              <span className="text-[11px] font-black text-orange-600">+10⭐ por áudio</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {subjectAudios.slice(0, 6).map((track) => (
                <PincelAudioButton
                  key={track.id}
                  trackId={track.id}
                  compact
                  onNewDiscovery={() => onAddPoints(10)}
                />
              ))}
            </div>
            <Link
              to={`/sons${activeSubject === "Todos" ? "" : `?assunto=${encodeURIComponent(activeSubject)}`}`}
              className="inline-flex items-center gap-1 text-xs font-black text-orange-700 hover:underline pt-1"
            >
              Explorar estúdio de som completo <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Children Directory of Features */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-gray-800 flex items-center gap-1.5">
          <Sparkle className="text-yellow-500 fill-current w-5 h-5" /> Atividades do Quirino
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Link
            to="/gallery"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              🎨
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                Caminho das Cores
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Conheça as obras famosas, Tarsila, Van Gogh, Música e Culturas!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Explorar Galeria <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/missions"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              🗺️
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                Mapa de Missões
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Solte pipas virtuais, brinque com o boizinho e complete missões!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Ir para o Mapa <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/quizzes"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              🧠
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                Super Quizzes & Jogos
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Arte Universal, Quebra-Cabeças, Jogo da Velha e Lab. de Cores!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Abrir Jogos <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/history"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-pink-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              📚
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                História da Arte
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Das cavernas ao Renascimento, Barroco, Romantismo e Arte Moderna com áudios!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Viajar no Tempo <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/dancetheatre"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              🎭
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                Dança e Teatro
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Bumba Meu Boi, Frevo, Samba, Balé, Sombras e seu palco de folia!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Abrir o Palco <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/classes"
            className="bg-white border-2 border-gray-200 hover:border-orange-300 rounded-[24px] p-5 shadow-sm transition-all flex flex-col gap-3 text-center items-center group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-[14px] flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              🎒
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-gray-800 leading-tight">
                Nossas Aulas
              </h3>
              <p className="text-gray-500 text-xs font-bold mt-1 leading-snug">
                Estude Teatro e Dança com as narrações do Pincel Mágico em cada lição!
              </p>
            </div>
            <span className="text-orange-500 font-black text-xs flex items-center gap-0.5 mt-auto">
              Estudar Aulas <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/sons"
            className="sm:col-span-2 lg:col-span-3 bg-linear-to-r from-amber-50 to-orange-50 border-2 border-orange-200 hover:border-orange-400 rounded-[24px] p-5 shadow-sm transition-all flex flex-col sm:flex-row items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0 overflow-hidden border-2 border-yellow-300">
                <img
                  src={PINCEL_MAGICO_ICON}
                  alt="Pincel Mágico"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900 leading-tight">
                  Rádio & Estúdio Pincel Mágico (132 Áudios!)
                </h3>
                <p className="text-amber-950 text-xs sm:text-sm font-bold mt-1">
                  Ouça curiosidades sobre 47 artistas, 18 gêneros musicais, 14 danças, técnicas e culturas e ganhe estrelas!
                </p>
              </div>
            </div>
            <span className="bg-orange-500 text-white font-black text-sm px-5 py-3 rounded-2xl inline-flex items-center gap-1.5 shrink-0 shadow-sm">
              Abrir Pincel Mágico <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Featured Missions */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-1.5">
            <Trophy className="w-6 h-6 text-yellow-500" /> Destaque de Aventuras
          </h2>
          <Link to="/missions" className="text-orange-500 font-black text-sm hover:underline">
            Ver tudo
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {initialMissions.slice(0, 2).map((mission) => {
            const artwork = artworks.find((a) => a.id === mission.artworkId);
            return (
              <motion.div
                key={mission.id}
                whileHover={{ y: -4, scale: 1.01 }}
                className="bg-white border-2 border-gray-200 rounded-[24px] p-5 shadow-sm hover:border-orange-200 transition-all flex flex-col sm:flex-row gap-5"
              >
                <div className="w-24 h-24 rounded-[16px] overflow-hidden shrink-0 border-2 border-yellow-100 shadow-inner bg-yellow-50 flex items-center justify-center">
                  <ArtImage
                    src={artwork?.imageUrl || ""}
                    alt={artwork?.title || ""}
                    className="w-full h-full object-cover"
                    emoji={artwork?.emoji || "🎨"}
                    color={artwork?.color || "from-orange-400 to-yellow-400"}
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[9px] font-black bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {mission.type}
                      </span>
                      <span className="text-base font-black text-green-500">
                        +{mission.rewardPoints}⭐
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-1 leading-tight">
                      {mission.title}
                    </h3>
                    <p className="text-gray-500 font-bold text-xs mb-3 leading-snug">
                      {mission.description}
                    </p>
                  </div>
                  <Link
                    to={`/artwork/${artwork?.id}`}
                    className="bg-orange-500 text-white font-black py-2 px-4 rounded-xl text-center hover:bg-orange-600 transition-all flex items-center justify-center gap-1.5 shadow-sm text-sm"
                  >
                    Descobrir!{" "}
                    <img
                      src="https://i.imgur.com/EqHzrZ1.jpeg"
                      alt="Abaporu"
                      className="w-5 h-5 rounded-full object-cover border border-white shrink-0 shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

// Gallery Grid View organized by the 7 requested subjects
const Gallery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramSubj = searchParams.get("assunto") as SubjectTab;
  const selectedSubject: SubjectTab =
    paramSubj && SUBJECT_TABS.includes(paramSubj) ? paramSubj : "Todos";

  const handleSelectSubject = (subj: SubjectTab) => {
    if (subj === "Todos") {
      searchParams.delete("assunto");
    } else {
      searchParams.set("assunto", subj);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const visibleArtworks =
    selectedSubject === "Todos"
      ? artworks
      : artworks.filter((art) => getArtworkSubject(art.id) === selectedSubject);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col gap-3 text-center md:text-left">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Caminho das Cores 🎨</h1>
        <p className="text-lg text-gray-500 font-bold">
          Explore as obras, músicas, danças, teatros e culturas por assunto!
        </p>
      </div>

      {/* 7-Subject Filter Bar */}
      <div className="bg-white rounded-[28px] p-4 border-4 border-yellow-100 shadow-sm flex flex-wrap gap-2">
        {SUBJECT_TABS.map((subj) => {
          const meta = SUBJECT_META[subj];
          const count =
            subj === "Todos"
              ? artworks.length
              : artworks.filter((art) => getArtworkSubject(art.id) === subj).length;
          const isActive = selectedSubject === subj;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => handleSelectSubject(subj)}
              className={`px-4 py-2 rounded-2xl font-black text-xs sm:text-sm border-2 transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? `${meta.accent} shadow-md`
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:border-orange-300"
              }`}
            >
              <span>{meta.emoji}</span>
              <span>{subj}</span>
              <span className="opacity-75 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {visibleArtworks.map((art, idx) => {
          const subj = getArtworkSubject(art.id);
          const meta = SUBJECT_META[subj];
          const audioCount = getAudiosForArtwork(art.id).length;

          return (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.03 }}
              whileHover={{ scale: 1.03 }}
              className="group cursor-pointer"
            >
              <Link to={`/artwork/${art.id}`}>
                <div className="aspect-square rounded-[40px] overflow-hidden mb-6 relative border-8 border-white shadow-2xl group-hover:border-yellow-300 transition-all bg-yellow-50 flex items-center justify-center">
                  <ArtImage
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    emoji={art.emoji}
                    color={art.color}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-orange-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-white font-black text-xl flex items-center gap-3">
                      Vamos jogar!{" "}
                      <img
                        src="https://i.imgur.com/EqHzrZ1.jpeg"
                        alt="Abaporu"
                        className="w-6 h-6 rounded-full object-cover border-2 border-white animate-bounce shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    </span>
                  </div>
                </div>
                <div className="px-2 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-black uppercase tracking-wider">
                    <span className="text-orange-500">
                      {meta.emoji} {subj}
                    </span>
                    {audioCount > 0 && (
                      <span className="text-amber-700 inline-flex items-center gap-1">
                        <Volume2 className="w-3.5 h-3.5" /> {audioCount} áudio{audioCount > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  <h3 className="font-black text-gray-900 text-2xl leading-tight">{art.title}</h3>
                  <p className="text-orange-500 font-black text-lg">
                    {art.artist} ({art.year})
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const PincelMiniPlayer = () => {
  const { playingTrackId, currentTime, duration } = usePincelAudioState();
  if (!playingTrackId) return null;
  const track = getAudioById(playingTrackId);
  if (!track) return null;

  const pct = duration > 0 ? Math.min(100, Math.round((currentTime / duration) * 100)) : 0;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-amber-950 text-white rounded-2xl p-3.5 shadow-2xl border-2 border-yellow-400 flex items-center gap-3">
      <img
        src={PINCEL_MAGICO_ICON}
        alt="Pincel Mágico"
        className="w-10 h-10 rounded-full object-cover border-2 border-yellow-300 shrink-0"
      />
      <button
        type="button"
        onClick={() => togglePincelAudio(track.id)}
        className="w-10 h-10 rounded-xl bg-orange-500 hover:bg-orange-400 text-white flex items-center justify-center shrink-0 cursor-pointer"
        aria-label="Pausar áudio do Pincel Mágico"
      >
        <Pause className="w-5 h-5" />
      </button>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black truncate">Pincel Mágico: {track.title}</span>
          <span className="text-[11px] font-mono tabular-nums text-yellow-300 shrink-0">
            {Math.floor(currentTime)}s / {Math.round(duration || track.durationSeconds)}s
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <button
        type="button"
        onClick={stopPincelAudio}
        className="p-1.5 rounded-lg hover:bg-white/10 text-yellow-200 cursor-pointer shrink-0"
        aria-label="Fechar player"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default function App() {
  const [profile, setProfile] = useState<ExtendedProfile>(() => {
    const saved = localStorage.getItem("artedu_profile_extended");
    if (saved) return JSON.parse(saved);
    return {
      uid: "pequeno-artista",
      displayName: "",
      points: 0,
      level: 1,
      completedMissions: [],
      certificates: [],
      avatar: "🦊",
      avatarName: "Raposa Pintora",
      favColor: "orange",
      isCreated: false,
    };
  });

  useEffect(() => {
    localStorage.setItem("artedu_profile_extended", JSON.stringify(profile));
  }, [profile]);

  const handleRegister = (
    name: string,
    avatar: { emoji: string; name: string },
    color: string
  ) => {
    setProfile((p) => ({
      ...p,
      displayName: name,
      avatar: avatar.emoji,
      avatarName: avatar.name,
      favColor: color,
      isCreated: true,
      points: 100,
    }));
  };

  const handleReset = () => {
    const freshProfile: ExtendedProfile = {
      uid: "pequeno-artista",
      displayName: "",
      points: 0,
      level: 1,
      completedMissions: [],
      certificates: [],
      avatar: "🦊",
      avatarName: "Raposa Pintora",
      favColor: "orange",
      isCreated: false,
    };
    localStorage.setItem("artedu_profile_extended", JSON.stringify(freshProfile));
    setProfile(freshProfile);
  };

  const addPoints = (amount: number) => {
    setProfile((p) => {
      const nextPoints = p.points + amount;
      const nextLevel = Math.floor(nextPoints / 120) + 1;
      return {
        ...p,
        points: nextPoints,
        level: nextLevel,
      };
    });
  };

  const handleCompleteMission = (missionId: string, amount: number) => {
    if (profile.completedMissions.includes(missionId)) return;
    setProfile((p) => {
      const nextPoints = p.points + amount;
      const nextLevel = Math.floor(nextPoints / 120) + 1;
      const nextCompletedMissions = [...p.completedMissions, missionId];
      return {
        ...p,
        points: nextPoints,
        level: nextLevel,
        completedMissions: nextCompletedMissions,
      };
    });
  };

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-orange-100">
        <Navbar profile={profile} onReset={handleReset} />

        <main className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <AnimatePresence mode="wait">
            {!profile.isCreated ? (
              <WelcomeScreen onRegister={handleRegister} />
            ) : (
              <Routes>
                <Route
                  path="/"
                  element={
                    <Dashboard
                      profile={profile}
                      onReset={handleReset}
                      onAddPoints={addPoints}
                    />
                  }
                />
                <Route path="/gallery" element={<Gallery />} />
                <Route
                  path="/missions"
                  element={<MissionsList completedMissions={profile.completedMissions} />}
                />
                <Route
                  path="/quizzes"
                  element={<QuizzesSection points={profile.points} onAddPoints={addPoints} />}
                />
                <Route path="/history" element={<HistorySection />} />
                <Route path="/dancetheatre" element={<DanceTheatre onAddPoints={addPoints} />} />
                <Route path="/classes" element={<OurClasses onAddPoints={addPoints} />} />
                <Route path="/sons" element={<AudioStudio onAddPoints={addPoints} />} />
                <Route
                  path="/artwork/:id"
                  element={
                    <ArtworkDetail
                      completedMissions={profile.completedMissions}
                      onCompleteMission={handleCompleteMission}
                      onAddPoints={addPoints}
                    />
                  }
                />
                <Route path="/certificate" element={<CertificateGenerator profile={profile} />} />
                <Route
                  path="*"
                  element={
                    <Dashboard
                      profile={profile}
                      onReset={handleReset}
                      onAddPoints={addPoints}
                    />
                  }
                />
              </Routes>
            )}
          </AnimatePresence>
        </main>

        <PincelMiniPlayer />
      </div>
    </Router>
  );
}
