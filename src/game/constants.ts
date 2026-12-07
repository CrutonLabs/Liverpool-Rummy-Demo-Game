import type { Rank, RoundSpec, Suit } from './types';

export const SUITS: readonly Suit[] = ['spades', 'hearts', 'clubs', 'diamonds'];

export const RANKS: readonly Rank[] = [
  'A',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
];

export const HAND_SIZE = 10;

export const LIVERPOOL_ROUNDS: readonly RoundSpec[] = [
  { roundNumber: 1, totalRounds: 7, requirement: '2 Sets of 3' },
  { roundNumber: 2, totalRounds: 7, requirement: '1 Set of 3, 1 Run of 4' },
  { roundNumber: 3, totalRounds: 7, requirement: '2 Runs of 4' },
  { roundNumber: 4, totalRounds: 7, requirement: '3 Sets of 3' },
  { roundNumber: 5, totalRounds: 7, requirement: '2 Sets of 3, 1 Run of 4' },
  { roundNumber: 6, totalRounds: 7, requirement: '1 Set of 3, 2 Runs of 4' },
  { roundNumber: 7, totalRounds: 7, requirement: '3 Runs of 4' },
];

export function formatRoundBanner(round: RoundSpec): string {
  return `Round ${round.roundNumber} of ${round.totalRounds} — Required: ${round.requirement}`;
}
