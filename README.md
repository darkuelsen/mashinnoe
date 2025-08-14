# Система машинного зрения для автоматизированного доения

Модульная система компьютерного зрения для обнаружения животных и управления автоматическим подвешиванием доильных аппаратов.

## Основные компоненты

### 1. VisionService (`src/services/VisionService.ts`)
Основной сервис для обработки машинного зрения:
- Обнаружение животных в реальном времени
- Определение позиции вымени и сосков
- Расчет оптимальной позиции для подвешивания
- Управление конфигурацией системы

```typescript
import { VisionService } from './services/VisionService';

const visionService = new VisionService(config);
visionService.startDetection();
visionService.onDetection((detection) => {
  if (detection) {
    const position = visionService.calculateMilkingPosition(detection);
    // Интеграция с роботом
  }
});
```

### 2. Типы данных (`src/types/vision.ts`)
Определения интерфейсов для:
- `AnimalDetection` - данные обнаружения животного
- `MilkingPosition` - позиция для подвешивания
- `VisionConfig` - конфигурация системы

### 3. React компоненты
- `VisionCanvas` - отображение детекции на видео
- `VisionControls` - панель управления
- `VisionStatus` - статус системы

### 4. React Hook (`src/hooks/useVisionSystem.ts`)
Готовый хук для интеграции в React приложения:

```typescript
const {
  isActive,
  currentDetection,
  milkingPosition,
  startDetection,
  stopDetection,
  canAttach,
  initiateAttachment
} = useVisionSystem();
```

## Интеграция в существующий проект

### 1. Установка зависимостей
```bash
npm install lucide-react
```

### 2. Копирование файлов
Скопируйте следующие файлы в ваш проект:
- `src/types/vision.ts`
- `src/services/VisionService.ts`
- `src/components/VisionCanvas.tsx`
- `src/components/VisionControls.tsx`
- `src/components/VisionStatus.tsx`
- `src/hooks/useVisionSystem.ts`

### 3. Базовое использование

```typescript
import { useVisionSystem } from './hooks/useVisionSystem';
import { VisionCanvas } from './components/VisionCanvas';

function MilkingSystem() {
  const {
    isActive,
    currentDetection,
    startDetection,
    stopDetection,
    canAttach,
    initiateAttachment
  } = useVisionSystem();

  return (
    <div>
      <div className="camera-feed">
        <VisionCanvas 
          detection={currentDetection}
          width={640}
          height={480}
        />
      </div>
      
      <button onClick={startDetection} disabled={isActive}>
        Запустить обнаружение
      </button>
      
      <button onClick={initiateAttachment} disabled={!canAttach}>
        Подвесить доильный аппарат
      </button>
    </div>
  );
}
```

### 4. Интеграция с роботом

```typescript
// В вашем сервисе управления роботом
import { VisionService } from './services/VisionService';

class RobotController {
  constructor(private visionService: VisionService) {
    this.visionService.onDetection(this.handleDetection.bind(this));
  }

  private handleDetection(detection: AnimalDetection | null) {
    if (detection && this.visionService.isReadyForAttachment(detection)) {
      const position = this.visionService.calculateMilkingPosition(detection);
      this.moveRobotToPosition(position);
    }
  }

  private moveRobotToPosition(position: MilkingPosition) {
    // Ваша логика управления роботом
    console.log('Перемещение робота в позицию:', position);
  }
}
```

## Конфигурация

```typescript
const config: VisionConfig = {
  confidenceThreshold: 0.85,      // Минимальная уверенность обнаружения
  detectionInterval: 500,         // Интервал обработки кадров (мс)
  cameraResolution: { 
    width: 1920, 
    height: 1080 
  },
  enableUdderDetection: true,     // Включить обнаружение вымени
  enableTeatDetection: true       // Включить обнаружение сосков
};
```

## API методы

### VisionService
- `startDetection()` - запуск обнаружения
- `stopDetection()` - остановка обнаружения
- `onDetection(callback)` - подписка на события
- `calculateMilkingPosition(detection)` - расчет позиции
- `isReadyForAttachment(detection)` - проверка готовности
- `updateConfig(config)` - обновление настроек

### useVisionSystem Hook
- `isActive` - статус системы
- `currentDetection` - текущее обнаружение
- `milkingPosition` - позиция для подвешивания
- `canAttach` - готовность к подвешиванию
- `startDetection()` - запуск
- `stopDetection()` - остановка
- `initiateAttachment()` - инициация подвешивания

## Расширение функциональности

### Добавление новых алгоритмов обнаружения
Расширьте `VisionService.processFrame()` для интеграции с реальными ML моделями:

```typescript
private async processFrame(): Promise<AnimalDetection | null> {
  // Интеграция с TensorFlow.js, OpenCV.js или другими библиотеками
  const imageData = this.captureFrame();
  const results = await this.mlModel.detect(imageData);
  return this.convertToDetection(results);
}
```

### Добавление новых типов обнаружения
Расширьте интерфейс `AnimalDetection` для дополнительных данных:

```typescript
interface AnimalDetection {
  // ... существующие поля
  healthStatus?: 'healthy' | 'sick' | 'unknown';
  behaviorAnalysis?: BehaviorData;
  milkQualityPrediction?: QualityData;
}
```

Эта система предоставляет полную основу для интеграции машинного зрения в проекты автоматизированного доения коров.