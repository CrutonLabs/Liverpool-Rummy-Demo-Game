import { describe, expect, it } from 'vitest';
import { formatRoundBanner, HAND_SIZE, LIVERPOOL_ROUNDS } from './constants';
import { createLiverpoolDeck, dealInitialTableState, shuffleDeck } from './deck';

describe('Liverpool Rummy deck and initial deal', () => {
  it('builds a 108-card Liverpool Rummy deck (2x52 standard + 4 Jokers)', () => {
    const deck = createLiverpoolDeck();
    expect(deck).toHaveLength(108);

    const uniqueIds = new Set(deck.map((card) => card.id));
    expect(uniqueIds.size).toBe(108);

    const jokers = deck.filter((card) => card.kind === 'joker');
    const standards = deck.filter((card) => card.kind === 'standard');
    expect(jokers).toHaveLength(4);
    expect(standards).toHaveLength(104);
  });

  it('shuffles without losing or duplicating cards', () => {
    const deck = createLiverpoolDeck();
    const shuffled = shuffleDeck(deck, () => 0.37);
    expect(shuffled).toHaveLength(108);
    expect(new Set(shuffled.map((card) => card.id)).size).toBe(108);
  });

  it('deals 10 cards to each of 4 players, 1 discard, and 67 draw pile cards', () => {
    const state = dealInitialTableState({ rng: () => 0.42 });

    expect(state.players.bottom.hand).toHaveLength(HAND_SIZE);
    expect(state.players.left.hand).toHaveLength(HAND_SIZE);
    expect(state.players.top.hand).toHaveLength(HAND_SIZE);
    expect(state.players.right.hand).toHaveLength(HAND_SIZE);
    expect(state.discardPile).toHaveLength(1);
    expect(state.drawPile).toHaveLength(67);

    const allCards = [
      ...state.players.bottom.hand,
      ...state.players.left.hand,
      ...state.players.top.hand,
      ...state.players.right.hand,
      ...state.discardPile,
      ...state.drawPile,
    ];
    expect(allCards).toHaveLength(108);
    expect(new Set(allCards.map((c) => c.id)).size).toBe(108);
    expect(state.players.bottom.hand.some((c) => c.kind === 'joker')).toBe(true);
  });

  it('formats the Round 1 status banner accurately', () => {
    expect(formatRoundBanner(LIVERPOOL_ROUNDS[0])).toBe(
      'Round 1 of 7 — Required: 2 Sets of 3',
    );
  });
});
