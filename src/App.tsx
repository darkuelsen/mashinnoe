import React, { useState, useEffect, useRef } from 'react';
import { Camera, Eye, Wifi, WifiOff } from 'lucide-react';
import { VisionCanvas } from './components/VisionCanvas';
import { VisionControls } from './components/VisionControls';
import { VisionStatus } from './components/VisionStatus';
import { useVisionSystem } from './hooks/useVisionSystem';

function App() {
  const {
    isActive,
    currentDetection,
    milkingPosition,
    config,
    processingTime,
    startDetection,
    stopDetection,
    updateConfig,
    canAttach,
    initiateAttachment
  } = useVisionSystem();

  const [connectionStatus] = useState<'connected' | 'disconnected'>('connected');

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Eye className="w-8 h-8 text-green-500" />
            <div>
              <h1 className="text-2xl font-bold">AgriVision Pro</h1>
              <p className="text-gray-400 text-sm">Система автоматического доения</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {connectionStatus === 'connected' ? (
                <Wifi className="w-5 h-5 text-green-500" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-500" />
              )}
              <span className={`text-sm ${connectionStatus === 'connected' ? 'text-green-500' : 'text-red-500'}`}>
                {connectionStatus === 'connected' ? 'Подключено' : 'Отключено'}
              </span>
            </div>
            <div className="text-sm text-gray-400">
              {new Date().toLocaleTimeString('ru-RU')}
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-screen">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Camera Feed */}
          <div className="bg-gray-800 rounded-lg mb-6 relative overflow-hidden">
            <div className="p-4 border-b border-gray-700">
              <h2 className="text-lg font-semibold flex items-center">
                <Camera className="w-5 h-5 mr-2 text-green-500" />
                Основная камера - Зона доения №1
              </h2>
            </div>
            
            <div className="relative bg-gray-700 aspect-video">
              {/* Simulated camera feed background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>
              </div>

              {/* Vision detection overlay */}
              <VisionCanvas
                detection={currentDetection}
                width={640}
                height={360}
                showUdderPoints={config.enableUdderDetection}
                showTeatPoints={config.enableTeatDetection}
              />

              {/* Status overlays */}
              <div className="absolute top-4 left-4 bg-black bg-opacity-60 rounded px-3 py-2">
                <div className="flex items-center space-x-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
                  <span>{isActive ? 'АКТИВНО' : 'ОСТАНОВЛЕНО'}</span>
                </div>
              </div>

              <div className="absolute top-4 right-4 bg-black bg-opacity-60 rounded px-3 py-2 text-sm">
                1920x1080 @ 30fps
              </div>

              {currentDetection && (
                <div className="absolute bottom-4 left-4 bg-green-600 bg-opacity-90 rounded px-3 py-2 text-sm">
                  <div className="font-semibold">Животное обнаружено</div>
                  <div>ID: {currentDetection.id}</div>
                  <div>Точность: {(currentDetection.confidence * 100).toFixed(1)}%</div>
                  <div>Сосков: {currentDetection.bodyParts.teats.length}</div>
                  {milkingPosition && (
                    <div>Готовность: {milkingPosition.isOptimal ? 'Готово' : 'Не готово'}</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vision Controls */}
            <VisionControls
              isActive={isActive}
              config={config}
              onStart={startDetection}
              onStop={stopDetection}
              onConfigChange={updateConfig}
              canAttach={canAttach}
              onAttach={initiateAttachment}
            />

            {/* Vision Status */}
            <VisionStatus
              isActive={isActive}
              detection={currentDetection}
              milkingPosition={milkingPosition}
              processingTime={processingTime}
            />

            {/* Integration Info */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Интеграция с системой</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-gray-700 rounded">
                  <h4 className="font-medium mb-2">API для интеграции:</h4>
                  <code className="text-xs text-green-400">
                    visionService.onDetection(callback)
                  </code>
                </div>
                <div className="p-3 bg-gray-700 rounded">
                  <h4 className="font-medium mb-2">Управление роботом:</h4>
                  <code className="text-xs text-blue-400">
                    initiateAttachment()
                  </code>
                </div>
                <div className="p-3 bg-gray-700 rounded">
                  <h4 className="font-medium mb-2">Конфигурация:</h4>
                  <code className="text-xs text-yellow-400">
                    updateConfig(newConfig)
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;