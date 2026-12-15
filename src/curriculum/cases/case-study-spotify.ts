export const feature = {
  heading: "Spotify engagement drop",
  summary:
    "Discover Weekly’s listen-through rate has dropped 15% in eight weeks. How would you find out why?",
};
export default {
  id: "case-study-spotify",
  title: "Case Study: Spotify Engagement Drop",
  duration: "15–20 min",
  isCaseStudy: true,
  brand: "Spotify",
  name: "Discover Weekly engagement drop",
  skill: "Root cause",
  logo: "spotify",
  color: "#1dd760",
  position: 0,
  category: "Media & Entertainment",
  scenario: {
    title: "Spotify Discover Weekly Engagement Drops 15%",
    context: `Spotify's Discover Weekly playlist, a personalized weekly playlist delivered every Monday, has seen a 15% drop in "full listen-through rate" (users listening to at least 80% of the playlist) over the past 8 weeks. Your team owns Discover Weekly. The head of product asks you to diagnose what's happening and propose next steps.`,
    prompt: `In your answer, address the following:
1. What are the possible root causes of this drop? (Structure your investigation across user, product, and external factors)
2. What data would you pull to narrow down the cause?
3. What's your initial hypothesis, and what experiment would you run to test it?
4. If confirmed, what specific features or changes would you propose?
5. How would you measure whether your proposed solution worked, and what guardrail metrics would you monitor?`,
    rubric: [
      {
        dimension: "Problem Decomposition",
        strong:
          "Breaks the problem into distinct hypotheses across user behavior, product changes, content quality, and external factors (Spotify app changes, music library, competitor launches).",
        weak: "Jumps to one cause without exploring alternatives.",
      },
      {
        dimension: "Data-Driven Investigation",
        strong:
          "Names specific metrics to pull: listen-through rate by user segment (power users vs casual), skip rate per track, cohort behavior (new vs returning users), listening context (commute vs home), and whether the drop correlates with any product releases.",
        weak: "Says 'we should look at the data' without specifying what to look for.",
      },
      {
        dimension: "Root Cause Hypothesis",
        strong:
          "Identifies a specific, testable hypothesis (e.g., 'Algorithm quality degraded after a model update, tracks are less personalized, causing users to skip more and abandon'). Mentions seasonal listening patterns as a confounder to rule out.",
        weak: "Vague hypothesis that doesn't point to a specific cause or test.",
      },
      {
        dimension: "Proposed Solution",
        strong:
          "Ties solution directly to hypothesis: if algorithm quality, suggests retraining the model with more recent listening signals; if user expectations changed, suggests A/B testing a shorter playlist format; if competitor (Apple Music), analyze whether churned users are moving elsewhere.",
        weak: "Generic solution ('improve the algorithm') without specifics.",
      },
      {
        dimension: "Metrics for Success",
        strong:
          "Defines success as returning full listen-through rate to baseline + monitoring skip rate and saves-per-playlist as leading indicators.",
        weak: "Doesn't define what success looks like post-fix.",
      },
    ],
    modelAnswer: `
              <h3>1. Root Cause Framework</h3>
              <p>I'd start by structuring possible causes into three buckets:</p>
              <p><strong>Product-side changes:</strong> Did we ship any algorithm updates, model retrains, or data pipeline changes in the past 8 weeks? Even small changes to Discover Weekly's ranking model can meaningfully shift track quality. Also, did the playlist length change?</p>
              <p><strong>User-side shifts:</strong> Did listening context change? (e.g., summer vs. fall commute behavior). Are specific user cohorts driving the drop (new users who haven't built listening history vs. long-tenured users)? Did we change anything in how users access the playlist?</p>
              <p><strong>External factors:</strong> Did a major music release dominate listening and reduce Discover Weekly plays? Did a competitor launch a competing feature? Are there any app-level issues (crashes, slow loads for this specific feature)?</p>

              <h3>2. Data I'd Pull</h3>
              <ul>
                <li><strong>Listen-through rate by user segment:</strong> Power users (listen daily) vs. casual users. If only casual users dropped, the cause is different than a universal drop.</li>
                <li><strong>Skip rate per track position:</strong> Are users abandoning early (track 1-3) or late (track 20+)? Early abandonment suggests the opening tracks are mismatched; late abandonment suggests playlist fatigue.</li>
                <li><strong>Algorithm changelog:</strong> Cross-reference the 8-week drop with any model update or data pipeline change dates.</li>
                <li><strong>Save rate:</strong> Are users saving fewer tracks from Discover Weekly? A drop here alongside listen-through rate drop suggests quality decline, not just context change.</li>
                <li><strong>Seasonal baseline:</strong> Did listen-through rate drop at the same time last year? Controls for seasonal behavior.</li>
              </ul>

              <h3>3. Primary Hypothesis</h3>
              <p>My hypothesis: <em>A model update 8–9 weeks ago reduced personalization quality, causing the first 1-3 tracks to feel mismatched to recent listening behavior, leading to early abandonment.</em></p>
              <p>This would show up as: higher skip rates on tracks 1-3, a corresponding drop in save rate, no seasonal explanation, and a changelog entry near week -8.</p>
              <p><strong>Experiment:</strong> Create a holdback group that receives Discover Weekly built from the pre-update model. Compare listen-through rate between the old and new model over 2 weeks. If the old model outperforms, we have our cause.</p>

              <h3>4. Proposed Solutions</h3>
              <p>If the hypothesis is confirmed:</p>
              <ul>
                <li>Roll back or retrain the model with additional listening recency signals (last 2 weeks of listening should be weighted more heavily)</li>
                <li>Add a "warm-up" track at position 1 that is explicitly a high-confidence match (a song the user has liked before in a similar genre) to reduce early abandonment</li>
                <li>A/B test a shorter playlist format (15 tracks vs. 30) for users with lower listen-through history</li>
              </ul>
              <p><strong>Success metrics:</strong> Listen-through rate returning to baseline (7-day moving average), skip rate on tracks 1-3 returning to pre-drop levels, and save rate per playlist stable or improving.</p>
            `,
  },
};
