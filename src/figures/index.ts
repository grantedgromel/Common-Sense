/**
 * The figure that represents each article on the home page, by article slug.
 * It is the same component the article itself uses.
 */
import UnitLadders from './metric-system/UnitLadders.astro';

export const signature: Record<string, typeof UnitLadders | undefined> = {
  'metric-system': UnitLadders,
};
