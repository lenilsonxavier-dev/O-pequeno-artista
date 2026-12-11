import { useEffect, useState } from 'react';
import rawCatalog from '../data/audioCatalog.json';
import type { AudioCatalog, AudioTrack } from '../types/audio';

export const catalog = rawCatalog as AudioCatalog;

export const SUBJECT_TABS = [
  'Todos',
  'Artes Visuais',
  'Música',
  'História da Arte',
  'Dança',
  'Teatro',
  'Cultura e Identidade',
] as const;

export type SubjectTab = (typeof SUBJECT_TABS)[number];

export const SUBJECT_META: Record<
  SubjectTab,
  { emoji: string; description: string; accent: string; route?: string }
> = {
  Todos: {
    emoji: '🌈',
    description: 'Todas as obras, aulas, brincadeiras e 132 áudios do Pincel Mágico em um só lugar!',
    accent: 'bg-orange-500 text-white border-orange-600',
  },
  'Artes Visuais': {
    emoji: '🎨',
    description: 'Cores, linhas, pinturas famosas, técnicas e o Laboratório de Cores!',
    accent: 'bg-rose-500 text-white border-rose-600',
    route: '/gallery',
  },
  Música: {
    emoji: '🎵',
    description: 'Sons da natureza, ritmo, melodia, instrumentos e 18 gêneros musicais!',
    accent: 'bg-emerald-500 text-white border-emerald-600',
    route: '/artwork/origens-musica',
  },
  'História da Arte': {
    emoji: '📚',
    description: 'Viagem no tempo das cavernas ao Renascimento, Barroco e Arte Moderna!',
    accent: 'bg-amber-500 text-white border-amber-600',
    route: '/history',
  },
  Dança: {
    emoji: '💃',
    description: 'Bumba Meu Boi, Cavalo Marinho, Coco de Roda, Frevo, Samba e muito mais!',
    accent: 'bg-sky-500 text-white border-sky-600',
    route: '/dancetheatre',
  },
  Teatro: {
    emoji: '🎭',
    description: 'Jogo do faz de conta, fantoches, sombras, circo e palco virtual!',
    accent: 'bg-purple-500 text-white border-purple-600',
    route: '/classes',
  },
  'Cultura e Identidade': {
    emoji: '🪶',
    description: 'Grafismos indígenas, máscaras e murais africanos e raízes brasileiras!',
    accent: 'bg-teal-600 text-white border-teal-700',
    route: '/artwork/arte-indigena',
  },
};

export const ARTWORK_SUBJECT_MAP: Record<string, Exclude<SubjectTab, 'Todos'>> = {
  'arte-rupestre': 'História da Arte',
  'origens-musica': 'Música',
  'festa-boi': 'Dança',
  'cavalo-marinho': 'Dança',
  caboclinhos: 'Dança',
  'coco-roda': 'Dança',
  'artes-visuais-elementos': 'Artes Visuais',
  'teatro-elementos': 'Teatro',
  'danca-elementos': 'Dança',
  'circo-magia': 'Teatro',
  'arte-indigena': 'Cultura e Identidade',
  'tarsila-amaral': 'Artes Visuais',
  'tarsila-monstros': 'Artes Visuais',
  'candido-portinari': 'Artes Visuais',
  'vincent-van-gogh': 'Artes Visuais',
  'leonardo-da-vinci': 'História da Arte',
  michelangelo: 'História da Arte',
  'frida-kahlo': 'Artes Visuais',
  'daiara-tukano-pers': 'Cultura e Identidade',
  'carolina-maria-jesus': 'Cultura e Identidade',
  'francina-ndimande': 'Cultura e Identidade',
};

export function getArtworkSubject(artworkId: string): Exclude<SubjectTab, 'Todos'> {
  return ARTWORK_SUBJECT_MAP[artworkId] || 'Artes Visuais';
}

