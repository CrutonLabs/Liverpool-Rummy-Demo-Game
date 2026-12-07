import { motion } from 'framer-motion';

export interface StartScreenProps {
  readonly onStartGame: () => void;
}

export function StartScreen({ onStartGame }: StartScreenProps) {
  return (
    <motion.main
      id="start-screen"
      className="start-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="start-hero">
        <motion.h1
          id="game-title"
          className="start-title"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          Liverpool Rummy
        </motion.h1>

        <motion.button
          id="start-game-button"
          type="button"
          className="start-button"
          onClick={onStartGame}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ y: 3, scale: 0.985 }}
        >
          Start Game
        </motion.button>
      </div>
    </motion.main>
  );
}
