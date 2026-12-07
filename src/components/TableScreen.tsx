import { motion } from 'framer-motion';
import { useState } from 'react';
import type { PlayingCardData, TableGameState } from '../game/types';
import { PlayingCard } from './PlayingCard';
import { ScoreBadge } from './ScoreBadge';

export interface TableScreenProps {
  readonly gameState: TableGameState;
}

function NpcHorizontalHand({
  cards,
  seatId,
}: {
  readonly cards: readonly PlayingCardData[];
  readonly seatId: string;
}) {
  const mid = (cards.length - 1) / 2;

  return (
    <div
      id={`${seatId}-hand`}
      className="npc-hand-horizontal"
      aria-label={`North opponent hand, ${cards.length} cards`}
    >
      {cards.map((card, index) => {
        const offset = index - mid;
        const rotate = -offset * 1.1;
        const arcY = Math.round((mid * mid - offset * offset) * 0.28);

        return (
          <motion.div
            key={card.id}
            className="npc-card-slot"
            style={{ zIndex: index + 1 }}
            initial={{ opacity: 0, y: -28, rotate: 0 }}
            animate={{ opacity: 1, y: arcY, rotate }}
            transition={{
              type: 'spring',
              stiffness: 290,
              damping: 26,
              delay: 0.05 + index * 0.022,
            }}
          >
            <PlayingCard faceDown compact />
          </motion.div>
        );
      })}
    </div>
  );
}

function NpcVerticalHand({
  cards,
  side,
  seatId,
}: {
  readonly cards: readonly PlayingCardData[];
  readonly side: 'left' | 'right';
  readonly seatId: string;
}) {
  const mid = (cards.length - 1) / 2;
  const baseRotation = side === 'left' ? 90 : -90;
  const enterX = side === 'left' ? -28 : 28;
  const label = side === 'left' ? 'West' : 'East';

  return (
    <div
      id={`${seatId}-hand`}
      className="npc-hand-vertical"
      aria-label={`${label} opponent hand, ${cards.length} cards`}
    >
      {cards.map((card, index) => {
        const offset = index - mid;
        const fanDelta = side === 'left' ? offset * 0.9 : -offset * 0.9;

        return (
          <motion.div
            key={card.id}
            className="npc-card-slot-side"
            style={{ zIndex: index + 1 }}
            initial={{ opacity: 0, x: enterX, rotate: baseRotation }}
            animate={{ opacity: 1, x: 0, rotate: baseRotation + fanDelta }}
            transition={{
              type: 'spring',
              stiffness: 290,
              damping: 26,
              delay: 0.08 + index * 0.022,
            }}
          >
            <PlayingCard faceDown compact />
          </motion.div>
        );
      })}
    </div>
  );
}

