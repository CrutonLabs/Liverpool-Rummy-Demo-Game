import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { StartScreen } from './components/StartScreen';
import { TableScreen } from './components/TableScreen';
import { dealInitialTableState } from './game/deck';
import type { TableGameState } from './game/types';

type ScreenMode = 'start' | 'table';

export function App() {
  const [screen, setScreen] = useState<ScreenMode>('start');
  const [gameState, setGameState] = useState<TableGameState | null>(null);

  const handleStartGame = () => {
    setGameState(dealInitialTableState());
    setScreen('table');
  };

  return (
    <div className="table-canvas">
      <AnimatePresence mode="wait">
        {screen === 'start' ? (
          <StartScreen key="start-screen" onStartGame={handleStartGame} />
        ) : gameState ? (
          <TableScreen key="table-screen" gameState={gameState} />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
