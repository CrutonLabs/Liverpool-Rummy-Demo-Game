import { HAND_SIZE, LIVERPOOL_ROUNDS, RANKS, SUITS } from './constants';
import type { PlayingCardData, Rank, Suit, TableGameState } from './types';

const RANK_SORT_ORDER: Record<Rank, number> = {
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 7,
  '8': 8,
  '9': 9,
  '10': 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

const SUIT_SORT_ORDER: Record<Suit, number> = {
  spades: 0,
  hearts: 1,
  clubs: 2,
  diamonds: 3,
};

/**
 * Creates an authentic 108-card Liverpool Rummy deck:
 * two standard 52-card decks plus 4 Jokers (2 red, 2 black).
 */
export function createLiverpoolDeck(): PlayingCardData[] {
  const deck: PlayingCardData[] = [];

  for (const deckIndex of [0, 1] as const) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        deck.push({
          id: `d${deckIndex}-${suit}-${rank}`,
          kind: 'standard',
          deckIndex,
          suit,
          rank,
        });
      }
    }

    deck.push({
      id: `d${deckIndex}-joker-red`,
      kind: 'joker',
      deckIndex,
      jokerColor: 'red',
    });

    deck.push({
      id: `d${deckIndex}-joker-black`,
      kind: 'joker',
      deckIndex,
      jokerColor: 'black',
    });
  }

  return deck;
}

/**
 * Returns a shuffled copy of the deck using Fisher-Yates.
 */
export function shuffleDeck(
  cards: readonly PlayingCardData[],
  rng: () => number = Math.random,
): PlayingCardData[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Sorts a hand cleanly by rank (ascending) then suit, placing Jokers on the right.
 */
export function sortHand(cards: readonly PlayingCardData[]): PlayingCardData[] {
  return [...cards].sort((a, b) => {
    if (a.kind === 'joker' && b.kind === 'joker') {
      return a.jokerColor.localeCompare(b.jokerColor) || a.deckIndex - b.deckIndex;
    }
    if (a.kind === 'joker') return 1;
    if (b.kind === 'joker') return -1;

    const rankDiff = RANK_SORT_ORDER[a.rank] - RANK_SORT_ORDER[b.rank];
    if (rankDiff !== 0) return rankDiff;

    const suitDiff = SUIT_SORT_ORDER[a.suit] - SUIT_SORT_ORDER[b.suit];
    if (suitDiff !== 0) return suitDiff;

    return a.deckIndex - b.deckIndex;
  });
}

export interface DealOptions {
  readonly rng?: () => number;
  readonly ensureHumanJoker?: boolean;
}

/**
 * Deals a fresh 4-player Round 1 Liverpool Rummy table state from a shuffled 108-card deck:
 * - 10 cards each to Human (bottom) and 3 NPCs (left, top, right)
 * - 1 face-up card on the discard pile
 * - 67 face-down cards remaining in the draw pile
 */
export function dealInitialTableState(options: DealOptions = {}): TableGameState {
  const { rng = Math.random, ensureHumanJoker = true } = options;
  const deck = shuffleDeck(createLiverpoolDeck(), rng);

  const humanHand = deck.splice(0, HAND_SIZE);

  // Ensure the human player's opening hand includes a Joker so all card visuals
  // (rank, suit, and Jokers) are cleanly represented while preserving 108-card deck integrity.
  if (ensureHumanJoker && !humanHand.some((card) => card.kind === 'joker')) {
    const jokerIdx = deck.findIndex((card) => card.kind === 'joker');
    if (jokerIdx !== -1) {
      const [joker] = deck.splice(jokerIdx, 1);
      const displaced = humanHand.pop()!;
      humanHand.push(joker);
      deck.push(displaced);
    }
  }

  const leftHand = deck.splice(0, HAND_SIZE);
  const topHand = deck.splice(0, HAND_SIZE);
  const rightHand = deck.splice(0, HAND_SIZE);

  // Pick the first standard card for the face-up opening discard so rank & suit read immediately.
  const firstStandardIdx = deck.findIndex((card) => card.kind === 'standard');
  const [openingDiscard] = deck.splice(firstStandardIdx !== -1 ? firstStandardIdx : 0, 1);

  return {
    round: LIVERPOOL_ROUNDS[0],
    players: {
      bottom: {
        id: 'human',
        name: 'You',
        seat: 'bottom',
        isHuman: true,
        score: 0,
        hand: sortHand(humanHand),
      },
      left: {
        id: 'npc-left',
        name: 'West',
        seat: 'left',
        isHuman: false,
        score: 0,
        hand: leftHand,
      },
      top: {
        id: 'npc-top',
        name: 'North',
        seat: 'top',
        isHuman: false,
        score: 0,
        hand: topHand,
      },
      right: {
        id: 'npc-right',
        name: 'East',
        seat: 'right',
        isHuman: false,
        score: 0,
        hand: rightHand,
      },
    },
    discardPile: [openingDiscard],
    drawPile: deck,
  };
}
