import spotify from "./cases/case-study-spotify";
import maps from "./cases/case-study-google-maps";
import airbnb from "./cases/case-study-airbnb";

export const skills = {
  framing: "Problem framing",
  evidence: "Data quality",
  segments: "Segmentation",
  decision: "Decision making",
  experiment: "Experiment design",
};
export type Skill = keyof typeof skills;
export const skillKeys = Object.keys(skills) as Skill[];
export const levels = ["Guided", "Standard", "Advanced"] as const;
export type Level = (typeof levels)[number];
type Check = [question: string, advice: string];
export type Pilot = {
  hint: string;
  challenge: string;
  focus: Skill[];
  rubric: Record<Skill, [Check, Check]>;
};
export const pilots: Record<string, Pilot> = {
  [spotify.id]: {
    hint: "Start with the denominator. Who started the playlist? Who reached 80%? Sketch the weekly trend before suggesting a fix.",
    challenge:
      "You can run one experiment this quarter. Explain which hypothesis you would leave untested and what would change your mind.",
    focus: ["evidence", "segments"],
    rubric: {
      framing: [
        [
          "Did I define the decline and its baseline?",
          "Ask whether 15% means a relative drop or a change in percentage points. Establish the starting rate and eligible listeners.",
        ],
        [
          "Did I consider more than one plausible cause?",
          "Separate changes in listeners, recommendations and competing products. Explain how each could lower completion.",
        ],
      ],
      evidence: [
        [
          "Did I verify event tracking before diagnosing the drop?",
          "Compare client completion events with playback logs by app version. A missing event can look like lost engagement.",
        ],
        [
          "Did I check the timing against releases and seasonality?",
          "Plot the eight weeks against ranking changes and the same period last year. Coincidence alone cannot establish cause.",
        ],
      ],
      segments: [
        [
          "Did I compare distinct listener groups?",
          "Compare new, returning and frequent listeners using the same completion definition.",
        ],
        [
          "Did I distinguish a change in audience mix from a change within groups?",
          "Hold cohort weights constant. A larger casual audience can move the average even if each group behaves as before.",
        ],
      ],
      decision: [
        [
          "Did I say what evidence would disprove my leading hypothesis?",
          "If the ranking update caused the drop, unaffected listeners should behave differently. State what would make you reject that explanation.",
        ],
        [
          "Did I connect the proposed fix to a specific cause?",
          "For rising early skips, test reordering the first tracks before rebuilding the entire recommendation model.",
        ],
      ],
      experiment: [
        [
          "Did I define a comparison and a success threshold?",
          "For example, randomize listeners and require a two percentage point lift in completion over four weekly playlists. Justify the target.",
        ],
        [
          "Did I set a guardrail and explain when to stop?",
          "Shortening a playlist can raise completion while cutting listening time. Set an acceptable limit on lost minutes per listener.",
        ],
      ],
    },
  },
  [maps.id]: {
    hint: "Separate clicks from successful trips. Write down what the test establishes, what remains uncertain and what would justify a launch.",
    challenge:
      "Leadership wants a rollout next week. Defend your decision under uncertainty and name the evidence that would reverse it.",
    focus: ["experiment", "evidence", "decision"],
    rubric: {
      framing: [
        [
          "Did I define what a better trip means?",
          "Choose a navigation outcome such as successful arrival. Explain why more clicks alone cannot establish a better journey.",
        ],
        [
          "Did I separate the primary outcome from supporting signals?",
          "Name one primary metric and describe how route engagement helps explain it.",
        ],
      ],
      evidence: [
        [
          "Did I check randomization, exposure and measurement?",
          "Check assignment balance, route eligibility and missing post-trip surveys before interpreting the result.",
        ],
        [
          "Did I distinguish statistical significance from practical impact?",
          "Only the engagement lift is established. Request confidence intervals for the remaining outcomes before ruling out harm.",
        ],
      ],
      segments: [
        [
          "Did I identify trips that might respond differently?",
          "Compare familiar and unfamiliar routes or urban and rural trips. Explain why the effect could vary.",
        ],
        [
          "Did I explain how I would verify a subgroup result?",
          "Treat an unexpected segment lift as a hypothesis. Confirm it in a new test with that group defined in advance.",
        ],
      ],
      decision: [
        [
          "Did I make a launch, hold or iterate decision?",
          "State a decision based on travel outcomes. Explain why higher engagement does or does not justify the risk.",
        ],
        [
          "Did I specify the next change and its mechanism?",
          "Test whether explaining the time trade-off reduces unnecessary route switches. Keep the route ranking fixed.",
        ],
      ],
      experiment: [
        [
          "Did I predefine a meaningful lift and a test window?",
          "Choose a minimum improvement in successful trips and size the next test to detect it across full travel cycles.",
        ],
        [
          "Did I set a guardrail with a rollback rule?",
          "Route changes rose from 12% to 15%. Define unacceptable deterioration and what evidence would trigger a rollback.",
        ],
      ],
    },
  },
  [airbnb.id]: {
    hint: "Start by separating reports from verified inaccuracies. Then consider the costs of a mistaken decision for both the guest and the host.",
    challenge:
      "You have capacity for one intervention and cannot increase manual review volume. Defend the trade-off and a fair appeal process.",
    focus: ["framing", "decision", "segments"],
    rubric: {
      framing: [
        [
          "Did I distinguish complaint volume from the rate per stay?",
          "Compare complaints per completed stay. A 30% increase in reports could reflect more bookings.",
        ],
        [
          "Did I define what counts as a misleading listing?",
          "Separate material inaccuracies from preferences. A missing bedroom and a disappointing view warrant different responses.",
        ],
      ],
      evidence: [
        [
          "Did I check whether reporting became easier or harder?",
          "Review changes to the complaint flow. Lower reporting friction can raise complaint counts without a quality decline.",
        ],
        [
          "Did I verify claims independently?",
          "Audit a sample against listing snapshots and guest evidence. Include unreported stays to estimate missed problems.",
        ],
      ],
      segments: [
        [
          "Did I segment risk by listing and host characteristics?",
          "Compare substantiated rates by listing age, region and host experience. Use minimum sample sizes.",
        ],
        [
          "Did I account for guests and hosts separately?",
          "Contrast guest disruption with false flags for new hosts. Identify who bears the cost of each intervention.",
        ],
      ],
      decision: [
        [
          "Did I compare three interventions and their costs?",
          "Weigh verification, structured feedback and accuracy signals against host effort, false positives and coverage.",
        ],
        [
          "Did I choose a targeted intervention with a correction path?",
          "Prioritize repeat verified inaccuracies. Give hosts a way to correct mistakes and appeal before broad enforcement.",
        ],
      ],
      experiment: [
        [
          "Did I define success and a comparison group?",
          "Pilot with comparable listings. Set a target reduction in verified inaccuracies per stay and a review date.",
        ],
        [
          "Did I protect bookings, host supply and reporting access?",
          "Set limits on lost bookings and host activation. Check that guests can still report issues before claiming a trust gain.",
        ],
      ],
    },
  },
};
export const entries = (p: Pilot) =>
  skillKeys.flatMap((skill) =>
    p.rubric[skill].map(([question, advice], index) => ({
      id: skill + index,
      skill,
      question,
      advice,
    })),
  );

export function pilotFor(id: string): Pilot {
  const pilot = pilots[id];
  if (!pilot) throw new Error("Missing self-review criteria for " + id);
  return pilot;
}
