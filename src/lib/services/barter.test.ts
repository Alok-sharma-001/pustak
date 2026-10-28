import { describe, it, expect } from 'vitest';
import { canTransitionBarter } from './barter';
import { BarterStatus } from '@prisma/client';

describe('Barter Engine & State Transitions', () => {
  it('allows valid transitions from PENDING', () => {
    expect(canTransitionBarter(BarterStatus.PENDING, BarterStatus.ACCEPTED)).toBe(true);
    expect(canTransitionBarter(BarterStatus.PENDING, BarterStatus.DECLINED)).toBe(true);
    expect(canTransitionBarter(BarterStatus.PENDING, BarterStatus.CANCELLED)).toBe(true);
  });

  it('rejects invalid direct completion from PENDING', () => {
    expect(canTransitionBarter(BarterStatus.PENDING, BarterStatus.COMPLETED)).toBe(false);
  });

  it('allows progression from ACCEPTED to ARRANGING_HANDOVER and IN_PROGRESS', () => {
    expect(canTransitionBarter(BarterStatus.ACCEPTED, BarterStatus.ARRANGING_HANDOVER)).toBe(true);
    expect(canTransitionBarter(BarterStatus.ARRANGING_HANDOVER, BarterStatus.IN_PROGRESS)).toBe(true);
    expect(canTransitionBarter(BarterStatus.IN_PROGRESS, BarterStatus.COMPLETED)).toBe(true);
  });

  it('prohibits state changes from terminal DECLINED or CANCELLED states', () => {
    expect(canTransitionBarter(BarterStatus.DECLINED, BarterStatus.ACCEPTED)).toBe(false);
    expect(canTransitionBarter(BarterStatus.CANCELLED, BarterStatus.IN_PROGRESS)).toBe(false);
  });
});
