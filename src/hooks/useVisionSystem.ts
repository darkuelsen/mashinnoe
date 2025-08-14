import { useState, useEffect, useCallback } from 'react';
import { VisionService } from '../services/VisionService';
import { AnimalDetection, VisionConfig, MilkingPosition } from '../types/vision';

const defaultConfig: VisionConfig = {
  confidenceThreshold: 0.85,
  detectionInterval: 500,
  cameraResolution: { width: 1920, height: 1080 },
  enableUdderDetection: true,
  enableTeatDetection: true
};

export const useVisionSystem = () => {
  const [visionService] = useState(() => new VisionService(defaultConfig));
  const [isActive, setIsActive] = useState(false);
  const [currentDetection, setCurrentDetection] = useState<AnimalDetection | null>(null);
  const [milkingPosition, setMilkingPosition] = useState<MilkingPosition | null>(null);
  const [config, setConfig] = useState<VisionConfig>(defaultConfig);
  const [processingTime, setProcessingTime] = useState(0);

  // Подписка на события обнаружения
  useEffect(() => {
    visionService.onDetection((detection) => {
      const startTime = performance.now();
      
      setCurrentDetection(detection);
      
      if (detection) {
        const position = visionService.calculateMilkingPosition(detection);
        setMilkingPosition(position);
      } else {
        setMilkingPosition(null);
      }
      
      const endTime = performance.now();
      setProcessingTime(Math.round(endTime - startTime));
    });
  }, [visionService]);

  // Запуск системы обнаружения
  const startDetection = useCallback(() => {
    visionService.startDetection();
    setIsActive(true);
  }, [visionService]);

  // Остановка системы обнаружения
  const stopDetection = useCallback(() => {
    visionService.stopDetection();
    setIsActive(false);
    setCurrentDetection(null);
    setMilkingPosition(null);
  }, [visionService]);

  // Обновление конфигурации
  const updateConfig = useCallback((newConfig: Partial<VisionConfig>) => {
    const updatedConfig = { ...config, ...newConfig };
    setConfig(updatedConfig);
    visionService.updateConfig(updatedConfig);
  }, [config, visionService]);

  // Проверка готовности к подвешиванию
  const canAttach = useCallback(() => {
    if (!currentDetection) return false;
    return visionService.isReadyForAttachment(currentDetection);
  }, [currentDetection, visionService]);

  // Инициация подвешивания доильного аппарата
  const initiateAttachment = useCallback(() => {
    if (!currentDetection || !canAttach()) return false;
    
    // Здесь должна быть интеграция с системой управления роботом
    console.log('Инициация подвешивания доильного аппарата:', {
      animalId: currentDetection.id,
      position: milkingPosition,
      timestamp: new Date().toISOString()
    });
    
    // Обновление статуса обнаружения
    setCurrentDetection(prev => prev ? { ...prev, status: 'positioning' } : null);
    
    return true;
  }, [currentDetection, milkingPosition, canAttach]);

  return {
    // Состояние
    isActive,
    currentDetection,
    milkingPosition,
    config,
    processingTime,
    
    // Методы управления
    startDetection,
    stopDetection,
    updateConfig,
    canAttach: canAttach(),
    initiateAttachment,
    
    // Сервис для прямого доступа (если нужен)
    visionService
  };
};