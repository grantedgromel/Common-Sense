/**
 * The 7 points of the review, in order. The home page and the scorecard show `name`;
 * the standard page adds `check`. Keys are used in article frontmatter.
 */
export const TEST = [
  {
    key: 'defect',
    name: 'The defect is measured.',
    check:
      'There is a number for what the status quo costs or breaks, and it comes from a source that is not selling the fix: primary law, official statistics, GAO, CBO, CRS, NIST, inspectors general, the National Academies, investigation reports or peer-reviewed research.',
  },
  {
    key: 'fix',
    name: 'The fix is specified.',
    check:
      'The article proposes a concrete change to a named statute, rule or program, short enough to quote. An aspiration is not a fix.',
  },
  {
    key: 'prior-art',
    name: 'It already runs in production.',
    check:
      'Another country, a state or a sector of the American economy made the change, and the result is known. A pilot that has not reported yet is not a result.',
  },
  {
    key: 'cost',
    name: 'The migration is priced.',
    check:
      'The article gives the one-time cost, who pays it and how long it takes. Where nobody has produced a sound estimate, it says so instead of supplying one.',
  },
  {
    key: 'payback',
    name: 'It pays back.',
    check:
      'On the evidence, the recurring saving or the harm avoided outweighs the one-time cost. If that cannot be shown yet, the verdict says so and the patch starts with the measurement.',
  },
  {
    key: 'risk',
    name: 'The failure modes are named.',
    check:
      'The strongest objection and the transition risks are written so that the people who hold them would sign them, with what the plan does about each.',
  },
  {
    key: 'means',
    name: 'It changes how, not what.',
    check:
      'The change alters how the system runs, not what the system is for. If 2 reasonable people could agree on every fact and still disagree about the goal, the subject belongs somewhere else.',
  },
] as const;

export const TEST_KEYS = TEST.map((p) => p.key) as unknown as readonly [string, ...string[]];

export const VERDICTS = ['met', 'partly', 'not met'] as const;
export type Verdict = (typeof VERDICTS)[number];
