import { useId } from 'react';
import type { PlayingCardData, Rank, Suit } from '../game/types';

interface SuitIconProps {
  readonly suit: Suit;
  readonly className?: string;
}

function SuitIcon({ suit, className }: SuitIconProps) {
  switch (suit) {
    case 'spades':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C9.5 6.1 4 10.2 4 14.3c0 2.5 1.9 4.3 4.2 4.3 1.4 0 2.5-.6 3.1-1.5-.1 1.6-.6 3-1.8 4.4h5c-1.2-1.4-1.7-2.8-1.8-4.4.6.9 1.7 1.5 3.1 1.5 2.3 0 4.2-1.8 4.2-4.3C20 10.2 14.5 6.1 12 2Z" />
        </svg>
      );
    case 'hearts':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 21.2C10.5 19.8 3.5 14.3 3.5 8.8 3.5 5.8 5.8 3.5 8.6 3.5c1.7 0 3 .8 3.4 2 .4-1.2 1.7-2 3.4-2 2.8 0 5.1 2.3 5.1 5.3 0 5.5-7 11-8.5 12.4Z" />
        </svg>
      );
    case 'diamonds':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.2 20.4 12 12 21.8 3.6 12 12 2.2Z" />
        </svg>
      );
    case 'clubs':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3.2a3.7 3.7 0 0 0-3.7 3.7c0 1.2.6 2.3 1.5 3-.4-.1-.9-.2-1.4-.2a3.7 3.7 0 1 0 2.9 6c-.2 1.8-.8 3.5-2.1 5.1h5.6c-1.3-1.6-1.9-3.3-2.1-5.1a3.7 3.7 0 1 0 2.9-6c-.5 0-1 .1-1.4.2.9-.7 1.5-1.8 1.5-3A3.7 3.7 0 0 0 12 3.2Z" />
        </svg>
      );
  }
}

function suitPathD(suit: Suit): string {
  switch (suit) {
    case 'spades':
      return 'M12 2C9.5 6.1 4 10.2 4 14.3c0 2.5 1.9 4.3 4.2 4.3 1.4 0 2.5-.6 3.1-1.5-.1 1.6-.6 3-1.8 4.4h5c-1.2-1.4-1.7-2.8-1.8-4.4.6.9 1.7 1.5 3.1 1.5 2.3 0 4.2-1.8 4.2-4.3C20 10.2 14.5 6.1 12 2Z';
    case 'hearts':
      return 'M12 21.2C10.5 19.8 3.5 14.3 3.5 8.8 3.5 5.8 5.8 3.5 8.6 3.5c1.7 0 3 .8 3.4 2 .4-1.2 1.7-2 3.4-2 2.8 0 5.1 2.3 5.1 5.3 0 5.5-7 11-8.5 12.4Z';
    case 'diamonds':
      return 'M12 2.2 20.4 12 12 21.8 3.6 12 12 2.2Z';
    case 'clubs':
      return 'M12 3.2a3.7 3.7 0 0 0-3.7 3.7c0 1.2.6 2.3 1.5 3-.4-.1-.9-.2-1.4-.2a3.7 3.7 0 1 0 2.9 6c-.2 1.8-.8 3.5-2.1 5.1h5.6c-1.3-1.6-1.9-3.3-2.1-5.1a3.7 3.7 0 1 0 2.9-6c-.5 0-1 .1-1.4.2.9-.7 1.5-1.8 1.5-3A3.7 3.7 0 0 0 12 3.2Z';
  }
}

interface PipCoord {
  readonly x: number;
  readonly y: number;
  readonly inverted?: boolean;
}