export function resolveAudioUrl(filePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${filePath.replace(/^\//, '')}`;
}

export const PINCEL_MAGICO_ICON = resolveAudioUrl('/assets/aistudio/image_f4b60227.png');

export function getAudioById(trackId: string): AudioTrack | undefined {
  return catalog.tracks.find((t) => t.id === trackId);
}

export function getAudiosBySubject(subject: SubjectTab): AudioTrack[] {
  if (subject === 'Todos') return catalog.tracks;
  return catalog.tracks.filter((t) => t.subject === subject);
}

export function getAudiosForArtwork(artworkId: string): AudioTrack[] {
  return catalog.tracks.filter(
    (t) => t.dataIds.artworkId === artworkId || t.dataIds.secondaryArtworkId === artworkId
  );
}

export function getAudiosForLesson(lessonId: string): AudioTrack[] {
  return catalog.tracks.filter(
    (t) => t.dataIds.lessonId === lessonId || t.dataIds.secondaryLessonId === lessonId
  );
}

export function getAudiosForTradition(traditionId: string): AudioTrack[] {
  return catalog.tracks.filter((t) => t.dataIds.traditionId === traditionId);
}

export function getAudiosForHistoryStory(historyStoryId: string): AudioTrack[] {
  return catalog.tracks.filter(
    (t) =>
      t.dataIds.historyStoryId === historyStoryId ||
      t.dataIds.secondaryHistoryStoryId === historyStoryId
  );
}

export function getAudiosForUniversalQuiz(quizItemId: string): AudioTrack[] {
  return catalog.tracks.filter((t) => t.dataIds.universalQuizId === quizItemId);
}

// === Global Singleton Audio Engine ===
interface AudioEngineState {
  playingTrackId: string | null;
  currentTime: number;
  duration: number;
}

let state: AudioEngineState = {
  playingTrackId: null,
  currentTime: 0,
  duration: 0,
};

let audioEl: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((cb) => cb());
}

function ensureAudioElement(): HTMLAudioElement {
  if (audioEl) return audioEl;
  const el = new Audio();
  el.addEventListener('timeupdate', () => {
    state = { ...state, currentTime: el.currentTime || 0 };
    emit();
  });
  el.addEventListener('loadedmetadata', () => {
    state = { ...state, duration: el.duration || 0 };
    emit();
  });
  el.addEventListener('ended', () => {
    state = { playingTrackId: null, currentTime: 0, duration: 0 };
    emit();
  });
  el.addEventListener('error', () => {
    state = { playingTrackId: null, currentTime: 0, duration: 0 };
    emit();
  });
  audioEl = el;
  return el;
}

const LISTENED_STORAGE_KEY = 'quirino_listened_audios';

export function getListenedAudioIds(): string[] {
  try {
    const raw = localStorage.getItem(LISTENED_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function markAudioListened(trackId: string): boolean {
  try {
    const current = getListenedAudioIds();
    if (current.includes(trackId)) return false;
    localStorage.setItem(LISTENED_STORAGE_KEY, JSON.stringify([...current, trackId]));
    return true;
  } catch {
    return false;
  }
}

export function togglePincelAudio(
  trackId: string,
  onNewDiscovery?: (track: AudioTrack) => void
): void {
  const track = getAudioById(trackId);
  if (!track) return;
  const el = ensureAudioElement();

  if (state.playingTrackId === track.id) {
    el.pause();
    state = { ...state, playingTrackId: null };
    emit();
    return;
  }

  const targetUrl = new URL(resolveAudioUrl(track.filePath), window.location.href).href;
  if (el.src !== targetUrl) {
    el.src = resolveAudioUrl(track.filePath);
    state = { playingTrackId: track.id, currentTime: 0, duration: track.durationSeconds };
  } else {
    state = { ...state, playingTrackId: track.id };
  }
  emit();

  el.play()
    .then(() => {
      const isNew = markAudioListened(track.id);
      if (isNew && onNewDiscovery) {
        onNewDiscovery(track);
      }
    })
    .catch(() => {
      state = { ...state, playingTrackId: null };
      emit();
    });
}

export function stopPincelAudio(): void {
  if (!audioEl) return;
  audioEl.pause();
  audioEl.currentTime = 0;
  state = { playingTrackId: null, currentTime: 0, duration: 0 };
  emit();
}

export function usePincelAudioState(): AudioEngineState {
  const [snapshot, setSnapshot] = useState<AudioEngineState>(state);

  useEffect(() => {
    const onChange = () => setSnapshot({ ...state });
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return snapshot;
}
