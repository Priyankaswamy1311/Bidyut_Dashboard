import { useEffect, useState } from 'react';

interface DotMatrixProps {
  columns?: number;
  rows?: number;
  data?: number[];
  variant?: 'blue' | 'cyan' | 'mixed';
  className?: string;
  animated?: boolean;
}

export default function DotMatrix({
  columns = 14,
  rows = 10,
  data,
  variant = 'blue',
  className = '',
  animated = true,
}: DotMatrixProps) {
  const [visibleDots, setVisibleDots] = useState(0);

  const defaultData = Array.from({ length: columns }, (_, i) => {
    const base = Math.sin((i / columns) * Math.PI * 2) * 0.5 + 0.5;
    return Math.floor(base * rows * 0.7) + Math.floor(Math.random() * 3);
  });

  const chartData = data || defaultData;

  useEffect(() => {
    if (!animated) {
      setVisibleDots(columns * rows);
      return;
    }
    const interval = setInterval(() => {
      setVisibleDots((prev) => {
        if (prev >= columns * rows) {
          clearInterval(interval);
          return columns * rows;
        }
        return prev + columns;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [animated, columns, rows]);

  const getDotColor = (colIndex: number) => {
    if (variant === 'cyan') return 'active-cyan';
    if (variant === 'mixed') {
      return colIndex < columns / 2 ? 'active' : 'active-cyan';
    }
    return 'active';
  };

  return (
    <div
      className={`grid gap-[3px] ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
      }}
    >
      {Array.from({ length: rows }, (_, row) =>
        Array.from({ length: columns }, (_, col) => {
          const dotIndex = row * columns + col;
          const isActive = dotIndex < visibleDots && row >= rows - (chartData[col] || 0);
          return (
            <div
              key={`${row}-${col}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                isActive ? getDotColor(col) : 'bg-gray-200'
              }`}
              style={{
                opacity: animated && dotIndex >= visibleDots ? 0 : 1,
                transform: animated && dotIndex >= visibleDots ? 'scale(0)' : 'scale(1)',
                transitionDelay: `${(col * rows + row) * 5}ms`,
              }}
            />
          );
        })
      )}
    </div>
  );
}
