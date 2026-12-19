import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Film, Play, CheckCircle2 } from "lucide-react";
import PincelAudioButton from "./PincelAudioButton";

export interface DanceVideo {
  id: string;
  title: string;
  emoji: string;
  playlistIndex: number;
  region: string;
  description: string;
  audioId: string;
}

const PLAYLIST_ID = "PLUXRQNliPVr4Bd4Oeug9LyliKyIP0z5y7";

export const BRAZILIAN_DANCE_VIDEOS: DanceVideo[] = [
  {
    id: "W_8l-tP5-6s",
    title: "Cavalo Marinho",
    emoji: "🐴",
    playlistIndex: 22,
    region: "Zona da Mata • PE / PB",
    description: "Brincadeira popular que une dança, música, poesia e personagens mascarados em uma grande roda de festa.",
    audioId: "danca_cavalo_marinho_01",
  },
  {
    id: "p4w-hsnnmSo",
    title: "Caboclinho",
    emoji: "🏹",
    playlistIndex: 3,
    region: "Nordeste • PE / PB",
    description: "Dança vibrante com cocares coloridos, arcos e flechas de madeira que estalam no ritmo das flautas.",
    audioId: "danca_caboclinho_01",
  },
  {
    id: "o1kBMrHgCrE",
    title: "Maracatu Rural",
    emoji: "🌼",
    playlistIndex: 10,
    region: "Zona da Mata • PE",
    description: "Cortejo cheio de cores, fitas e caboclos de lança celebrando a tradição dos engenhos.",
    audioId: "conceito_danca_01",
  },
  {
    id: "rsos4kLa-9o",
    title: "Frevo",
    emoji: "☂️",
    playlistIndex: 6,
    region: "Recife e Olinda • PE",
    description: "Passinhos rápidos, saltos acrobáticos e a sombrinha colorida girando no compasso contagiante!",
    audioId: "danca_frevo_01",
  },
  {
    id: "E-ZMUut6C4o",
    title: "Jongo",
    emoji: "🥁",
    playlistIndex: 8,
    region: "Sudeste • SP / RJ / MG / ES",
    description: "Dança de roda afro-brasileira conduzida por tambores, cantos poéticos e palmas marcadas.",
    audioId: "danca_jongo_01",
  },
  {
    id: "3TsHLNHZokA",
    title: "Maracatu Nação",
    emoji: "👑",
    playlistIndex: 9,
    region: "Pernambuco • PE",
    description: "Cortejo real com alfaias, gonguês e fantasias majestosas celebrando a herança africana no Brasil.",
    audioId: "cultura_arte_africana_01",
  },
  {
    id: "6ZKIVEYiDtc",
    title: "Samba de Parelha",
    emoji: "🎶",
    playlistIndex: 14,
    region: "Sergipe • SE",
    description: "Dança em pares com passos sincronizados, sapateado animado e cantos tradicionais do Nordeste.",
    audioId: "danca_samba_roda_01",
  },
  {
    id: "qAPLndgxGu4",
    title: "Coco Alagoano",
    emoji: "🥥",
    playlistIndex: 21,
    region: "Alagoas • AL",
    description: "Roda alegre ao som de pandeiros, ganzás e batidas firmes de pés no chão cantando versos populares.",
    audioId: "danca_coco_01",
  },
  {
    id: "MhXDO1BtuCc",
    title: "Boi Bumbá",
    emoji: "🐂",
    playlistIndex: 2,
    region: "Norte e Nordeste • Maranhão",
    description: "A festa do boi enfeitado de bordados e fitas, unindo dança, música e teatro popular.",
    audioId: "danca_bumba_meu_boi_01",
  },
  {
    id: "-vlGdEcNhWg",
    title: "Danças Gaúchas",
    emoji: "🌾",
    playlistIndex: 5,
    region: "Sul • Rio Grande do Sul",
    description: "Coreografias tradicionais dos pampas marcadas pela elegância, giros em pares e sapateado animado.",
    audioId: "conceito_tipos_danca_01",
  },
];

interface BrazilianDancesPlaylistProps {
  onAddPoints: (pts: number) => void;
}

