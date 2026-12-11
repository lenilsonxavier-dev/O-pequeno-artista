import { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import type { AudioCatalog } from '../types/audio';

interface JsonExplorerViewProps {
  catalog: AudioCatalog;
  onDownloadJson: () => void;
}

const HOOK_CODE = `// src/utils/quirinoAudio.ts (para adicionar no repositório PQAQuirino)
import catalog from '../data/quirino-audio-catalog.json';

let activeAudio: HTMLAudioElement | null = null;

export interface QuirinoAudioTrack {
  id: string;
  title: string;
  subject: string;
  category: string;
  themes: string[];
  originalFilename: string;
  filePath: string;
  routes: string[];
  dataIds: Record<string, string | undefined>;
}

// Se você exportar a pasta public/assets/aistudio/ daqui do AI Studio, use 'aistudio'.
// Se subir os MP3 originais direto do seu PC para public/audio/, use 'local'.
const AUDIO_SOURCE_MODE: 'aistudio' | 'local' = 'aistudio';

function resolveAudioUrl(track: QuirinoAudioTrack): string {
  return AUDIO_SOURCE_MODE === 'aistudio'
    ? track.filePath
    : \`/audio/\${track.originalFilename}\`;
}

export function getAudioById(trackId: string): QuirinoAudioTrack | undefined {
  return catalog.tracks.find((t) => t.id === trackId);
}

export function getAudiosForArtwork(artworkId: string): QuirinoAudioTrack[] {
  return catalog.tracks.filter(
    (t) => t.dataIds.artworkId === artworkId || t.dataIds.secondaryArtworkId === artworkId
  );
}

export function getAudiosForLesson(lessonId: string): QuirinoAudioTrack[] {
  return catalog.tracks.filter(
    (t) => t.dataIds.lessonId === lessonId || t.dataIds.secondaryLessonId === lessonId
  );
}

export function getAudiosForTradition(traditionId: string): QuirinoAudioTrack[] {
  return catalog.tracks.filter((t) => t.dataIds.traditionId === traditionId);
}

export function playPincelAudio(trackId: string, onEnded?: () => void): HTMLAudioElement | null {
  const track = getAudioById(trackId);
  if (!track) return null;

  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }

  const audio = new Audio(resolveAudioUrl(track));
  activeAudio = audio;
  if (onEnded) audio.addEventListener('ended', onEnded, { once: true });
  audio.play().catch(() => {});
  return audio;
}

export function stopPincelAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}`;

export default function JsonExplorerView({ catalog, onDownloadJson }: JsonExplorerViewProps) {
  const [activeTab, setActiveTab] = useState<'json' | 'helper' | 'guide'>('json');
  const [copied, setCopied] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPreview =
    selectedCategory === 'all'
      ? catalog
      : {
          ...catalog,
          totalTracks: catalog.tracks.filter((t) => t.category === selectedCategory).length,
          tracks: catalog.tracks.filter((t) => t.category === selectedCategory),
        };

  const jsonString = JSON.stringify(filteredPreview, null, 2);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Catálogo JSON e Utilitário TypeScript
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Arquivo pronto disponível em <span className="font-mono text-slate-800">/quirino-audio-catalog.json</span> com todas as 132 faixas categorizadas.
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadJson}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Baixar JSON Completo
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('json')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'json'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            quirino-audio-catalog.json
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('helper')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'helper'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            quirinoAudio.ts (Player Hook)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'guide'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Passo a Passo de Implementação
          </button>
        </div>
      </div>

      {activeTab === 'json' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
            <div className="flex items-center gap-2">
              <label htmlFor="json-cat-filter" className="text-xs font-semibold text-slate-600">
                Filtrar prévia JSON:
              </label>
              <select
                id="json-cat-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-slate-800"
              >
                <option value="all">Todas as categorias ({catalog.totalTracks})</option>
                {catalog.summary.byCategory.map((c) => (
                  <option key={c.category} value={c.category}>
                    {c.label} ({c.count})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(jsonString)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'JSON Copiado' : 'Copiar JSON'}
            </button>
          </div>
          <pre className="p-5 bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-[620px] leading-relaxed">
            <code>{jsonString}</code>
          </pre>
        </div>
      )}

      {activeTab === 'helper' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <span className="text-xs font-mono text-slate-700">src/utils/quirinoAudio.ts</span>
            <button
              type="button"
              onClick={() => handleCopy(HOOK_CODE)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Código Copiado' : 'Copiar Helper'}
            </button>
          </div>
          <pre className="p-5 bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
            <code>{HOOK_CODE}</code>
          </pre>
        </div>
      )}

      {activeTab === 'guide' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                1. Hospedagem dos arquivos MP3 no repositório PQAQuirino
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Copie os 132 arquivos MP3 para <span className="font-mono text-slate-800">public/audio/pincel/</span> no projeto <span className="font-mono text-slate-800">PQAQuirino</span> (ou mantenha <span className="font-mono text-slate-800">public/assets/aistudio/</span> conforme definido em <span className="font-mono text-slate-800">filePath</span> no JSON). Na Vercel, arquivos em <span className="font-mono text-slate-800">public/</span> são servidos estaticamente com cache de CDN sem aumentar o bundle JavaScript.
              </p>
            </div>

            <div className="space-y-1 border-t border-slate-100 pt-4">
              <h3 className="text-base font-bold text-slate-900">
                2. Uso de player global único (evitar sobreposição de vozes)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Como crianças costumam clicar rápido entre cards e abas, mantenha uma única instância global de <span className="font-mono text-slate-800">HTMLAudioElement</span> (como em <span className="font-mono text-slate-800">quirinoAudio.ts</span>) que interrompe o áudio anterior antes de iniciar o novo.
              </p>
            </div>

            <div className="space-y-1 border-t border-slate-100 pt-4">
              <h3 className="text-base font-bold text-slate-900">
                3. Conexão automática via dataIds (sem duplicar textos)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Em <span className="font-mono text-slate-800">ArtworkDetail.tsx</span>, basta chamar <span className="font-mono text-slate-800">getAudiosForArtwork(artwork.id)</span> para exibir automaticamente o botão "Ouvir explicação do Pincel" nas 21 obras já existentes — incluindo artista, conceito e técnica vinculados.
              </p>
            </div>

            <div className="space-y-1 border-t border-slate-100 pt-4">
              <h3 className="text-base font-bold text-slate-900">
                4. Expansão de 50 faixas prontas para novas aulas
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                As 50 faixas marcadas como <span className="font-mono text-slate-800">expansao_recomendada</span> já vêm agrupadas para criar: (a) uma linha do tempo completa em <span className="font-mono text-slate-800">HistorySection.tsx</span> (Idade Média, Clássico, Barroco, Romantismo), (b) um "Explorador de Gêneros Musicais" (18 ritmos) dentro de <span className="font-mono text-slate-800">Sons da Natureza</span>, e (c) 9 novas danças no palco de <span className="font-mono text-slate-800">DanceTheatre.tsx</span> (Frevo, Forró, Samba de Roda, Jongo, Balé, Sapateado, Jazz e Danças Urbanas).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
