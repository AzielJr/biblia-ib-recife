import { useState } from 'react';
import Home from './components/Home';
import Biblia from './components/Biblia';
import CantorCristao from './components/CantorCristao';
import { FontSizeProvider } from './contexts/FontSizeContext';
import './style.css';

type Screen = 'home' | 'biblia' | 'cantor';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  return (
    <FontSizeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {currentScreen === 'home' && (
          <Home onSelectBiblia={() => setCurrentScreen('biblia')} onSelectCantor={() => setCurrentScreen('cantor')} />
        )}
        {currentScreen === 'biblia' && (
          <Biblia onBack={() => setCurrentScreen('home')} onSwitchToCantor={() => setCurrentScreen('cantor')} />
        )}
        {currentScreen === 'cantor' && (
          <CantorCristao onBack={() => setCurrentScreen('home')} onSwitchToBiblia={() => setCurrentScreen('biblia')} />
        )}
      </div>
    </FontSizeProvider>
  );
}

export default App;
