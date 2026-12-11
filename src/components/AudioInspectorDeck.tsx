import { useState } from 'react';
import { Play, Pause, Volume2, Copy, Check, ArrowUpRight } from 'lucide-react';
import type { AudioTrack } from '../types/audio';

interface AudioInspectorDeckProps {
  track: AudioTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: (track: AudioTrack) => void;
  onSeek: (time: number) => void;
}

function formatSeconds(sec: number): string {
  const safe = Number.isFinite(sec) ? Math.max(0, Math.floor(sec)) : 0;
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export default function AudioInspectorDeck({
  track,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onSeek,
}: AudioInspectorDeckProps) {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const effectiveDuration = duration > 0 ? duration : track.durationSeconds;
  const progressPercent =
    effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  const dataIdEntries = Object.entries(track.dataIds).filter(([, v]) => Boolean(v));

  const codeSnippet = `// Integração no PQAQuirino (${track.targetModules[0] || 'AudioPlayer'})
import { playPincelAudio } from '@/utils/quirinoAudio';

// Rota: ${track.routes[0] || '/'}
<button onClick={() => playPincelAudio('${track.id}')}>
  Ouvir Pincel: ${track.title}
</button>`;

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 lg:sticky lg:top-6">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>{track.subject} · {track.categoryLabel}</span>
          <span className="font-mono tabular-nums">
            {(track.fileSizeBytes / 1024).toFixed(0)} KB
          </span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 leading-snug">
          {track.title}
        </h2>
        <p className="text-xs font-mono text-slate-500 truncate" title={track.originalFilename}>
          {track.originalFilename}
        </p>
      </div>

      {/* Live Audio Player */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onTogglePlay(track)}
            aria-label={isPlaying ? `Pausar ${track.title}` : `Reproduzir ${track.title}`}
            className="w-10 h-10 rounded-lg bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium">
                <Volume2 className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                {isPlaying ? 'Reproduzindo narração' : 'Pronto para ouvir'}
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                {formatSeconds(isPlaying ? currentTime : 0)} / {formatSeconds(effectiveDuration)}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={effectiveDuration || 1}
              step={0.1}
              value={isPlaying ? currentTime : 0}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Progresso do áudio"
              className="w-full h-1.5 accent-orange-600 cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ea580c ${progressPercent}%, #cbd5e1 ${progressPercent}%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Curriculum & Theme Metadata */}
      <div className="space-y-4 text-sm border-t border-slate-100 pt-5">
        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1">Temas pedagógicos</h3>
          <p className="text-slate-800 leading-relaxed">
            {track.themes.join(' · ')}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1">Status no PQAQuirino</h3>
          <p className="text-slate-800 font-medium">
            {track.bindingType === 'mapeado_direto'
              ? 'Vínculo direto com conteúdo existente'
              : 'Expansão recomendada para nova aula ou card'}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1">Módulos e rotas de destino</h3>
          <p className="text-slate-800">
            {track.targetModules.join(' · ')}
          </p>
          <p className="text-xs font-mono text-slate-500 mt-1">
            {track.routes.join('  ')}
          </p>
        </div>

        {dataIdEntries.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
              IDs em src/data.ts e componentes
            </h3>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg p-3">
              {dataIdEntries.map(([key, val]) => (
                <div key={key} className="min-w-0">
                  <dt className="text-slate-500 truncate">{key}</dt>
                  <dd className="font-mono text-slate-900 font-medium truncate">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1">Como agregar no site</h3>
          <p className="text-slate-700 leading-relaxed">
            {track.integrationNote}
          </p>
        </div>
      </div>

      {/* Code Snippet */}
      <div className="border-t border-slate-100 pt-5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600">Trecho de integração</span>
          <button
            type="button"
            onClick={handleCopySnippet}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors cursor-pointer"
          >
            {copiedSnippet ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copiado
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copiar código
              </>
            )}
          </button>
        </div>
        <pre className="bg-slate-900 text-slate-100 rounded-lg p-3.5 text-xs font-mono overflow-x-auto leading-relaxed">
          <code>{codeSnippet}</code>
        </pre>
      </div>

      <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-500">
        <span>Caminho estático</span>
        <span className="font-mono truncate max-w-[220px]" title={track.filePath}>
          {track.filePath}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs">
        <a
          href="https://github.com/lenilsonxavier-dev/PQAQuirino"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 underline underline-offset-4"
        >
          Repositório PQAQuirino <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href="https://quirino.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 underline underline-offset-4"
        >
          Site Quirino <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </aside>
  );
}
