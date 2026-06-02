export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  icon: string; // lucide icon name
}

export interface ChatMessage {
  id: string;
  sender: "user" | "oracle" | "system";
  text: string;
  timestamp: string;
}

export interface DreamLog {
  id: string;
  title: string;
  content: string;
  date: string;
  emotion: string; // e.g. "surreal", "melancholy", "liquid", "cyber"
}

export interface RetroApp {
  id: string;
  title: string;
  icon: string;
  defaultWidth?: number;
  defaultHeight?: number;
}