export default function BrazilianDancesPlaylist({ onAddPoints }: BrazilianDancesPlaylistProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);

  const currentVideo = BRAZILIAN_DANCE_VIDEOS[activeIndex];
  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${currentVideo.id}&list=${PLAYLIST_ID}&index=${currentVideo.playlistIndex}`;
  const fullPlaylistUrl = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVideo.id}?rel=0`;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? BRAZILIAN_DANCE_VIDEOS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === BRAZILIAN_DANCE_VIDEOS.length - 1 ? 0 : prev + 1));
  };

  const handleMarkWatched = () => {
    if (watchedIds.includes(currentVideo.id)) return;
    setWatchedIds((prev) => [...prev, currentVideo.id]);
    onAddPoints(20);
  };

  const isWatched = watchedIds.includes(currentVideo.id);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-[28px] p-5 md:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-yellow-100">
            <Film className="w-4 h-4" /> Playlist para Aulas de Arte
          </div>
          <h3 className="text-2xl md:text-3xl font-black leading-tight">
            🎬 Danças Brasileiras
          </h3>
          <p className="text-sm font-bold text-white/95">
            {BRAZILIAN_DANCE_VIDEOS.length} vídeos da série Danças Brasileiras (Instituto Brincante) para assistir com a turma!
          </p>
        </div>

        <a
          href={fullPlaylistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 hover:bg-yellow-50 font-black text-xs sm:text-sm px-4 py-3 rounded-2xl shadow-sm shrink-0 transition-colors"
        >
          <span>Abrir playlist no YouTube</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Main Classroom Video Player */}
      <div className="bg-gray-900 rounded-[32px] overflow-hidden shadow-xl border-4 border-yellow-200">
        <div className="aspect-video w-full bg-black">
          <iframe
            key={currentVideo.id}
            src={embedUrl}
            title={`Danças Brasileiras — ${currentVideo.title}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {/* Active Video Info & Controls */}
        <div className="bg-amber-50 p-5 md:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap text-xs font-black uppercase tracking-wider text-orange-600">
                <span>
                  Vídeo {activeIndex + 1} de {BRAZILIAN_DANCE_VIDEOS.length}
                </span>
                <span>•</span>
                <span>{currentVideo.region}</span>
              </div>
              <h4 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <span>{currentVideo.emoji}</span>
                <span>{currentVideo.title}</span>
              </h4>
              <p className="text-sm md:text-base font-bold text-gray-700 leading-relaxed">
                {currentVideo.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleMarkWatched}
                disabled={isWatched}
                className={`px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                  isWatched
                    ? "bg-green-100 text-green-700 border-2 border-green-300"
                    : "bg-green-500 hover:bg-green-600 text-white shadow-sm"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isWatched ? "Assistido! +20⭐" : "Marcar assistido (+20⭐)"}
              </button>
              <a
                href={youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-100 text-gray-800 border-2 border-gray-200 font-black text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t-2 border-amber-200/80">
            <PincelAudioButton
              trackId={currentVideo.audioId}
              label={`Pincel Mágico: ${currentVideo.title}`}
              compact
              onNewDiscovery={() => onAddPoints(10)}
            />

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={goPrev}
                className="px-4 py-2 rounded-xl bg-white hover:bg-amber-100 text-amber-950 border-2 border-amber-300 font-black text-xs sm:text-sm flex items-center gap-1 cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Anterior
              </button>
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm flex items-center gap-1 cursor-pointer shadow-sm transition-colors"
              >
                Próximo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Selector Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-black uppercase tracking-wider text-gray-600">
            Escolha a dança para exibir ({watchedIds.length}/{BRAZILIAN_DANCE_VIDEOS.length} assistidos)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {BRAZILIAN_DANCE_VIDEOS.map((video, idx) => {
            const isActive = idx === activeIndex;
            const watched = watchedIds.includes(video.id);
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-2xl overflow-hidden border-3 transition-all cursor-pointer flex flex-col bg-white shadow-sm ${
                  isActive
                    ? "border-orange-500 ring-2 ring-orange-200 scale-102 shadow-md"
                    : "border-yellow-100 hover:border-orange-300"
                }`}
              >
                <div className="relative aspect-video bg-amber-100 overflow-hidden">
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                      isActive ? "bg-orange-600/30 opacity-100" : "bg-black/25 opacity-0 hover:opacity-100"
                    }`}
                  >
                    <span className="w-9 h-9 rounded-full bg-white text-orange-600 flex items-center justify-center shadow-md">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute top-1.5 left-1.5 bg-black/75 text-white text-[10px] font-black px-2 py-0.5 rounded-lg tabular-nums">
                    {idx + 1}
                  </span>
                  {watched && (
                    <span className="absolute top-1.5 right-1.5 bg-green-500 text-white rounded-full p-0.5 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div className="p-2.5 flex-1 flex flex-col justify-between gap-1">
                  <p className="text-xs font-black text-gray-900 leading-tight">
                    {video.emoji} {video.title}
                  </p>
                  <p className="text-[10px] font-bold text-gray-500 truncate">{video.region}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
