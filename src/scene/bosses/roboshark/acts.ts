/** How the iron shark stands and looks in each act. `part.ts` moves its joints toward these numbers. */
export type Stance = {
  /** Upper and lower shutter: -1 wide open to 1 shut, and 0 to 1. Brow: -1 sad to 1 angry. */
  lid: number; low: number; brow: number;
  /** 0 the calm blue lens, 1 the angry red one. */
  anger: number;
  /** Radians: head down, body nose down, and how far it rears up, 0 to 1. */
  nod: number; pitch: number; rear: number;
  /** The jaw, 0 to 1. The rules open it too, and the wider one counts. */
  jaw: number;
  /** Beats of the tail in a second, their width, and how far the side fins are lifted. */
  beat: number; swing: number; fins: number;
  /** Metres of trembling, and how bright its eyes are. */
  shake: number; eyes: number;
};
const CALM: Stance = { lid: 0.12, low: 0.1, brow: 0.12, anger: 0, nod: 0, pitch: 0, rear: 0, jaw: 0.04, beat: 1.1, swing: 0.34, fins: 0, shake: 0, eyes: 1 };
const make = (more: Partial<Stance>): Stance => ({ ...CALM, ...more });

const STANCES: Record<string, Stance> = {
  arrive: make({ lid: 0.1, brow: 0.2, beat: 1.3, swing: 0.5, fins: 0.12 }),
  idle: CALM,
  // It lowers its head and stares through a slit: somebody is being aimed at.
  lockOn: make({ lid: 0.34, low: 0.42, brow: 0.38, anger: 1, nod: 0.1, beat: 1.8, swing: 0.16, fins: 0.3, eyes: 1.5 }),
  rocketFire: make({ lid: 0.0, low: 0.2, brow: 0.32, anger: 1, nod: -0.06, jaw: 0.6, beat: 1.4, swing: 0.22, fins: 0.22, eyes: 1.2 }),
  // Eyes wide open and jaw shut: now it looks, and looking hurts.
  scanUp: make({ lid: -0.55, low: -0.25, brow: -0.2, anger: 1, nod: 0.03, beat: 0.7, swing: 0.12, fins: 0.42, shake: 0.015, eyes: 1.9 }),
  beams: make({ lid: -0.75, low: -0.35, brow: 0.36, anger: 1, pitch: -0.08, jaw: 0.35, beat: 2.6, swing: 0.1, fins: 0.5, shake: 0.05, eyes: 2.6 }),
  // Too much power: it rears up, the doors of its chest spring open.
  overload: make({ lid: -0.5, low: -0.2, brow: -0.95, rear: 1, jaw: 0.75, beat: 2.2, swing: 0.2, fins: 0.35, shake: 0.035, eyes: 0.8 }),
  back: make({ lid: 0.75, low: 0.4, brow: -0.3, nod: 0.18, beat: 0.8, swing: 0.2, fins: -0.12, eyes: 0.6 }),
  dizzy: make({ lid: 0.05, low: 0, brow: -0.8, rear: 0.45, jaw: 0.45, beat: 0.5, swing: 0.3, fins: -0.35, eyes: 0.8 }),
  leave: make({ lid: -0.7, low: -0.3, brow: -1, jaw: 0.5, beat: 3.2, swing: 0.45, fins: 0.1, eyes: 1 }),
  dive: make({ lid: 0.6, low: 0.4, brow: -0.6, pitch: 0.5, beat: 0.8, fins: -0.25, eyes: 0.4 }),
};
export const HURT: Partial<Stance> = { lid: 0.95, low: 0.45, brow: -0.8 };
export const stanceOf = (act: string): Stance => STANCES[act] ?? CALM;
