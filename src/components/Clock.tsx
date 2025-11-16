import React from 'react';
import './Clock.css';

interface ClockProps {
  hourAngle: number;
  minuteAngle: number;
  size?: number;
  clockFaceColor?: string;
  hourHandColor?: string;
  minuteHandColor?: string;
  animationSpeed?: number;
  visualStyle?: '2d' | '3d';
}

const Clock: React.FC<ClockProps> = ({
  hourAngle,
  minuteAngle,
  size = 60,
  clockFaceColor = '#e0e0e0',
  hourHandColor = '#333333',
  minuteHandColor = '#666666',
  animationSpeed = 400,
  visualStyle = '2d',
}) => {
  // Minute hand is longer, hour hand is shorter - both same color
  const hourHandLength = size * 0.3;  // Shorter
  const minuteHandLength = size * 0.4; // Longer
  const hourHandWidth = size * 0.04;  // Thinner
  const minuteHandWidth = size * 0.04; // Thinner

  return (
    <div
      className={`clock ${visualStyle === '3d' ? 'clock-3d' : ''}`}
      style={{
        width: size,
        height: size,
        backgroundColor: clockFaceColor,
      }}
    >
      <div
        className="hand hour-hand"
        style={{
          width: hourHandWidth,
          height: hourHandLength,
          backgroundColor: hourHandColor,
          transform: `translate(-50%, -100%) rotate(${hourAngle}deg)`,
          transition: `transform ${animationSpeed}ms cubic-bezier(0.4, 0.0, 0.2, 1)`,
          transformOrigin: `50% 100%`,
        }}
      />
      <div
        className="hand minute-hand"
        style={{
          width: minuteHandWidth,
          height: minuteHandLength,
          backgroundColor: hourHandColor,
          transform: `translate(-50%, -100%) rotate(${minuteAngle}deg)`,
          transition: `transform ${animationSpeed}ms cubic-bezier(0.4, 0.0, 0.2, 1)`,
          transformOrigin: `50% 100%`,
        }}
      />
      <div
        className="center-dot"
        style={{
          width: size * 0.06,
          height: size * 0.06,
          backgroundColor: hourHandColor,
        }}
      />
    </div>
  );
};

export default Clock;
