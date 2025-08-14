import React from 'react';
import { Activity, CheckCircle, AlertTriangle, Clock, Target } from 'lucide-react';
import { AnimalDetection, MilkingPosition } from '../types/vision';

interface VisionStatusProps {
  isActive: boolean;
  detection: AnimalDetection | null;
  milkingPosition: MilkingPosition | null;
  processingTime: number;
}

export const VisionStatus: React.FC<VisionStatusProps> = ({
  isActive,
  detection,
  milkingPosition,
  processingTime
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'detected':
      case 'ready_for_attachment':
        return 'text-green-500';
      case 'analyzing':
      case 'positioning':
        return 'text-blue-500';
      case 'attached':
      case 'milking':
        return 'text-yellow-500';
      case 'complete':
        return 'text-green-400';
      case 'error':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'detected':
      case 'ready_for_attachment':
      case 'complete':
        return <CheckCircle className="w-4 h-4" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4" />;
      case 'analyzing':
      case 'positioning':
      case 'attached':
      case 'milking':
        return <Activity className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Activity className="w-5 h-5 mr-2" />
        Статус машинного зрения
      </h3>
      
      <div className="space-y-4">
        {/* Общий статус системы */}
        <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
          <div className="flex items-center">
            <Activity className="w-4 h-4 mr-2" />
            <span>Система обнаружения</span>
          </div>
          <div className={`flex items-center ${isActive ? 'text-green-500' : 'text-red-500'}`}>
            {isActive ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span className="ml-1 text-sm">{isActive ? 'Активна' : 'Неактивна'}</span>
          </div>
        </div>

        {/* Статус обнаружения */}
        {detection ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
              <div className="flex items-center">
                <Target className="w-4 h-4 mr-2" />
                <span>Обнаружение животного</span>
              </div>
              <div className={`flex items-center ${getStatusColor(detection.status)}`}>
                {getStatusIcon(detection.status)}
                <span className="ml-1 text-sm">Обнаружено</span>
              </div>
            </div>

            {/* Детали обнаружения */}
            <div className="bg-gray-700 rounded p-4">
              <h4 className="font-medium mb-2">Детали обнаружения</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">ID животного:</span>
                  <div className="font-mono">{detection.id}</div>
                </div>
                <div>
                  <span className="text-gray-400">Уверенность:</span>
                  <div className="font-mono">{(detection.confidence * 100).toFixed(1)}%</div>
                </div>
                <div>
                  <span className="text-gray-400">Позиция вымени:</span>
                  <div className="font-mono">
                    ({detection.udderPosition.x.toFixed(0)}, {detection.udderPosition.y.toFixed(0)})
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Сосков обнаружено:</span>
                  <div className="font-mono">{detection.bodyParts.teats.length}</div>
                </div>
              </div>
            </div>

            {/* Позиция для подвешивания */}
            {milkingPosition && (
              <div className="bg-gray-700 rounded p-4">
                <h4 className="font-medium mb-2">Позиция для подвешивания</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Позиция робота:</span>
                    <div className="font-mono">
                      ({milkingPosition.robotPosition.x.toFixed(0)}, {milkingPosition.robotPosition.y.toFixed(0)})
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400">Угол подхода:</span>
                    <div className="font-mono">{milkingPosition.attachmentAngle.toFixed(1)}°</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Расстояние:</span>
                    <div className="font-mono">{milkingPosition.distance.toFixed(1)}px</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Готовность:</span>
                    <div className={`font-mono ${milkingPosition.isOptimal ? 'text-green-400' : 'text-red-400'}`}>
                      {milkingPosition.isOptimal ? 'Оптимально' : 'Не готово'}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-2" />
              <span>Обнаружение животного</span>
            </div>
            <div className="flex items-center text-gray-400">
              <Clock className="w-4 h-4" />
              <span className="ml-1 text-sm">Ожидание</span>
            </div>
          </div>
        )}

        {/* Производительность */}
        <div className="bg-gray-700 rounded p-4">
          <h4 className="font-medium mb-2">Производительность</h4>
          <div className="text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Время обработки кадра:</span>
              <span className="font-mono">{processingTime}мс</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};