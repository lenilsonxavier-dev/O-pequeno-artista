export type AudioCategory =
  | 'artista'
  | 'conceito'
  | 'cultura'
  | 'danca'
  | 'genero'
  | 'historia'
  | 'padrao'
  | 'teatro'
  | 'tecnica';

export type BindingType = 'mapeado_direto' | 'expansao_recomendada';

export interface AudioTrack {
  id: string;
  slug: string;
  category: AudioCategory;
  categoryLabel: string;
  title: string;
  subject: string;
  themes: string[];
  bindingType: BindingType;
  targetModules: string[];
  routes: string[];
  dataIds: Record<string, string | undefined>;
  integrationNote: string;
  originalFilename: string;
  filePath: string;
  durationSeconds: number;
  fileSizeBytes: number;
  bitrateKbps: number;
}

export interface AudioCatalog {
  project: string;
  repository: string;
  liveUrl: string;
  generatedAt: string;
  totalTracks: number;
  summary: {
    byCategory: Array<{ category: string; label: string; count: number }>;
    bySubject: Array<{ subject: string; count: number }>;
    directBindingsCount: number;
    expansionCount: number;
  };
  tracks: AudioTrack[];
}