const PIP_LAYOUTS: Partial<Record<Rank, readonly PipCoord[]>> = {
  '2': [
    { x: 50, y: 20 },
    { x: 50, y: 80, inverted: true },
  ],
  '3': [
    { x: 50, y: 18 },
    { x: 50, y: 50 },
    { x: 50, y: 82, inverted: true },
  ],
  '4': [
    { x: 28, y: 20 },
    { x: 72, y: 20 },
    { x: 28, y: 80, inverted: true },
    { x: 72, y: 80, inverted: true },
  ],
  '5': [
    { x: 28, y: 20 },
    { x: 72, y: 20 },
    { x: 50, y: 50 },
    { x: 28, y: 80, inverted: true },
    { x: 72, y: 80, inverted: true },
  ],
  '6': [
    { x: 28, y: 18 },
    { x: 72, y: 18 },
    { x: 28, y: 50 },
    { x: 72, y: 50 },
    { x: 28, y: 82, inverted: true },
    { x: 72, y: 82, inverted: true },
  ],
  '7': [
    { x: 28, y: 18 },
    { x: 72, y: 18 },
    { x: 50, y: 34 },
    { x: 28, y: 50 },
    { x: 72, y: 50 },
    { x: 28, y: 82, inverted: true },
    { x: 72, y: 82, inverted: true },
  ],
  '8': [
    { x: 28, y: 18 },
    { x: 72, y: 18 },
    { x: 50, y: 34 },
    { x: 28, y: 50 },
    { x: 72, y: 50 },
    { x: 50, y: 66, inverted: true },
    { x: 28, y: 82, inverted: true },
    { x: 72, y: 82, inverted: true },
  ],
  '9': [
    { x: 28, y: 16 },
    { x: 72, y: 16 },
    { x: 28, y: 38 },
    { x: 72, y: 38 },
    { x: 50, y: 50 },
    { x: 28, y: 62, inverted: true },
    { x: 72, y: 62, inverted: true },
    { x: 28, y: 84, inverted: true },
    { x: 72, y: 84, inverted: true },
  ],
  '10': [
    { x: 28, y: 16 },
    { x: 72, y: 16 },
    { x: 50, y: 28 },
    { x: 28, y: 39 },
    { x: 72, y: 39 },
    { x: 28, y: 61, inverted: true },
    { x: 72, y: 61, inverted: true },
    { x: 50, y: 72, inverted: true },
    { x: 28, y: 84, inverted: true },
    { x: 72, y: 84, inverted: true },
  ],
};

