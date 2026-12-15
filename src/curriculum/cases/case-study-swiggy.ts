export default {
  id: "case-study-swiggy",
  title: "Case Study: Swiggy Order Cancellations Spike",
  duration: "15-20 min",
  isCaseStudy: true,
  brand: "Swiggy",
  name: "Order cancellations spike",
  skill: "Root cause",
  logo: "swiggy",
  color: "#f97618",
  position: 11,
  category: "Food Delivery",
  scenario: {
    title: "Swiggy: Order Cancellation Rate Spiked 25% in Two Weeks",
    context: `Swiggy is one of India's largest food delivery platforms, operating in 500+ cities. Last week, your data team flagged that the order cancellation rate has increased by 25% over the past two weeks, from 8% to 10%. This is now the highest it has been in 18 months. You are the PM for the consumer experience team. The Head of Product wants your analysis and a plan by end of week.`,
    prompt: `In your answer, address the following:
1. What clarifying questions would you ask before investigating?
2. What are your top hypotheses for the spike? Rank them by likelihood.
3. What data would you pull to validate or rule out each hypothesis?
4. How would you segment the data to narrow down the cause?
5. Based on your most likely hypothesis, what fix would you propose?
6. How would you define success after the fix?`,
    rubric: [
      {
        dimension: "Clarifying Questions",
        strong:
          "Asks: Is the cancellation happening before or after the restaurant accepts the order? Is it customer-initiated or system-initiated (auto-cancel)? Is it concentrated in specific cities, restaurant types, or times of day? Did anything change in the product or operations in the last two weeks?",
        weak: "Dives into hypotheses without establishing when in the order journey cancellations are happening or who is initiating them.",
      },
      {
        dimension: "Hypothesis Quality",
        strong:
          "Generates hypotheses across multiple categories: product changes (new cancellation flow is too easy to trigger accidentally), restaurant supply issues (restaurants declining orders at higher rates, leading to auto-cancel), delivery partner shortage (estimated delivery time has increased, making customers cancel), payment issues (payment failures being logged as cancellations), or external factors (festival season, bad weather, competitor promotion driving comparison shopping).",
        weak: "Only generates one or two hypotheses or lists generic causes without thinking through the order journey.",
      },
      {
        dimension: "Data Investigation",
        strong:
          "Specifies exactly what to pull: cancellation rate broken down by stage (pre-accept, post-accept, post-pickup), by city tier, by time of day, by restaurant category, by delivery time estimate. Also looks at the product changelog and ops logs for the same two-week window.",
        weak: "Says look at the data without specifying what cuts or breakdowns would reveal the root cause.",
      },
      {
        dimension: "Segmentation Depth",
        strong:
          "Segments by: cancellation stage (customer before restaurant accepts vs. after), user cohort (new vs. returning customers), geography (metro vs. Tier 2), device (Android vs. iOS), order type (standard vs. scheduled), and restaurant type (cloud kitchen vs. dine-in restaurant). Each segment either confirms or rules out a hypothesis.",
        weak: "Looks at overall cancellation rate without breaking it down into segments that would isolate the cause.",
      },
      {
        dimension: "Fix Quality",
        strong:
          "Fix is specific to the root cause. If delivery time spikes are the cause: work with ops to improve restaurant assignment algorithm or add transparency to ETA. If the cancellation UI changed: A/B test reverting the change. If restaurants are declining more: create an incentive for restaurants to maintain acceptance rate above a threshold.",
        weak: "Proposes a generic fix such as reducing cancellation rate without linking it to the specific root cause identified.",
      },
      {
        dimension: "Success Definition",
        strong:
          "Cancellation rate returns to the 18-month baseline of 8% within a defined timeframe (e.g., 2 weeks post-fix). Leading indicator: pre-accept cancellation rate stabilises first. Guardrail: customer satisfaction score and restaurant NPS must not deteriorate.",
        weak: "Vague success definition like cancellations go down with no baseline, timeframe, or guardrail metric.",
      },
    ],
    modelAnswer: `
              <h3>1. Clarifying Questions</h3>
              <ul>
                <li><strong>Where in the journey?</strong> Is the spike in cancellations before the restaurant accepts, after acceptance, or after pickup? Each stage points to a different cause.</li>
                <li><strong>Who is cancelling?</strong> Are these customer-initiated cancellations or system-initiated auto-cancels (e.g., restaurant not responding in time)?</li>
                <li><strong>Where is it concentrated?</strong> Specific cities, times of day, restaurant categories, or device types?</li>
                <li><strong>What changed?</strong> Any product releases, restaurant partner changes, or operational changes in the last two weeks?</li>
              </ul>

              <h3>2. Hypotheses, Ranked by Likelihood</h3>
              <ol>
                <li><strong>Delivery time estimates increased</strong> — if ETA went up (due to driver shortage or traffic), customers are more likely to cancel after seeing the wait time. Most common cause of cancellation spikes.</li>
                <li><strong>Restaurant acceptance rate dropped</strong> — if restaurants are declining more orders (due to high demand, staffing issues, or a policy change), auto-cancels increase.</li>
                <li><strong>UI change made cancellation easier</strong> — if a recent release changed the cancellation flow, users may be triggering it accidentally.</li>
                <li><strong>Payment failure being logged as cancellation</strong> — a technical bug where failed payments appear as cancellations in the data.</li>
                <li><strong>External factor</strong> — festival season or competitor discount driving comparison shopping and cancel-and-reorder behaviour.</li>
              </ol>

              <h3>3. Data to Pull</h3>
              <ul>
                <li>Cancellation rate broken down by stage: pre-accept, post-accept, post-pickup.</li>
                <li>Average delivery time estimate over the same two-week window vs. the prior period.</li>
                <li>Restaurant acceptance rate over the same window.</li>
                <li>Product changelog: any releases in the last two weeks that touched the order flow or cancellation UI.</li>
                <li>Payment failure rate: has it changed in the same window?</li>
              </ul>

              <h3>4. Segmentation</h3>
              <p>Break the 25% spike down by: city (metro vs. Tier 2), time of day (lunch vs. dinner peak), restaurant type (cloud kitchen vs. dine-in), user type (new vs. returning), and device (Android vs. iOS). If the spike is concentrated in one segment, the root cause is almost certainly specific to that segment.</p>

              <h3>5. Fix (Top Hypothesis: ETA Spike)</h3>
              <p>If data shows delivery time estimates increased and pre-accept cancellations are driving the spike:</p>
              <ul>
                <li>Work with the supply ops team to improve restaurant-to-driver assignment in high-demand periods to reduce ETA.</li>
                <li>Add a real-time ETA confidence indicator so customers know if the estimate is likely to improve once a driver is assigned.</li>
                <li>A/B test showing customers a range (30-40 min) rather than a single number. One hypothesis worth testing: showing a range instead of a single ETA sets better expectations. I would A/B test it.</li>
              </ul>

              <h3>6. Success Definition</h3>
              <p><strong>Primary:</strong> Cancellation rate returns to 8% (18-month baseline) within two weeks of fix deployment.</p>
              <p><strong>Leading indicator:</strong> Pre-accept cancellation rate stabilises within 3 days of fix.</p>
              <p><strong>Guardrail:</strong> Customer CSAT and restaurant NPS must not deteriorate. Average order value must not fall (indicating customers are not downgrading to cheaper, faster options).</p>
            `,
  },
};
