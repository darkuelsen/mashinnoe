import React, { useRef, useEffect } from 'react';
import { AnimalDetection } from '../types/vision';

interface VisionCanvasProps {
  detection: AnimalDetection | null;
  width: number;
  height: number;
  showUdderPoints?: boolean;
  showTeatPoints?: boolean;
  showBoundingBox?: boolean;
}

export const VisionCanvas: React.FC<VisionCanvasProps> = ({
  detection,
  width,
  height,
  showUdderPoints = true,
  showTeatPoints = true,
  showBoundingBox = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Очистка канваса
    ctx.clearRect(0, 0, width, height);

    if (!detection) return;

    // Отрисовка ограничивающего прямоугольника
    if (showBoundingBox) {
      drawBoundingBox(ctx, detection);
    }

    // Отрисовка точек вымени
    if (showUdderPoints) {
      drawUdderPoints(ctx, detection);
    }

    // Отрисовка точек сосков
    if (showTeatPoints) {
      drawTeatPoints(ctx, detection);
    }

    // Отрисовка информации
    drawDetectionInfo(ctx, detection);

  }, [detection, width, height, showUdderPoints, showTeatPoints, showBoundingBox]);

  const drawBoundingBox = (ctx: CanvasRenderingContext2D, detection: AnimalDetection) => {
    const { boundingBox, confidence } = detection;
    
    // Цвет в зависимости от уверенности
    const color = confidence > 0.9 ? '#16A34A' : confidence > 0.7 ? '#EAB308' : '#EF4444';
    
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(boundingBox.x, boundingBox.y, boundingBox.width, boundingBox.height);
  };

  const drawUdderPoints = (ctx: CanvasRenderingContext2D, detection: AnimalDetection) => {
    const { udderPosition, bodyParts } = detection;
    
    // Основная точка вымени
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(udderPosition.x, udderPosition.y, 8, 0, 2 * Math.PI);
    ctx.fill();

    // Контур вымени
    if (bodyParts.udder.length > 0) {
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bodyParts.udder[0].x, bodyParts.udder[0].y);
      
      bodyParts.udder.forEach((point, index) => {
        if (index > 0) {
          ctx.lineTo(point.x, point.y);
        }
      });
      
      ctx.closePath();
      ctx.stroke();
    }

    // Прицел
    drawCrosshair(ctx, udderPosition, '#EF4444');
  };

  const drawTeatPoints = (ctx: CanvasRenderingContext2D, detection: AnimalDetection) => {
    const { bodyParts } = detection;
    
    bodyParts.teats.forEach((teat, index) => {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(teat.x, teat.y, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      // Номер соска
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((index + 1).toString(), teat.x, teat.y - 10);
    });
  };

  const drawCrosshair = (ctx: CanvasRenderingContext2D, center: { x: number; y: number }, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    const size = 20;
    
    ctx.beginPath();
    ctx.moveTo(center.x - size, center.y);
    ctx.lineTo(center.x + size, center.y);
    ctx.moveTo(center.x, center.y - size);
    ctx.lineTo(center.x, center.y + size);
    ctx.stroke();
  };

  const drawDetectionInfo = (ctx: CanvasRenderingContext2D, detection: AnimalDetection) => {
    const { boundingBox, id, confidence, status } = detection;
    
    // Фон для информации
    const infoHeight = 60;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(boundingBox.x, boundingBox.y - infoHeight, 200, infoHeight);
    
    // Текст информации
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    
    ctx.fillText(`ID: ${id}`, boundingBox.x + 8, boundingBox.y - 40);
    ctx.fillText(`Точность: ${(confidence * 100).toFixed(1)}%`, boundingBox.x + 8, boundingBox.y - 25);
    ctx.fillText(`Статус: ${getStatusText(status)}`, boundingBox.x + 8, boundingBox.y - 10);
  };

  const getStatusText = (status: string): string => {
    const statusMap: { [key: string]: string } = {
      'detected': 'Обнаружено',
      'analyzing': 'Анализ',
      'positioning': 'Позиционирование',
      'ready_for_attachment': 'Готово к подвешиванию',
      'attached': 'Подвешено',
      'milking': 'Доение',
      'complete': 'Завершено',
      'error': 'Ошибка'
    };
    return statusMap[status] || status;
  };

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};