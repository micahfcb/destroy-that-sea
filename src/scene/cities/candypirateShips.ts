/** The ships of the candy pirates: those of the graveyard, baked anew out of gingerbread. */
import { iced, type Pour } from "./icing.ts";
import type { CityLook } from "./look.ts";
import { pirate } from "./pirate.ts";
import { pirateProps } from "./pirateShips.ts";

export const ICING: Pour = { cell: 0.42, from: 0.6, thick: 0.17, drip: 1.1, color: 0xfff0e4 };
const { galleon } = pirateProps;
/** Planks of gingerbread, and one band of raspberry along the hull. */
export const gingerbread = (_x: number, y: number): readonly [number, number, number] => (y > 2.2 && y < 3.1 ? [2.6, 1.6, 2] : y > 1.2 && y < 2.2 ? [2.2, 0.6, 1.3] : [1.7, 1.25, 1.2]);

/** Kinds that only this mix has. */
export const own: CityLook = {
  ...pirate,
  props: {
    ship: { ...galleon, dress: (part, far) => iced(part, far, ICING, gingerbread), room: 8 },
  },
};

