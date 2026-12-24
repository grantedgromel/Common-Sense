/**
 * The 7 admission points, in order. The home page shows `name`, the scorecard
 * shows `name`, and the standard page adds `check` and `fails`.
 */
export const TEST = [
  {
    key: 'both-parties',
    name: 'Both parties have backed it.',
    check:
      'We look for signatures, sponsors, recorded votes and platform language from Republicans and from Democrats, and we name them with their years. A quote in an interview does not count.',
  },
  {
    key: 'no-party-cause',
    name: 'Neither party has made opposing it a cause.',
    check:
      'We read both current platforms and the most recent floor votes. The opposition has to be inertia, transition cost or a narrow interest. If it is a plank, the subject is out.',
  },
  {
    key: 'referees',
    name: 'The evidence comes from referees, not advocates.',
    check:
      'Primary law, GAO, CBO, CRS, NIST, the National Academies, inspectors general, peer-reviewed research and official statistics. An advocacy group may be cited for what it says, never as proof that it is right.',
  },
  {
    key: 'costs',
    name: 'The costs are on the page.',
    check:
      'Transition costs, and who pays them, are counted with the same care as the benefits. Where nobody has produced a sound estimate, the article says that instead of supplying one.',
  },
  {
    key: 'objection',
    name: 'The strongest objection is stated at full strength.',
    check:
      'We write the case against so that the people who hold it would sign it. Then we answer it or concede it, in the same section.',
  },
  {
    key: 'done',
    name: 'It has been done.',
    check:
      'Another country, a state or a sector of the American economy already did it, and the result is known. A pilot that has not reported yet is not a result.',
  },
  {
    key: 'means',
    name: 'It asks no one to change their values.',
    check:
      'The dispute has to be about means. If 2 reasonable people could agree on every fact and still disagree about the goal, the subject belongs somewhere else.',
  },
] as const;

export const TEST_KEYS = TEST.map((p) => p.key) as unknown as readonly [string, ...string[]];

export const VERDICTS = ['met', 'partly', 'not met'] as const;
export type Verdict = (typeof VERDICTS)[number];
