
export interface TranscriptionSegment {
  id: string;
  text: string;
  timestamp: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  RECORDING = 'RECORDING',
  REFINING = 'REFINING',
  ERROR = 'ERROR'
}

export interface SavedSession {
  id: string;
  rawText: string;
  refinedText: string;
  timestamp: number;
}

export interface AppState {
  status: AppStatus;
  rawText: string;
  refinedText: string;
  history: SavedSession[];
  error: string | null;
}
