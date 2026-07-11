export type AppID = 'wiki' | 'radio' | 'maps' | 'recovery' | 'system' | 'docs' | 'browser' | 'terminal' | 'files' | 'settings';

export interface AppWindow {
  id: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export type PowerMode = 'standard' | 'saving' | 'extreme';

export interface RecoveryLog {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface RecoveredFile {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'document' | 'database' | 'audio';
  content?: string;
  recoveryPercentage: number;
}

export interface RadioPreset {
  frequency: number;
  label: string;
  isGovernment: boolean;
}

export interface RadioLog {
  id: string;
  time: string;
  sender: string;
  message: string;
  strength: number; // 0-100
}

export interface WikiArticle {
  id: string;
  title: string;
  category: 'firstaid' | 'tech' | 'survival' | 'os';
  tags: string[];
  summary: string;
  content: string;
}

export interface ShelterPoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'shelter' | 'water' | 'radio_tower' | 'hazard';
  status: 'active' | 'warning' | 'inactive';
  details: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  duration?: number;
}

