import { motion } from 'framer-motion';
import type { SeatPosition } from '../game/types';

export interface ScoreBadgeProps {
  readonly id: string;
  readonly name: string;
  readonly score: number;
  readonly seat: SeatPosition;
  readonly isHuman?: boolean;
}

export function ScoreBadge({
  id,
  name,
  score,
  seat,
  isHuman = false,
}: ScoreBadgeProps) {
  return (
    <motion.div
      id={id}
      className={`score-badge score-badge--${seat} ${isHuman ? 'score-badge--human' : ''}`.trim()}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
      aria-label={`${name} score: ${score} points`}
    >
      <span className="score-badge-name">{name}</span>
      <span className="score-badge-value-well">
        <span className="score-badge-score">{score}</span>
        <span className="score-badge-unit">pts</span>
      </span>
    </motion.div>
  );
}
