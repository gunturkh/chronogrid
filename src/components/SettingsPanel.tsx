import React from 'react';
import type { Settings } from '../types';
import './SettingsPanel.css';

interface SettingsPanelProps {
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onSettingsChange,
  isOpen,
  onClose,
}) => {
  const handleChange = <K extends keyof Settings>(
    key: K,
    value: Settings[K]
  ) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="settings-content">
          <div className="setting-group">
            <label>Time Format</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  checked={settings.timeFormat === '24h'}
                  onChange={() => handleChange('timeFormat', '24h')}
                />
                24-hour
              </label>
              <label>
                <input
                  type="radio"
                  checked={settings.timeFormat === '12h'}
                  onChange={() => handleChange('timeFormat', '12h')}
                />
                12-hour
              </label>
            </div>
          </div>

          <div className="setting-group">
            <label>
              <input
                type="checkbox"
                checked={settings.showSeconds}
                onChange={(e) => handleChange('showSeconds', e.target.checked)}
              />
              Show Seconds
            </label>
          </div>

          <div className="setting-group">
            <label>Visual Style</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  checked={settings.visualStyle === '2d'}
                  onChange={() => handleChange('visualStyle', '2d')}
                />
                2D
              </label>
              <label>
                <input
                  type="radio"
                  checked={settings.visualStyle === '3d'}
                  onChange={() => handleChange('visualStyle', '3d')}
                />
                3D
              </label>
            </div>
          </div>

          <div className="setting-group">
            <label>
              Animation Speed (ms): {settings.animationSpeed}
            </label>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={settings.animationSpeed}
              onChange={(e) =>
                handleChange('animationSpeed', parseInt(e.target.value))
              }
            />
          </div>

          <div className="setting-group">
            <label>Background Color</label>
            <input
              type="color"
              value={settings.backgroundColor}
              onChange={(e) => handleChange('backgroundColor', e.target.value)}
            />
          </div>

          <div className="setting-group">
            <label>Clock Face Color</label>
            <input
              type="color"
              value={settings.clockFaceColor}
              onChange={(e) => handleChange('clockFaceColor', e.target.value)}
            />
          </div>

          <div className="setting-group">
            <label>Hour Hand Color</label>
            <input
              type="color"
              value={settings.hourHandColor}
              onChange={(e) => handleChange('hourHandColor', e.target.value)}
            />
          </div>

          <div className="setting-group">
            <label>Minute Hand Color</label>
            <input
              type="color"
              value={settings.minuteHandColor}
              onChange={(e) => handleChange('minuteHandColor', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
