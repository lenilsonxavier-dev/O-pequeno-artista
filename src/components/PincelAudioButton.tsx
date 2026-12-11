import { Volume2, Pause, Play } from 'lucide-react';
import { getAudioById, togglePincelAudio, usePincelAudioState } from '../utils/quirinoAudio';
import type { AudioTrack } from '../types/audio';

interface PincelAudioButtonProps {
  trackId: string;
  label?: string;
  compact?: boolean;
  onNewDiscovery?: (track: AudioTrack) => void;
}

export default function PincelAudioButton({
  trackId,
  label,
  compact = false,
  onNewDiscovery,
}: PincelAudioButtonProps) {
  const { playingTrackId } = usePincelAudioState();
  const track = getAudioById(trackId);
  if (!track) return null;

  const isPlaying = playingTrackId === track.id;

  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          togglePincelAudio(track.id, onNewDiscovery);
        }}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-black text-xs transition-all cursor-pointer shadow-sm ${
          isPlaying
            ? 'bg-orange-600 text-white ring-2 ring-orange-300'
            : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300'
        }`}
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        <span>{label || track.title}</span>
        <span className="opacity-75 font-mono tabular-nums">{track.durationSeconds}s</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        togglePincelAudio(track.id, onNewDiscovery);
      }}
      className={`w-full sm:w-auto inline-flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 font-black text-sm transition-all cursor-pointer shadow-sm ${
        isPlaying
          ? 'bg-orange-500 border-orange-600 text-white shadow-md'
          : 'bg-yellow-50 hover:bg-yellow-100 border-yellow-300 text-orange-950'
      }`}
    >
      <span className="flex items-center gap-2.5 min-w-0">
        <span
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
            isPlaying ? 'bg-white text-orange-600' : 'bg-orange-500 text-white'
          }`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </span>
        <span className="truncate">{label || `Ouvir Pincel: ${track.title}`}</span>
      </span>
      <span className="text-xs font-mono tabular-nums opacity-80 shrink-0">
        {track.durationSeconds}s
      </span>
    </button>
  );
}
