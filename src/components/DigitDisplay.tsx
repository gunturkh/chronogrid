import React from 'react';
import Clock from './Clock';
import { getDigitPattern } from '../utils/digitPatterns';
import './DigitDisplay.css';

interface DigitDisplayProps {
  digit: number;
  clockSize?: number;
  clockFaceColor?: string;
  hourHandColor?: string;
  minuteHandColor?: string;
  animationSpeed?: number;
  visualStyle?: '2d' | '3d';
}

const DigitDisplay: React.FC<DigitDisplayProps> = ({
  digit,
  clockSize = 60,
  clockFaceColor,
  hourHandColor,
  minuteHandColor,
  animationSpeed,
  visualStyle,
}) => {
  const pattern = getDigitPattern(digit);

  return (
    <div className="digit-display">
      {pattern.map((row, rowIndex) => (
        <div key={rowIndex} className="digit-row">
          {row.map((clockPosition, colIndex) => (
            <Clock
              key={`${rowIndex}-${colIndex}`}
              hourAngle={clockPosition.hourAngle}
              minuteAngle={clockPosition.minuteAngle}
              size={clockSize}
              clockFaceColor={clockFaceColor}
              hourHandColor={hourHandColor}
              minuteHandColor={minuteHandColor}
              animationSpeed={animationSpeed}
              visualStyle={visualStyle}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default DigitDisplay;
