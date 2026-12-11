import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Pause, Play, Search, Sparkles, Volume2 } from 'lucide-react';
import {
  catalog,
  getListenedAudioIds,
  PINCEL_MAGICO_ICON,
  SUBJECT_META,
  SUBJECT_TABS,
  togglePincelAudio,
  usePincelAudioState,
  type SubjectTab,
} from '../utils/quirinoAudio';
import type { AudioTrack } from '../types/audio';

interface AudioStudioProps {
  onAddPoints: (pts: number) => void;
}

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'Todos os tipos' },
  ...catalog.summary.byCategory.map((c) => ({ id: c.category, label: `${c.label} (${c.count})` })),
];

export default function AudioStudio({ onAddPoints }: AudioStudioProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubject = (searchParams.get('assunto') as SubjectTab) || 'Todos';
  const validInitialSubject: SubjectTab = SUBJECT_TABS.includes(initialSubject)
    ? initialSubject
    : 'Todos';

  const [activeSubject, setActiveSubject] = useState<SubjectTab>(validInitialSubject);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [listenedIds, setListenedIds] = useState<string[]>(() => getListenedAudioIds());
  const { playingTrackId } = usePincelAudioState();

  const handleSubjectChange = (subj: SubjectTab) => {
    setActiveSubject(subj);
    if (subj === 'Todos') {
      searchParams.delete('assunto');
    } else {
      searchParams.set('assunto', subj);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handlePlayTrack = (track: AudioTrack) => {
    togglePincelAudio(track.id, () => {
      setListenedIds(getListenedAudioIds());
      onAddPoints(10);
    });
  };

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.tracks.filter((track) => {
      if (activeSubject !== 'Todos' && track.subject !== activeSubject) return false;
      if (selectedCategory !== 'all' && track.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        track.title,
        track.subject,
        track.categoryLabel,
        ...track.themes,
        track.integrationNote,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeSubject, selectedCategory, query]);

  const subjectInfo = SUBJECT_META[activeSubject];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Playful Studio Header */}
      <div className="bg-linear-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-[36px] p-6 md:p-8 text-white shadow-xl border-4 border-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Volume2 className="w-4 h-4" /> Rádio & Estúdio Pincel Mágico
            </span>
            <h1 className="text-3xl md:text-4xl font-black leading-tight drop-shadow-sm flex items-center gap-3">
              <img
                src={PINCEL_MAGICO_ICON}
                alt="Pincel Mágico"
                className="w-12 h-12 rounded-full border-3 border-yellow-200 shadow-md object-cover shrink-0"
              />
              <span>Pincel Mágico: Aprenda Ouvindo!</span>
            </h1>
            <p className="text-white/95 font-bold text-sm md:text-base">
              Explore as 132 narrações mágicas do Pincel Mágico sobre artistas, cores, ritmos, danças e histórias. Cada novo áudio ouvido dá +10 estrelas! ⭐
            </p>
          </div>

          <div className="bg-white text-gray-900 rounded-3xl px-5 py-4 border-4 border-yellow-200 shadow-lg shrink-0 text-center">
            <span className="text-xs font-black uppercase text-orange-500 block">
              Áudios Descobertos
            </span>
            <span className="text-3xl font-black text-gray-900 tabular-nums">
              {listenedIds.length} / {catalog.totalTracks}
            </span>
          </div>
        </div>
      </div>

      {/* 7-Subject Organization Tabs */}
      <div className="bg-white rounded-[32px] p-5 md:p-6 border-4 border-yellow-100 shadow-md space-y-4">
        <div className="flex flex-wrap gap-2">
          {SUBJECT_TABS.map((subj) => {
            const meta = SUBJECT_META[subj];
            const isActive = activeSubject === subj;
            const count =
              subj === 'Todos'
                ? catalog.totalTracks
                : catalog.tracks.filter((t) => t.subject === subj).length;
            return (
              <button
                key={subj}
                type="button"
                onClick={() => handleSubjectChange(subj)}
                className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm border-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? `${meta.accent} shadow-md scale-102`
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-orange-300'
                }`}
              >
                <span>{meta.emoji}</span>
                <span>{subj}</span>
                <span className="opacity-80 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm font-bold text-amber-950">
          <span>
            {subjectInfo.emoji} {subjectInfo.description}
          </span>
          {subjectInfo.route && (
            <Link
              to={subjectInfo.route}
              className="inline-flex items-center gap-1 text-orange-600 font-black hover:underline shrink-0"
            >
              Ir para a atividade <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Search & Subcategory Filter */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar artista, dança, gênero musical, cor ou história..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 font-bold text-sm text-gray-800 focus:outline-none focus:border-orange-400"
            />
          </div>

          <select
            aria-label="Filtrar por tipo de áudio"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 rounded-2xl bg-gray-50 border-2 border-gray-200 font-bold text-sm text-gray-800 focus:outline-none focus:border-orange-400"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Track Cards Grid */}
      {filteredTracks.length === 0 ? (
        <div className="bg-white rounded-[32px] p-12 text-center border-4 border-dashed border-gray-200 space-y-3">
          <p className="text-xl font-black text-gray-700">Nenhum som encontrado com esse filtro!</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              handleSubjectChange('Todos');
            }}
            className="bg-orange-500 text-white font-black px-6 py-3 rounded-2xl cursor-pointer"
          >
            Mostrar Todos os Sons
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTracks.map((track) => {
            const isPlaying = playingTrackId === track.id;
            const isListened = listenedIds.includes(track.id);
            const targetRoute = track.routes[0];

            return (
              <motion.div
                key={track.id}
                layout
                className={`rounded-[28px] p-5 border-4 transition-all flex flex-col justify-between gap-4 shadow-sm ${
                  isPlaying
                    ? 'bg-orange-50 border-orange-400 shadow-lg'
                    : 'bg-white border-yellow-100 hover:border-orange-200'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-orange-600 uppercase tracking-wider">
                      {SUBJECT_META[track.subject as SubjectTab]?.emoji || '🎨'} {track.subject}
                    </span>
                    <span className="text-xs font-bold text-gray-500 tabular-nums">
                      {track.categoryLabel} · {track.durationSeconds}s
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-gray-900 leading-snug">
                    {track.title}
                  </h3>

                  <p className="text-xs font-bold text-gray-500 leading-relaxed">
                    {track.themes.join(' · ')}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handlePlayTrack(track)}
                    className={`flex-1 py-2.5 px-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isPlaying
                        ? 'bg-orange-600 text-white shadow-md'
                        : 'bg-orange-500 hover:bg-orange-600 text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" /> Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" /> Ouvir
                      </>
                    )}
                  </button>

                  {isListened ? (
                    <span
                      title="Áudio já descoberto (+10 estrelas)"
                      className="inline-flex items-center gap-1 text-xs font-black text-green-600 px-2.5 py-2 bg-green-50 rounded-xl border border-green-200 shrink-0"
                    >
                      <CheckCircle2 className="w-4 h-4" /> +10⭐
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700 px-2.5 py-2 bg-amber-50 rounded-xl border border-amber-200 shrink-0">
                      <Sparkles className="w-3.5 h-3.5" /> +10⭐
                    </span>
                  )}

                  {targetRoute && (
                    <Link
                      to={targetRoute}
                      title="Abrir aula ou obra relacionada"
                      className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