function PipField({ suit, rank }: { readonly suit: Suit; readonly rank: Rank }) {
  const coords = PIP_LAYOUTS[rank];
  if (!coords) return null;

  const d = suitPathD(suit);
  const scale = coords.length >= 9 ? 0.84 : 0.96;

  return (
    <svg viewBox="0 0 100 100" className="card-pip-svg" aria-hidden="true">
      {coords.map((pip, idx) => (
        <g
          key={idx}
          transform={`translate(${pip.x}, ${pip.y}) rotate(${pip.inverted ? 180 : 0}) scale(${scale}) translate(-12, -12)`}
        >
          <path d={d} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function CardBackArt() {
  const patternId = useId();

  return (
    <div className="card-back-panel">
      <svg
        viewBox="0 0 80 112"
        preserveAspectRatio="none"
        className="card-back-pattern"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M5 0L10 5L5 10L0 5Z"
              fill="none"
              stroke="rgba(223, 192, 120, 0.24)"
              strokeWidth="0.8"
            />
            <circle cx="5" cy="5" r="0.9" fill="rgba(223, 192, 120, 0.26)" />
          </pattern>
        </defs>

        <rect width="80" height="112" fill={`url(#${patternId})`} />

        {/* Crisp inner gold framing line */}
        <rect
          x="5.5"
          y="5.5"
          width="69"
          height="101"
          rx="3"
          fill="none"
          stroke="rgba(223, 192, 120, 0.5)"
          strokeWidth="0.9"
        />

        {/* Minimalist geometric diamond centerpiece */}
        <path
          d="M40 34L54 56L40 78L26 56Z"
          fill="rgba(82, 14, 24, 0.72)"
          stroke="rgba(223, 192, 120, 0.72)"
          strokeWidth="1.2"
        />
        <path
          d="M40 42L48.5 56L40 70L31.5 56Z"
          fill="none"
          stroke="rgba(223, 192, 120, 0.45)"
          strokeWidth="0.9"
        />
        <path d="M40 50L44 56L40 62L36 56Z" fill="rgba(223, 192, 120, 0.82)" />
      </svg>
    </div>
  );
}

function JokerFace({ color }: { readonly color: 'red' | 'black' }) {
  const letters = ['J', 'O', 'K', 'E', 'R'];
  const accentStroke = color === 'red' ? '#c42736' : '#181d24';

  return (
    <>
      <div className="joker-inner-border" aria-hidden="true" />

      <div className="joker-corner joker-corner--tl" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="currentColor" className="joker-corner-star">
          <path d="M8 1l1.9 5.1L15 8l-5.1 1.9L8 15l-1.9-5.1L1 8l5.1-1.9L8 1Z" />
        </svg>
        {letters.map((ch, idx) => (
          <span key={idx} className="joker-corner-letter">
            {ch}
          </span>
        ))}
      </div>

      <div className="joker-corner joker-corner--br" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="currentColor" className="joker-corner-star">
          <path d="M8 1l1.9 5.1L15 8l-5.1 1.9L8 15l-1.9-5.1L1 8l5.1-1.9L8 1Z" />
        </svg>
        {letters.map((ch, idx) => (
          <span key={idx} className="joker-corner-letter">
            {ch}
          </span>
        ))}
      </div>

      <div className="joker-emblem" aria-hidden="true">
        <svg viewBox="0 0 64 64" className="joker-emblem-svg">
          {/* Pure geometric compass-diamond Wild emblem (strictly no characters or faces) */}
          <path
            d="M32 4L56 32L32 60L8 32Z"
            fill="none"
            stroke="#c9952a"
            strokeWidth="2.2"
          />
          <path
            d="M32 11L49 32L32 53L15 32Z"
            fill={accentStroke}
            fillOpacity="0.1"
            stroke={accentStroke}
            strokeWidth="1.5"
          />
          <path
            d="M32 13L36.8 27.2L51 32L36.8 36.8L32 51L27.2 36.8L13 32L27.2 27.2L32 13Z"
            fill={accentStroke}
          />
          <circle cx="32" cy="32" r="5" fill="#e5be67" />
        </svg>
        <span className="joker-wild-tag">Wild</span>
      </div>
    </>
  );
}

export interface PlayingCardProps {
  readonly card?: PlayingCardData;
  readonly faceDown?: boolean;
  readonly compact?: boolean;
  readonly selected?: boolean;
  readonly className?: string;
}

export function PlayingCard({
  card,
  faceDown = false,
  compact = false,
  selected = false,
  className = '',
}: PlayingCardProps) {
  if (faceDown || !card) {
    return (
      <div
        className={`playing-card playing-card--face-down ${compact ? 'playing-card--compact' : ''} ${className}`.trim()}
        aria-label="Face-down playing card"
      >
        <CardBackArt />
      </div>
    );
  }

  if (card.kind === 'joker') {
    const colorClass =
      card.jokerColor === 'red' ? 'playing-card--red' : 'playing-card--black';
    return (
      <div
        className={`playing-card playing-card--face-up playing-card--joker ${colorClass} ${selected ? 'playing-card--selected' : ''} ${className}`.trim()}
        aria-label={`${card.jokerColor === 'red' ? 'Red' : 'Black'} Joker`}
      >
        <JokerFace color={card.jokerColor} />
      </div>
    );
  }

  const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
  const colorClass = isRed ? 'playing-card--red' : 'playing-card--black';
  const isCourt = card.rank === 'J' || card.rank === 'Q' || card.rank === 'K';
  const isAce = card.rank === 'A';

  return (
    <div
      className={`playing-card playing-card--face-up ${colorClass} ${selected ? 'playing-card--selected' : ''} ${className}`.trim()}
      aria-label={`${card.rank} of ${card.suit}`}
    >
      <div className="card-corner card-corner--tl" aria-hidden="true">
        <span className="card-rank">{card.rank}</span>
        <SuitIcon suit={card.suit} className="card-corner-suit" />
      </div>

      <div className="card-center-frame" aria-hidden="true">
        {isAce ? (
          <div className="card-center-ace">
            <SuitIcon suit={card.suit} />
          </div>
        ) : isCourt ? (
          <div className="card-center-court">
            <span className="card-center-court-rank">{card.rank}</span>
            <SuitIcon suit={card.suit} className="card-center-court-suit" />
          </div>
        ) : (
          <PipField suit={card.suit} rank={card.rank} />
        )}
      </div>

      <div className="card-corner card-corner--br" aria-hidden="true">
        <span className="card-rank">{card.rank}</span>
        <SuitIcon suit={card.suit} className="card-corner-suit" />
      </div>
    </div>
  );
}
