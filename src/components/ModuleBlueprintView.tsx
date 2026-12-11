import { Play, Pause, ChevronRight } from 'lucide-react';
import type { AudioTrack } from '../types/audio';

interface ModuleBlueprintViewProps {
  tracks: AudioTrack[];
  playingTrackId: string | null;
  selectedTrackId: string;
  onTogglePlay: (track: AudioTrack) => void;
  onSelectTrack: (track: AudioTrack) => void;
}

interface ModuleSectionSpec {
  id: string;
  name: string;
  componentFile: string;
  route: string;
  triggerPattern: string;
  description: string;
  matcher: (track: AudioTrack) => boolean;
}

const MODULE_SECTIONS: ModuleSectionSpec[] = [
  {
    id: 'classes',
    name: '01. Nossas Aulas (Teatro e Dança)',
    componentFile: 'src/components/OurClasses.tsx',
    route: '/classes',
    triggerPattern: 'Botão "Ouvir Pincel" em cada passo (stepIndex) da lição l-teatro e l-danca',
    description:
      'As lições l-teatro (O Corpo Expressivo, Objeto Mágico, Figurino) e l-danca (Coco de Roda, Cavalo Marinho, Ritmo das Palmas) recebem narrações diretas de conceito, ritmo, intensidade e tradições.',
    matcher: (t) => t.targetModules.includes('OurClasses'),
  },
  {
    id: 'dancetheatre',
    name: '02. Palco Virtual de Dança e Teatro',
    componentFile: 'src/components/DanceTheatre.tsx',
    route: '/dancetheatre',
    triggerPattern: 'Ao trocar selectedTradition (Bumba Meu Boi, Cavalo Marinho, Caboclinhos, Coco) ou clicar em Iluminação/Elementos',
    description:
      'Substitui a trilha sonora apenas em texto ("📢 Trilha Sonora") por áudio real da tradição selecionada e permite expandir o palco com novas danças regionais e gêneros teatrais.',
    matcher: (t) => t.targetModules.includes('DanceTheatre'),
  },
  {
    id: 'artwork',
    name: '03. Galeria & Detalhes da Obra',
    componentFile: 'src/components/ArtworkDetail.tsx',
    route: '/artwork/:id',
    triggerPattern: 'Card "Explicação do Pincel" logo abaixo de educationalContent + feedback de missões',
    description:
      'Cada obra em src/data.ts (Pintura Rupestre, Sons da Natureza, Bumba Meu Boi, Tarsila, Portinari, Van Gogh, Da Vinci, Michelangelo, Frida, Arte Indígena, Francina Ndimande) ganha voz própria.',
    matcher: (t) => t.targetModules.includes('ArtworkDetail') || t.targetModules.includes('Gallery'),
  },
  {
    id: 'colorlab',
    name: '04. Laboratório de Cores',
    componentFile: 'src/components/ColorLabGame.tsx',
    route: '/quizzes (aba Lab. de Cores)',
    triggerPattern: 'Disparo contextual ao misturar cores (primária, secundária, terciária, neutra) ou abrir o Círculo Cromático',
    description:
      'Integra os 8 áudios conceituais de cor (cor_01 a cor_08), Círculo Cromático, Escala e Harmonia diretamente nos resultados de calculateMixResult() e COMPLEMENTARES_MAP.',
    matcher: (t) => t.targetModules.includes('ColorLabGame'),
  },
  {
    id: 'history',
    name: '05. Histórias Curtas da Arte',
    componentFile: 'src/components/HistorySection.tsx',
    route: '/history',
    triggerPattern: 'Botão de áudio dentro do acordeão expandido de cada período histórico',
    description:
      'Conecta os 8 áudios de períodos históricos (Resumo, Idade Média, Renascimento, Barroco, Romantismo, Moderno, Teatro) aos cards de história da arte e artistas relacionados.',
    matcher: (t) => t.targetModules.includes('HistorySection'),
  },
  {
    id: 'quizzes',
    name: '06. Arte Universal, Quizzes e Feedback',
    componentFile: 'src/components/UniversalArtQuiz.tsx · QuizzesSection.tsx',
    route: '/quizzes',
    triggerPattern: 'Narração de feedback pós-resposta + som padrão pincel_padrao_resposta_01',
    description:
      'Aprimora o playQuizAudio() de sintetizador simples para tocar a explicação do artista (Dalí, Monet, Picasso, Britto, Milhazes, Vik Muniz, Tarsila, Portinari, Frida, Van Gogh, Da Vinci) após responder.',
    matcher: (t) =>
      t.targetModules.includes('UniversalArtQuiz') || t.targetModules.includes('QuizzesSection'),
  },
];

export default function ModuleBlueprintView({
  tracks,
  playingTrackId,
  selectedTrackId,
  onTogglePlay,
  onSelectTrack,
}: ModuleBlueprintViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
        <h2 className="text-xl font-bold text-slate-900">
          Arquitetura de Integração por Módulo do PQAQuirino
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          O repositório <span className="font-mono text-slate-800">lenilsonxavier-dev/PQAQuirino</span> organiza o ensino de Arte em seis módulos principais. Abaixo está o plano exato de onde encaixar cada grupo de faixas do mascote Pincel sem alterar o fluxo lúdico das crianças.
        </p>
      </div>

      <div className="space-y-4">
        {MODULE_SECTIONS.map((mod) => {
          const matched = tracks.filter(mod.matcher);
          const directCount = matched.filter((t) => t.bindingType === 'mapeado_direto').length;
          const expansionCount = matched.length - directCount;

          return (
            <section
              key={mod.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono text-orange-700 font-medium">{mod.route}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{mod.componentFile}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{mod.name}</h3>
                </div>
                <div className="text-xs text-slate-600 tabular-nums shrink-0">
                  <span className="font-semibold text-slate-900">{matched.length}</span> faixas
                  <span aria-hidden="true"> · </span>
                  <span>{directCount} diretas</span>
                  {expansionCount > 0 && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{expansionCount} expansão</span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>

              <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Gatilho recomendado: </span>
                {mod.triggerPattern}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                {matched.map((track) => {
                  const isPlaying = playingTrackId === track.id;
                  const isSelected = selectedTrackId === track.id;

                  return (
                    <div
                      key={`${mod.id}-${track.id}`}
                      onClick={() => onSelectTrack(track)}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-orange-50/70 border-orange-300'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onTogglePlay(track);
                          }}
                          aria-label={isPlaying ? `Pausar ${track.title}` : `Ouvir ${track.title}`}
                          className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isPlaying
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {isPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 ml-0.5" />
                          )}
                        </button>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {track.title}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {track.categoryLabel} · {track.bindingType === 'mapeado_direto' ? 'Direto' : 'Expansão'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-slate-500 tabular-nums">
                        <span>{track.durationSeconds}s</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
