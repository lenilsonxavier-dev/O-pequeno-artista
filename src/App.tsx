import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Pause, Play, Search, Volume2, X } from 'lucide-react';
import rawCatalog from './data/audioCatalog.json';
import type { AudioCatalog, AudioTrack } from './types/audio';
import AudioInspectorDeck from './components/AudioInspectorDeck';
import ModuleBlueprintView from './components/ModuleBlueprintView';
import JsonExplorerView from './components/JsonExplorerView';

const catalog = rawCatalog as AudioCatalog;

type WorkspaceView = 'catalog' | 'modules' | 'json';

export default function App() {
  const [view, setView] = useState<WorkspaceView>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('Todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBinding, setSelectedBinding] = useState<string>('all');

  const [selectedTrack, setSelectedTrack] = useState<AudioTrack>(catalog.tracks[0]);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => {
      setPlayingTrackId(null);
      setCurrentTime(0);
    };
    const handleError = () => {
      setPlayingTrackId(null);
      setAudioError('Não foi possível reproduzir este arquivo de áudio.');
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const handleTogglePlay = (track: AudioTrack) => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);
    setSelectedTrack(track);

    if (playingTrackId === track.id) {
      audio.pause();
      setPlayingTrackId(null);
      return;
    }

    const resolvedUrl = `${import.meta.env.BASE_URL}${track.filePath.replace(/^\//, '')}`;
    const absoluteUrl = new URL(resolvedUrl, window.location.href).href;

    if (audio.src !== absoluteUrl) {
      audio.src = resolvedUrl;
      setCurrentTime(0);
      setDuration(track.durationSeconds);
    }

    audio
      .play()
      .then(() => {
        setPlayingTrackId(track.id);
      })
      .catch(() => {
        setPlayingTrackId(null);
        setAudioError('Clique novamente para iniciar a reprodução de áudio.');
      });
  };

  const handleSeek = (time: number) => {
    const audio = audioRef.current;
    if (!audio || playingTrackId !== selectedTrack.id) return;
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(catalog, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'quirino-audio-catalog.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const subjects = useMemo(
    () => ['Todos', ...catalog.summary.bySubject.map((s) => s.subject)],
    []
  );

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.tracks.filter((track) => {
      if (selectedSubject !== 'Todos' && track.subject !== selectedSubject) return false;
      if (selectedCategory !== 'all' && track.category !== selectedCategory) return false;
      if (selectedBinding !== 'all' && track.bindingType !== selectedBinding) return false;
      if (!q) return true;

      const haystack = [
        track.title,
        track.subject,
        track.categoryLabel,
        track.originalFilename,
        track.integrationNote,
        ...track.themes,
        ...track.targetModules,
        ...track.routes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, selectedSubject, selectedCategory, selectedBinding]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSubject('Todos');
    setSelectedCategory('all');
    setSelectedBinding('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setView('catalog');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
          >
            Quirinins Áudio
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setView('catalog')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                view === 'catalog'
                  ? 'text-slate-900 border-b-2 border-orange-600'
                  : 'border-b-2 border-transparent'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => setView('modules')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                view === 'modules'
                  ? 'text-slate-900 border-b-2 border-orange-600'
                  : 'border-b-2 border-transparent'
              }`}
            >
              Módulos do Site
            </button>
            <button
              type="button"
              onClick={() => setView('json')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                view === 'json'
                  ? 'text-slate-900 border-b-2 border-orange-600'
                  : 'border-b-2 border-transparent'
              }`}
            >
              JSON Estruturado
            </button>
            <a
              href="https://quirino.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Site Quirino
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Baixar JSON
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1360px] w-full mx-auto px-6 py-8 space-y-8">
        {/* Editorial Header & Curriculum Summary */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-medium text-orange-700">
                PQAQuirino · Mapeamento Curricular de Áudio (Mascote Pincel)
              </p>
              <h1 className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Catálogo sonoro organizado por aulas, temas e módulos
              </h1>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Cada uma das 132 narrações em MP3 foi classificada por assunto da BNCC de Arte, tema pedagógico e ponto exato de entrada nos componentes de{' '}
                <span className="font-mono text-slate-800">lenilsonxavier-dev/PQAQuirino</span>.
              </p>
            </div>

            {/* Mobile View Switcher */}
            <div className="flex md:hidden items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setView('catalog')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                  view === 'catalog' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Catálogo
              </button>
              <button
                type="button"
                onClick={() => setView('modules')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                  view === 'modules' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Módulos
              </button>
              <button
                type="button"
                onClick={() => setView('json')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                  view === 'json' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                JSON
              </button>
            </div>
          </div>

          {/* 4-column summary strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
            <div>
              <div className="text-xs text-slate-500">Total de faixas</div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {catalog.totalTracks}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Vínculos diretos no site</div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {catalog.summary.directBindingsCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Trilhas de expansão</div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {catalog.summary.expansionCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Categorias e assuntos</div>
              <div className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {catalog.summary.byCategory.length} · {catalog.summary.bySubject.length}
              </div>
            </div>
          </div>
        </section>

        {audioError && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm flex items-center justify-between">
            <span>{audioError}</span>
            <button
              type="button"
              onClick={() => setAudioError(null)}
              className="text-red-700 hover:text-red-900 cursor-pointer"
              aria-label="Fechar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Two-Zone Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start">
          {/* Left / Main Zone */}
          <div className="min-w-0 space-y-6">
            {view === 'catalog' && (
              <>
                {/* Search and Filter Controls */}
                <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar por artista, tema, aula, rota ou arquivo..."
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <select
                      aria-label="Filtrar por categoria"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
                    >
                      <option value="all">Todas as categorias ({catalog.totalTracks})</option>
                      {catalog.summary.byCategory.map((c) => (
                        <option key={c.category} value={c.category}>
                          {c.label} ({c.count})
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filtrar por tipo de vínculo"
                      value={selectedBinding}
                      onChange={(e) => setSelectedBinding(e.target.value)}
                      className="px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
                    >
                      <option value="all">Todos os vínculos</option>
                      <option value="mapeado_direto">
                        Vínculo direto ({catalog.summary.directBindingsCount})
                      </option>
                      <option value="expansao_recomendada">
                        Expansão ({catalog.summary.expansionCount})
                      </option>
                    </select>
                  </div>

                  {/* Interactive Subject Filter Tabs */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {subjects.map((subj) => {
                      const active = selectedSubject === subj;
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => setSelectedSubject(subj)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                          }`}
                        >
                          {subj}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Track List */}
                <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span className="tabular-nums">
                      Exibindo <strong className="text-slate-900">{filteredTracks.length}</strong> de{' '}
                      {catalog.totalTracks} faixas
                    </span>
                    {(searchQuery ||
                      selectedSubject !== 'Todos' ||
                      selectedCategory !== 'all' ||
                      selectedBinding !== 'all') && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-orange-600 hover:text-orange-700 font-medium cursor-pointer"
                      >
                        Limpar filtros
                      </button>
                    )}
                  </div>

                  {filteredTracks.length === 0 ? (
                    <div className="p-12 text-center space-y-3">
                      <p className="text-sm font-medium text-slate-700">
                        Nenhuma faixa encontrada para os filtros atuais.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg cursor-pointer"
                      >
                        Restaurar todas as faixas
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {filteredTracks.map((track) => {
                        const isSelected = selectedTrack.id === track.id;
                        const isPlaying = playingTrackId === track.id;

                        return (
                          <div
                            key={track.id}
                            onClick={() => setSelectedTrack(track)}
                            className={`px-5 py-4 flex items-start sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                              isSelected ? 'bg-orange-50/60' : 'hover:bg-slate-50/80'
                            }`}
                          >
                            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleTogglePlay(track);
                                }}
                                aria-label={
                                  isPlaying ? `Pausar ${track.title}` : `Reproduzir ${track.title}`
                                }
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                  isPlaying
                                    ? 'bg-orange-600 text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                {isPlaying ? (
                                  <Pause className="w-4 h-4" />
                                ) : (
                                  <Play className="w-4 h-4 ml-0.5" />
                                )}
                              </button>

                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  <span className="text-sm font-semibold text-slate-900">
                                    {track.title}
                                  </span>
                                  {isPlaying && (
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-700">
                                      <Volume2 className="w-3.5 h-3.5" /> Tocando
                                    </span>
                                  )}
                                </div>

                                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  <span className="text-slate-700 font-medium">{track.subject}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{track.categoryLabel}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{track.themes.slice(0, 2).join(' / ')}</span>
                                </div>
                              </div>
                            </div>

                            <div className="text-right shrink-0 space-y-1">
                              <div className="text-xs font-mono text-slate-700">
                                {track.routes[0] || '/'}
                              </div>
                              <div className="text-xs text-slate-500 tabular-nums">
                                {track.bindingType === 'mapeado_direto' ? 'Direto' : 'Expansão'}
                                <span aria-hidden="true"> · </span>
                                <span className="font-mono">{track.durationSeconds}s</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </>
            )}

            {view === 'modules' && (
              <ModuleBlueprintView
                tracks={catalog.tracks}
                playingTrackId={playingTrackId}
                selectedTrackId={selectedTrack.id}
                onTogglePlay={handleTogglePlay}
                onSelectTrack={setSelectedTrack}
              />
            )}

            {view === 'json' && (
              <JsonExplorerView catalog={catalog} onDownloadJson={handleDownloadJson} />
            )}
          </div>

          {/* Right Sticky Inspector / Audio Player Deck */}
          <AudioInspectorDeck
            track={selectedTrack}
            isPlaying={playingTrackId === selectedTrack.id}
            currentTime={playingTrackId === selectedTrack.id ? currentTime : 0}
            duration={playingTrackId === selectedTrack.id ? duration : selectedTrack.durationSeconds}
            onTogglePlay={handleTogglePlay}
            onSeek={handleSeek}
          />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Quirinins Áudio · Catálogo curricular de 132 faixas para PQAQuirino</span>
          <div className="flex items-center gap-4">
            <a
              href={`${import.meta.env.BASE_URL}quirino-audio-catalog.json`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 underline underline-offset-4"
            >
              quirino-audio-catalog.json
            </a>
            <a
              href="https://github.com/lenilsonxavier-dev/PQAQuirino"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 underline underline-offset-4"
            >
              GitHub PQAQuirino
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
