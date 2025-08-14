import React from 'react';
import { Play, Pause, Settings, Target, Eye, EyeOff } from 'lucide-react';
import { VisionConfig } from '../types/vision';

interface VisionControlsProps {
  isActive: boolean;
  config: VisionConfig;
  onStart: () => void;
  onStop: () => void;
  onConfigChange: (config: Partial<VisionConfig>) => void;
  canAttach: boolean;
  onAttach: () => void;
}

export const VisionControls: React.FC<VisionControlsProps> = ({
  isActive,
  config,
  onStart,
  onStop,
  onConfigChange,
  canAttach,
  onAttach
}) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <Eye className="w-5 h-5 mr-2" />
        Управление машинным зрением
      </h3>
      
      <div className="space-y-4">
        {/* Основные кнопки управления */}
        <div className="flex space-x-2">
          <button
            onClick={onStart}
            disabled={isActive}
            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-2 rounded flex items-center justify-center transition-colors"
          >
            <Play className="w-4 h-4 mr-2" />
            Запустить обнаружение
          </button>
          
          <button
            onClick={onStop}
            disabled={!isActive}
            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-2 rounded flex items-center justify-center transition-colors"
          >
            <Pause className="w-4 h-4 mr-2" />
            Остановить
          </button>
        </div>

        {/* Кнопка подвешивания */}
        <button
          onClick={onAttach}
          disabled={!canAttach}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-3 rounded flex items-center justify-center transition-colors"
        >
          <Target className="w-4 h-4 mr-2" />
          Подвесить доильный аппарат
        </button>

        {/* Настройки обнаружения */}
        <div className="pt-4 border-t border-gray-700">
          <h4 className="font-medium mb-3 flex items-center">
            <Settings className="w-4 h-4 mr-2" />
            Настройки обнаружения
          </h4>
          
          <div className="space-y-3">
            {/* Порог уверенности */}
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Порог уверенности: {(config.confidenceThreshold * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0.5"
                max="1"
                step="0.05"
                value={config.confidenceThreshold}
                onChange={(e) => onConfigChange({ confidenceThreshold: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>

            {/* Интервал обнаружения */}
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Интервал обнаружения: {config.detectionInterval}мс
              </label>
              <input
                type="range"
                min="100"
                max="2000"
                step="100"
                value={config.detectionInterval}
                onChange={(e) => onConfigChange({ detectionInterval: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            {/* Переключатели функций */}
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={config.enableUdderDetection}
                  onChange={(e) => onConfigChange({ enableUdderDetection: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-sm">Обнаружение вымени</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={config.enableTeatDetection}
                  onChange={(e) => onConfigChange({ enableTeatDetection: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-sm">Обнаружение сосков</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};