export function TableScreen({ gameState }: TableScreenProps) {
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hasDealt, setHasDealt] = useState(false);

  const { players, round, drawPile, discardPile } = gameState;
  const humanCards = players.bottom.hand;
  const topDiscard = discardPile[discardPile.length - 1];
  const humanMid = (humanCards.length - 1) / 2;

  const toggleCardSelection = (cardId: string) => {
    setHasDealt(true);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) {
        next.delete(cardId);
      } else {
        next.add(cardId);
      }
      return next;
    });
  };

  return (
    <motion.main
      id="table-screen"
      className="table-screen"
      aria-label="Liverpool Rummy card table"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top Edge — NPC North */}
      <section className="seat-top" aria-label="North player seat">
        <NpcHorizontalHand cards={players.top.hand} seatId="npc-top" />
        <ScoreBadge
          id="score-badge-top"
          name={players.top.name}
          score={players.top.score}
          seat="top"
        />
      </section>

      {/* Left Edge — NPC West */}
      <section className="seat-left" aria-label="West player seat">
        <NpcVerticalHand
          cards={players.left.hand}
          side="left"
          seatId="npc-left"
        />
        <ScoreBadge
          id="score-badge-left"
          name={players.left.name}
          score={players.left.score}
          seat="left"
        />
      </section>

      {/* Center Table — Status Banner directly above Draw & Discard Piles */}
      <section className="table-center" aria-label="Center table piles">
        <motion.div
          id="round-status-banner"
          className="status-banner"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>
            <span className="status-banner-round">
              Round {round.roundNumber} of {round.totalRounds}
            </span>
            <span className="status-banner-sep"> — </span>
            Required: {round.requirement}
          </span>
        </motion.div>

        <div className="center-piles">
          {/* Draw Pile (Face-Down) */}
          <div className="pile-column" id="draw-pile-area">
            <div className="pile-slot">
              <motion.div
                id="draw-pile"
                className="draw-stack"
                aria-label={`Draw pile, ${drawPile.length} cards remaining`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.35,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
              >
                <div className="draw-stack-layer draw-stack-layer-3" aria-hidden="true" />
                <div className="draw-stack-layer draw-stack-layer-2" aria-hidden="true" />
                <div className="draw-stack-layer draw-stack-layer-1" aria-hidden="true" />
                <div className="draw-stack-top">
                  <PlayingCard faceDown />
                </div>
              </motion.div>
            </div>
            <div className="pile-meta">
              <span>Draw</span>
              <span className="pile-count">{drawPile.length}</span>
            </div>
          </div>

          {/* Discard Pile (Face-Up) */}
          <div className="pile-column" id="discard-pile-area">
            <div className="pile-slot">
              {topDiscard ? (
                <motion.div
                  id="discard-pile"
                  className="discard-top-card"
                  initial={{ opacity: 0, scale: 0.9, rotate: -7 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: 0.18,
                  }}
                >
                  <PlayingCard card={topDiscard} />
                </motion.div>
              ) : null}
            </div>
            <div className="pile-meta">
              <span>Discard</span>
              <span className="pile-count">{discardPile.length}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Edge — NPC East */}
      <section className="seat-right" aria-label="East player seat">
        <ScoreBadge
          id="score-badge-right"
          name={players.right.name}
          score={players.right.score}
          seat="right"
        />
        <NpcVerticalHand
          cards={players.right.hand}
          side="right"
          seatId="npc-right"
        />
      </section>

      {/* Bottom Center — Human Player Score Badge & 10-Card Fanned Face-Up Hand */}
      <section className="seat-bottom" aria-label="Your seat">
        <ScoreBadge
          id="score-badge-bottom"
          name={players.bottom.name}
          score={players.bottom.score}
          seat="bottom"
          isHuman
        />

        <div
          id="player-hand"
          className="human-hand"
          aria-label={`Your hand, ${humanCards.length} cards`}
        >
          {humanCards.map((card, index) => {
            const offset = index - humanMid;
            const baseRotate = offset * 1.8;
            const baseY = Math.round(offset * offset * 0.85);
            const isSelected = selectedIds.has(card.id);
            const isHovered = hoveredId === card.id;
            const lift = isSelected ? -13 : isHovered ? -9 : 0;
            const targetRotate = isSelected || isHovered ? baseRotate * 0.45 : baseRotate;

            return (
              <motion.div
                key={card.id}
                id={`player-card-${index}`}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className="human-card-slot"
                style={{
                  zIndex: isHovered ? 30 : isSelected ? 20 + index : index + 1,
                }}
                initial={{ opacity: 0, y: 48, rotate: 0 }}
                animate={{
                  opacity: 1,
                  y: baseY + lift,
                  rotate: targetRotate,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 26,
                  delay: hasDealt ? 0 : 0.06 + index * 0.025,
                }}
                onAnimationComplete={() => {
                  if (!hasDealt && index === humanCards.length - 1) {
                    setHasDealt(true);
                  }
                }}
                onHoverStart={() => {
                  setHasDealt(true);
                  setHoveredId(card.id);
                }}
                onHoverEnd={() =>
                  setHoveredId((curr) => (curr === card.id ? null : curr))
                }
                onClick={() => toggleCardSelection(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCardSelection(card.id);
                  }
                }}
              >
                <PlayingCard card={card} selected={isSelected} />
              </motion.div>
            );
          })}
        </div>
      </section>
    </motion.main>
  );
}
