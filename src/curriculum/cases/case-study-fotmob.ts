export default {
  id: "case-study-fotmob",
  title: "Case Study: FotMob Between-Game Retention",
  duration: "15–20 min",
  isCaseStudy: true,
  brand: "FotMob",
  name: "Keeping fans engaged between games",
  skill: "Product design",
  logo: "fotmob.png",
  color: "#067448",
  position: 13,
  category: "Sports",
  scenario: {
    title: "FotMob, Designing for Fans Who Only Show Up on Matchday",
    context: `FotMob is a football scores and stats app used by millions of fans globally. Assume your data shows that a large segment of users, casual fans, only open the app on matchdays to check live scores. Between games, this segment's DAU drops to near zero. FotMob wants to increase engagement between matchdays without alienating their core power users (die-hard fans who already use the app daily). You are the PM for user engagement. Design a feature to bring casual fans back between matches.`,
    prompt: `In your answer, address the following:
1. What do you know about the casual fan, their motivation, context, and what they care about?
2. What are 3 distinct feature ideas to bring them back between matchdays? For each, describe the user value and the risk.
3. Which one would you prioritise and why?
4. What does your MVP look like?
5. How would you measure success?`,
    rubric: [
      {
        dimension: "User Understanding",
        strong:
          "Clearly distinguishes casual fans from power users. Casual fans are driven by match outcomes and their club, they don't want deep stats or tactical analysis. They want to feel connected to their team with minimal effort. Considers their context: busy, limited time, open the app out of habit on matchday.",
        weak: "Treats all FotMob users the same or proposes features better suited to power users (deep stats, tactical breakdowns).",
      },
      {
        dimension: "Feature Breadth & Insight",
        strong:
          "Three meaningfully different feature directions, e.g., (1) a personalised 'Your Club This Week' digest (news, training updates, injury reports), (2) a lightweight weekly prediction game ('Who wins this weekend's top match?'), (3) a social layer, see which of your friends also support the same club. Each solves a different angle of the between-game gap.",
        weak: "Features are too similar or repackage existing features. Pure notification ideas don't count as features.",
      },
      {
        dimension: "Prioritisation Reasoning",
        strong:
          "Selects one feature with clear reasoning tied to: casual fan motivation, low implementation complexity, FotMob's existing data advantage (match/player data), and differentiation from competitors. Acknowledges the guardrail: don't bloat the app for power users.",
        weak: "Picks a feature without justifying it against the others or against the user's actual motivation.",
      },
      {
        dimension: "MVP Scoping",
        strong:
          "Strips the chosen feature to its minimum testable version, e.g., a weekly push notification with 3 personalised club facts, before building a full in-app digest. Tests whether the hook works before investing in a full build.",
        weak: "MVP includes all features or is described as a full build rather than a minimal test.",
      },
      {
        dimension: "Success Metrics",
        strong:
          "Primary metric: between-matchday DAU for the casual fan segment (not overall DAU, which would be dominated by power users). Secondary: D7 retention for casual users. Guardrail: power user engagement metrics must not decline.",
        weak: "Uses overall DAU or MAU as the success metric, misses that the intervention targets a specific segment.",
      },
    ],
    modelAnswer: `
              <h3>1. Understanding the Casual Fan</h3>
              <p>The casual fan's job-to-be-done is simple: <em>"I want to feel connected to my club and know what's happening, without it taking effort."</em></p>
              <p>They open FotMob on matchday because the outcome matters to them. Between games, there's no urgency, so they don't open the app. The key insight: casual fans are motivated by their <strong>club</strong>, not by football broadly. A feature that surfaces Barcelona news won't work for a Manchester City fan. Personalisation by club is non-negotiable.</p>
              <p>Context: they're busy, often check scores during a commute or break. Any between-game feature must be fast, low-effort, and feel relevant, not like homework.</p>

              <h3>2. Three Feature Ideas</h3>
              <p><strong>Feature 1: "Your Club This Week" Digest</strong></p>
              <p>A weekly push notification + in-app card summarising the 3 most important things about your club: next match opponent and kickoff time, key injury updates, last result summary. <em>User value:</em> zero-effort way to stay informed. <em>Risk:</em> if the content feels generic or stale, users will disable notifications permanently.</p>

              <p><strong>Feature 2: Weekly Match Prediction Game</strong></p>
              <p>A simple, lightweight game: each week, pick the winners of 5 upcoming matches. Points for correct predictions, a simple league table with friends. <em>User value:</em> creates a reason to open the app mid-week (to check predictions) and builds anticipation for the weekend's matches. <em>Risk:</em> low-investment users may not bother setting up predictions consistently. Needs to feel effortless, one tap per match, not a full form.</p>

              <p><strong>Feature 3: Club Social Layer</strong></p>
              <p>Show how many of your contacts also follow your club. Let users share match reactions or a weekly club mood (a single emoji). Creates a sense of shared identity. <em>User value:</em> taps into tribal identity, being a fan is social. <em>Risk:</em> social features are notoriously hard to bootstrap; needs critical mass to feel alive. Also, FotMob has no existing social graph to build on.</p>

              <h3>3. Prioritisation</h3>
              <p>I'd prioritise <strong>Feature 1: "Your Club This Week" Digest</strong> because:</p>
              <ul>
                <li>FotMob already has all the data needed, match schedules, injury reports, results. No new data partnerships required.</li>
                <li>It directly matches the casual fan's motivation: stay informed about their club with zero effort.</li>
                <li>It's testable as a pure notification before any in-app build is needed.</li>
                <li>It doesn't add complexity to the app UI, power users never see it if they don't need it.</li>
              </ul>

              <h3>4. MVP</h3>
              <p>Before building an in-app digest, test whether the hook works via notification alone:</p>
              <ul>
                <li>Send a mid-week push to casual fan segment (users with fewer than 2 non-matchday opens per week): "Your [Club] update: [Next opponent] on [day], [key injury player] doubtful."</li>
                <li>Measure click-through rate and whether those users open the app again before matchday.</li>
                <li>If CTR and follow-on opens are strong, invest in an in-app digest card. If weak, the content or timing needs rethinking before building.</li>
              </ul>

              <h3>5. Success Metrics</h3>
              <p><strong>Primary:</strong> Between-matchday DAU for the casual fan segment, baseline near zero. As an illustrative hypothesis: if the feature works, you might expect 15 to 20% of casual fans to open the app at least once between matches within 4 weeks. The right target should be set once you know the baseline more precisely.</p>
              <p><strong>Secondary:</strong> D7 retention for casual users (do they keep coming back week over week?).</p>
              <p><strong>Guardrail:</strong> Power user engagement metrics (daily session depth, match-day opens) must not decline, the feature should be additive, not a distraction.</p>
            `,
  },
};
