import { useState, useEffect } from 'react';
import TimeDisplay from './components/TimeDisplay';
import SettingsPanel from './components/SettingsPanel';
import type { Settings } from './types';
import { DEFAULT_SETTINGS } from './types';
import './App.css';

const STORAGE_KEY = 'analog-clock-settings';

function App() {
  const [settings, setSettings] = useState<Settings>(() => {
    // Load settings from localStorage
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      } catch {
        return DEFAULT_SETTINGS;
      }
    }
    return DEFAULT_SETTINGS;
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    // Update background color
    document.body.style.backgroundColor = settings.backgroundColor;
  }, [settings]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Analog Clock Display</h1>
        <button
          className="settings-button"
          onClick={() => setIsSettingsOpen(true)}
        >
          ⚙️ Settings
        </button>
      </header>

      <main className="app-main">
        <TimeDisplay settings={settings} />
      </main>

      <footer className="app-footer">
        Created with ❤️ by <a href="https://github.com/gunturkh" target="_blank" rel="noopener noreferrer">GunturKH</a>
      </footer>

      <SettingsPanel
        settings={settings}
        onSettingsChange={setSettings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
