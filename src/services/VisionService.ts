import { AnimalDetection, VisionConfig, MilkingPosition, Point } from '../types/vision';

export class VisionService {
  private config: VisionConfig;
  private isActive: boolean = false;
  private detectionCallbacks: ((detection: AnimalDetection | null) => void)[] = [];

  constructor(config: VisionConfig) {
    this.config = config;
  }

  // Запуск системы машинного зрения
  public startDetection(): void {
    this.isActive = true;
    this.runDetectionLoop();
  }

  // Остановка системы
  public stopDetection(): void {
    this.isActive = false;
  }

  // Подписка на события обнаружения
  public onDetection(callback: (detection: AnimalDetection | null) => void): void {
    this.detectionCallbacks.push(callback);
  }

  // Основной цикл обнаружения
  private runDetectionLoop(): void {
    if (!this.isActive) return;

    const detection = this.processFrame();
    this.notifyDetection(detection);

    setTimeout(() => {
      this.runDetectionLoop();
    }, this.config.detectionInterval);
  }

  // Обработка кадра (симуляция ML модели)
  private processFrame(): AnimalDetection | null {
    // Симуляция обнаружения животного
    if (Math.random() > 0.3) {
      return this.generateMockDetection();
    }
    return null;
  }

  // Генерация тестового обнаружения
  private generateMockDetection(): AnimalDetection {
    const baseX = 200 + Math.random() * 200;
    const baseY = 150 + Math.random() * 100;
    
    return {
      id: `COW-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`,
      confidence: 0.85 + Math.random() * 0.15,
      boundingBox: {
        x: baseX,
        y: baseY,
        width: 280 + Math.random() * 60,
        height: 200 + Math.random() * 40
      },
      udderPosition: {
        x: baseX + 140 + Math.random() * 40,
        y: baseY + 160 + Math.random() * 30
      },
      bodyParts: {
        udder: this.generateUdderPoints(baseX + 140, baseY + 160),
        teats: this.generateTeatPoints(baseX + 140, baseY + 160),
        head: { x: baseX + 50, y: baseY + 30 },
        body: {
          x: baseX + 20,
          y: baseY + 40,
          width: 240,
          height: 120
        }
      },
      status: 'detected',
      timestamp: Date.now()
    };
  }

  // Генерация точек вымени
  private generateUdderPoints(centerX: number, centerY: number): Point[] {
    return [
      { x: centerX - 20, y: centerY - 10 },
      { x: centerX + 20, y: centerY - 10 },
      { x: centerX + 15, y: centerY + 15 },
      { x: centerX - 15, y: centerY + 15 }
    ];
  }

  // Генерация точек сосков
  private generateTeatPoints(centerX: number, centerY: number): Point[] {
    return [
      { x: centerX - 15, y: centerY + 20 },
      { x: centerX - 5, y: centerY + 22 },
      { x: centerX + 5, y: centerY + 22 },
      { x: centerX + 15, y: centerY + 20 }
    ];
  }

  // Уведомление подписчиков
  private notifyDetection(detection: AnimalDetection | null): void {
    this.detectionCallbacks.forEach(callback => callback(detection));
  }

  // Расчет оптимальной позиции для подвешивания
  public calculateMilkingPosition(detection: AnimalDetection): MilkingPosition {
    const udder = detection.udderPosition;
    
    // Расчет позиции робота относительно вымени
    const robotPosition: Point = {
      x: udder.x,
      y: udder.y + 50 // Позиция снизу от вымени
    };

    // Расчет угла подхода
    const attachmentAngle = this.calculateOptimalAngle(detection);
    
    // Расчет расстояния
    const distance = this.calculateDistance(robotPosition, udder);

    return {
      robotPosition,
      attachmentAngle,
      distance,
      isOptimal: detection.confidence > 0.9 && distance < 100
    };
  }

  // Расчет оптимального угла подхода
  private calculateOptimalAngle(detection: AnimalDetection): number {
    // Упрощенный расчет угла на основе позиции животного
    const bodyCenter = {
      x: detection.boundingBox.x + detection.boundingBox.width / 2,
      y: detection.boundingBox.y + detection.boundingBox.height / 2
    };
    
    const udder = detection.udderPosition;
    
    return Math.atan2(udder.y - bodyCenter.y, udder.x - bodyCenter.x) * 180 / Math.PI;
  }

  // Расчет расстояния между точками
  private calculateDistance(point1: Point, point2: Point): number {
    return Math.sqrt(Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2));
  }

  // Обновление конфигурации
  public updateConfig(newConfig: Partial<VisionConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  // Получение текущей конфигурации
  public getConfig(): VisionConfig {
    return { ...this.config };
  }

  // Проверка готовности к подвешиванию
  public isReadyForAttachment(detection: AnimalDetection): boolean {
    const position = this.calculateMilkingPosition(detection);
    return position.isOptimal && 
           detection.confidence > this.config.confidenceThreshold &&
           detection.status === 'detected';
  }
}