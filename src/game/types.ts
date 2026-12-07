export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';

export type Rank =
  | 'A'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'J'
  | 'Q'
  | 'K';

export type JokerColor = 'red' | 'black';

export interface StandardCard {
  readonly id: string;
  readonly kind: 'standard';
  readonly deckIndex: 0 | 1;
  readonly suit: Suit;
  readonly rank: Rank;
}

export interface JokerCard {
  readonly id: string;
  readonly kind: 'joker';
  readonly deckIndex: 0 | 1;
  readonly jokerColor: JokerColor;
}

export type PlayingCardData = StandardCard | JokerCard;

export type SeatPosition = 'bottom' | 'left' | 'top' | 'right';

export type PlayerId = 'human' | 'npc-left' | 'npc-top' | 'npc-right';

export interface PlayerState {
  readonly id: PlayerId;
  readonly name: string;
  readonly seat: SeatPosition;
  readonly isHuman: boolean;
  readonly score: number;
  readonly hand: readonly PlayingCardData[];
}

export interface RoundSpec {
  readonly roundNumber: number;
  readonly totalRounds: number;
  readonly requirement: string;
}

export interface TableGameState {
  readonly round: RoundSpec;
  readonly players: Record<SeatPosition, PlayerState>;
  readonly drawPile: readonly PlayingCardData[];
  readonly discardPile: readonly PlayingCardData[];
}
