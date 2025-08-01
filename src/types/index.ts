export interface Obstacle {
  label: string;
  confidence: number;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface Alert {
  id: string;
  type: 'fall' | 'obstacle';
  title: string;
  description: string;
  timestamp: string;
  confidence?: number;
}

export interface ActivityData {
  name: string;
  walking: number;
  sitting: number;
  resting: number;
}
