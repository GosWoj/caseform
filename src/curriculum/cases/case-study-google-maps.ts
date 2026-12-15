export default {
  id: "case-study-google-maps",
  title: "Case Study: Google Maps Route Recommendation Experiment",
  duration: "20–25 min",
  isCaseStudy: true,
  brand: "Google Maps",
  name: "Testing route recommendations",
  skill: "Experimentation",
  logo: "googlemaps",
  color: "#298a53",
  position: 5,
  category: "Maps & Navigation",
  scenario: {
    title: "Google Maps: An Experiment Improves Engagement but Not Navigation",
    context: `Google Maps helps people discover places and navigate routes. Imagine your team has developed a hypothetical AI-powered route recommendation experience. Instead of only displaying conventional route choices, the feature highlights a recommended route with a brief explanation. Assume the following illustrative, fictional four-week A/B test, with eligible users randomly assigned to control and treatment. Route recommendation engagement: control 40% versus treatment 48%. Median journey completion time: 28 minutes in both arms. Post-trip satisfaction: 4.3 out of 5 in both arms. Route changes during navigation: control 12% versus treatment 15%. The engagement increase is statistically significant at the experiment's predefined threshold. The other differences have not been established as statistically significant. Your team is excited about the engagement increase and recommends a full rollout. You are the PM responsible for the experiment.`,
    prompt: `In your answer, address the following:
1. What decision should this experiment help you make, and which metric should be primary?
2. How would you interpret the results? What can and cannot you conclude?
3. What additional analyses would you conduct before making a decision?
4. Would you launch, iterate, or stop the feature? Explain your reasoning and next experiment.
5. What launch criteria and guardrails would you establish?`,
    rubric: [
      {
        dimension: "Objective and Metric Selection",
        strong:
          "Aligns the primary metric with navigation usefulness (validated travel outcome, successful journey completion, user satisfaction), not feature engagement alone.",
        weak: "Treats recommendation clicks as proof of better navigation.",
      },
      {
        dimension: "Statistical Interpretation",
        strong:
          "Separates statistically significant findings from inconclusive ones. Recognises that a non-significant result is not the same as 'no effect', and considers uncertainty and practical impact.",
        weak: "Treats nonsignificant results as proof of no effect, or ignores confidence intervals.",
      },
      {
        dimension: "Diagnostic Depth",
        strong:
          "Checks exposure, randomisation balance, sample size and power, segments (urban vs rural, driving/walking/transit, short vs long trips), route types, and instrument quality.",
        weak: "Accepts aggregate numbers without investigating heterogeneity or power.",
      },
      {
        dimension: "Product Decision",
        strong:
          "Makes a defensible decision (hold or run a targeted follow-up) and specifies the next experiment, including which hypothesis it is testing.",
        weak: "Launches solely because engagement increased, or proposes continuous testing without a clear decision point.",
      },
      {
        dimension: "Experimental Safeguards",
        strong:
          "Pre-registers primary metric, minimum practically meaningful improvement, power and duration requirements, and guardrails (rerouting, journey duration, distraction/safety signals).",
        weak: "No launch criteria or guardrails, or vague thresholds that cannot settle a launch decision.",
      },
    ],
    modelAnswer: `
              <p><em>Illustrative PM reasoning. A well-argued alternative that addresses the underlying problem with evidence and trade-offs is also acceptable.</em></p>

              <h3>1. Identify the Objective</h3>
              <p>The objective should be to help people select routes that improve their travel experience. Higher engagement with an explanation is useful only if it supports that outcome. I would prioritise a validated navigation quality metric that considers successful route completion, travel outcomes, and user satisfaction.</p>

              <h3>2. Interpret the Results</h3>
              <p>The treatment increased engagement from 40% to 48%, an absolute increase of eight percentage points. However, journey completion time and reported satisfaction did not show a demonstrated improvement.</p>
              <p>Route changes increased numerically, from 12% to 15%, but without established significance we cannot conclude that the feature caused a genuine deterioration.</p>
              <p>The experiment shows people interact with the feature more. It does not yet establish that their journeys improve.</p>

              <h3>3. Investigate Further</h3>
              <ul>
                <li>Experiment sample size and statistical power.</li>
                <li>Confidence intervals for each outcome.</li>
                <li>Randomisation balance and instrumentation.</li>
                <li>Urban versus rural routes.</li>
                <li>Driving, walking, and public transport segments.</li>
                <li>Short versus long trips.</li>
                <li>Whether route changes reflect confusion, better alternatives, or changing traffic conditions.</li>
              </ul>
              <p>I would also inspect whether users understand the explanation and whether the additional interaction creates distraction.</p>

              <h3>4. Make the Decision</h3>
              <p>I would <strong>not approve a full rollout yet</strong>. I would keep the existing experience for the majority of users and run a targeted follow-up experiment focused on the segments where recommendations appear most useful. Potential refinements include explanation clarity, route comparison, or restricting recommendations to situations where there is meaningful trade-off information.</p>

              <h3>5. Define Launch Criteria</h3>
              <p>I would pre-register the primary navigation outcome, the minimum practically meaningful improvement, sample-size requirements, and experiment duration.</p>
              <p><strong>Primary metric:</strong> a validated measure of successful navigation quality.</p>
              <p><strong>Secondary metrics:</strong> route selection confidence and post-trip satisfaction.</p>
              <p><strong>Guardrails:</strong> excessive rerouting, journey duration deterioration, and distraction-related safety indicators.</p>
              <p><strong>Key learning:</strong> a statistically significant change in feature engagement does not automatically justify a product launch.</p>
            `,
  },
};
