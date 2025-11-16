export interface Settings {
  timeFormat: '12h' | '24h';
  showSeconds: boolean;
  gridRows: number;
  gridCols: number;
  animationSpeed: number; // in milliseconds
  clockFaceColor: string;
  hourHandColor: string;
  minuteHandColor: string;
  backgroundColor: string;
  visualStyle: '2d' | '3d';
}

export interface ClockHandPosition {
  hourAngle: number; // 0-360 degrees
  minuteAngle: number; // 0-360 degrees
}

export const DEFAULT_SETTINGS: Settings = {
  timeFormat: '24h',
  showSeconds: false,
  gridRows: 5,
  gridCols: 3,
  animationSpeed: 400,
  clockFaceColor: '#f5f5f5',
  hourHandColor: '#2c3e50',
  minuteHandColor: '#666666',
  backgroundColor: '#ecf0f1',
  visualStyle: '2d',
};
