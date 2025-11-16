import React, { useEffect, useState } from 'react';
import Clock from './Clock';
import { generateCompactTimeGrid } from '../utils/digitPatterns';
import type { Settings } from '../types';
import './TimeDisplay.css';

interface TimeDisplayProps {
  settings: Settings;
}

const TimeDisplay: React.FC<TimeDisplayProps> = ({ settings }) => {
  const [time, setTime] = useState(new Date());
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  let hours = time.getHours();
  const minutes = time.getMinutes();

  // Convert to 12-hour format if needed
  if (settings.timeFormat === '12h') {
    hours = hours % 12 || 12;
  }

  // Generate the 9x15 grid (9 rows, 15 columns)
  const grid = generateCompactTimeGrid(hours, minutes);

  const isMobile = windowWidth <= 768;
  const isPortrait = window.innerHeight > window.innerWidth;
  // On mobile portrait (which gets rotated), use height instead of width for calculation
  // Much smaller clocks to fit everything with header and footer
  const clockSize = isMobile
    ? (isPortrait ? Math.min(window.innerHeight / 22, 22) : Math.min(windowWidth / 18, 35))
    : 40;

  return (
    <div
      className="time-display-wrapper"
      style={{
        '--mobile-bg-color': settings.backgroundColor
      } as React.CSSProperties}
    >
      <div className="time-display-grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="grid-row">
            {row.map((clockPosition, colIndex) => (
              <Clock
                key={`${rowIndex}-${colIndex}`}
                hourAngle={clockPosition.hourAngle}
                minuteAngle={clockPosition.minuteAngle}
                size={clockSize}
                clockFaceColor={settings.clockFaceColor}
                hourHandColor={settings.hourHandColor}
                minuteHandColor={settings.minuteHandColor}
                animationSpeed={settings.animationSpeed}
                visualStyle={settings.visualStyle}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeDisplay;
