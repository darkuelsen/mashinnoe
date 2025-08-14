// Типы для системы машинного зрения
export interface AnimalDetection {
  id: string;
  confidence: number;
  boundingBox: BoundingBox;
  udderPosition: Point;
  bodyParts: BodyParts;
  status: DetectionStatus;
  timestamp: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface BodyParts {
  udder: Point[];
  teats: Point[];
  head: Point;
  body: BoundingBox;
}

export type DetectionStatus = 
  | 'detected' 
  | 'analyzing' 
  | 'positioning' 
  | 'ready_for_attachment' 
  | 'attached' 
  | 'milking' 
  | 'complete' 
  | 'error';

export interface VisionConfig {
  confidenceThreshold: number;
  detectionInterval: number;
  cameraResolution: { width: number; height: number };
  enableUdderDetection: boolean;
  enableTeatDetection: boolean;
}

export interface MilkingPosition {
  robotPosition: Point;
  attachmentAngle: number;
  distance: number;
  isOptimal: boolean;
}