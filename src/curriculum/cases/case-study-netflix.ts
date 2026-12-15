export default {
  id: "case-study-netflix",
  title: "Case Study: Netflix Cheaper Subscription Tier Decision",
  duration: "20–25 min",
  isCaseStudy: true,
  brand: "Netflix",
  name: "A cheaper subscription tier",
  skill: "Strategy",
  logo: "netflix",
  color: "#e50914",
  position: 2,
  category: "Media & Entertainment",
  scenario: {
    title: "Netflix: Should We Introduce a Cheaper Subscription Tier?",
    context: `Netflix operates a subscription-based video streaming platform. Assume the following illustrative, hypothetical situation for this exercise: subscriber growth has slowed in a particular market, price-sensitive users have a higher cancellation rate than other subscribers, consumer research suggests some non-subscribers consider the current entry price too high, and the business is considering a new lower-priced subscription tier with restricted features. Leadership expects the cheaper tier to attract new subscribers but worries it may encourage existing subscribers to downgrade. You are the PM responsible for subscription growth and monetisation in this market. Should Netflix introduce the new tier?`,
    prompt: `In your answer, address the following:
1. How would you frame the business problem and identify the relevant subscriber segments?
2. What data would you gather to understand willingness to pay, churn, and potential cannibalisation?
3. What pricing or packaging alternatives would you evaluate?
4. How would you design an experiment to determine whether the new tier creates incremental value?
5. What metrics and decision criteria would determine whether to launch, iterate, or reject it?`,
    rubric: [
      {
        dimension: "Business Framing",
        strong:
          "Differentiates acquisition, retention, pricing accessibility, and revenue objectives, and recognises that these can conflict. Identifies segments: price-sensitive prospects, recent churners, existing subscribers likely to downgrade, and subscribers with low price sensitivity.",
        weak: "Assumes lower prices automatically improve the business, or treats the decision as a single-metric optimisation.",
      },
      {
        dimension: "Customer and Revenue Analysis",
        strong:
          "Examines churn and cancellation reasons by tier, historical price-change response, acquisition conversion by segment, margin per subscriber, and downgrade behaviour. Uses stated willingness to pay as a signal but relies on revealed behaviour for the decision.",
        weak: "Focuses exclusively on subscriber growth, or relies on surveyed willingness to pay without validating against actual behaviour.",
      },
      {
        dimension: "Option Evaluation",
        strong:
          "Considers at least three distinct approaches (new restricted tier, limited-duration acquisition offer, repackaged existing tiers) with explicit trade-offs for each.",
        weak: "Treats a cheaper tier as the only solution, or considers alternatives that are variants of the same lever.",
      },
      {
        dimension: "Experiment Design",
        strong:
          "Tests incremental acquisition against cannibalisation with an appropriate control (contained market or eligible prospect population), defines a minimum acceptable improvement in incremental contribution, and runs long enough to observe cancellation and downgrade behaviour.",
        weak: "Launches broadly and compares before-and-after subscribers, or ignores cannibalisation.",
      },
      {
        dimension: "Financial Metrics",
        strong:
          "Evaluates incremental contribution, ARPU, retention, downgrade rates, and costs. Guardrails cover existing-subscriber downgrade rate, ARPU, customer support contacts, and dissatisfaction with plan restrictions.",
        weak: "Measures success using total subscriptions alone, ignoring unit economics.",
      },
    ],
    modelAnswer: `
              <p><em>Illustrative PM reasoning. A well-argued alternative that addresses the underlying problem with evidence and trade-offs is also acceptable.</em></p>

              <h3>1. Frame the Problem</h3>
              <p>I would first clarify whether the primary objective is new customer acquisition, reduced churn, or improved revenue. These objectives can conflict: a lower-priced plan may increase subscriber count while reducing total contribution if too many existing customers downgrade.</p>
              <p>I would segment users into price-sensitive prospects, recent churners, existing subscribers likely to downgrade, and subscribers with low price sensitivity.</p>

              <h3>2. Understand Willingness to Pay</h3>
              <ul>
                <li>Churn and cancellation reasons by tier.</li>
                <li>Historical subscriber response to past pricing changes.</li>
                <li>Acquisition conversion by market and customer segment.</li>
                <li>Revenue and variable service costs per subscriber.</li>
                <li>Qualitative research about which features customers value most.</li>
              </ul>
              <p>Surveyed willingness to pay is useful but insufficient on its own. Actual purchase behaviour should drive the decision.</p>

              <h3>3. Consider Alternatives</h3>
              <p><strong>Option A: Lower-priced restricted tier.</strong> Attracts price-sensitive consumers. <em>Risk:</em> existing subscribers downgrade.</p>
              <p><strong>Option B: Limited-duration acquisition offer.</strong> Reduces initial commitment for new customers. <em>Risk:</em> attracts deal-seekers who churn after the offer.</p>
              <p><strong>Option C: Adjust existing tier packaging.</strong> Differentiate plans by features, access, or usage without necessarily lowering the entry price as much. <em>Risk:</em> more confusing plan choices.</p>

              <h3>4. Design the Experiment</h3>
              <p>I would test the new tier in a contained market or eligible prospect population, with a comparable control group. Crucially, the test must allow us to estimate cannibalisation among eligible existing customers, not just new subscriptions. I would predefine a minimum acceptable improvement in incremental contribution and run the experiment long enough to observe meaningful cancellation and downgrade behaviour.</p>

              <h3>5. Define Success</h3>
              <p><strong>Primary metric:</strong> incremental contribution profit attributable to the new tier over a defined period.</p>
              <p><strong>Secondary metrics:</strong> incremental paid acquisition, conversion, retention, and subscriber lifetime value.</p>
              <p><strong>Guardrails:</strong> existing subscriber downgrade rate, ARPU, customer support contacts, and dissatisfaction with plan restrictions.</p>
              <p>I would launch only if the evidence suggests the new tier produces incremental value, not simply a higher subscriber count.</p>
              <p><strong>Key learning:</strong> monetisation decisions require optimising business value, not maximising a single growth metric.</p>
            `,
  },
};
