export default {
  id: "ab-testing",
  title: "A/B Testing & Experimentation",
  duration: "3 min read",
  lesson: {
    title: "A/B Testing: Running Experiments That Actually Tell You Something",
    content: `
              <p>An A/B test (or experiment) splits your users into two groups: <strong>Group A</strong> sees the current experience (the control), and <strong>Group B</strong> sees the new version (the treatment). By comparing outcomes between the groups, you can determine whether a change actually caused an improvement.</p>

              <h3>Why A/B Testing Matters</h3>
              <p>Without A/B tests, you can't prove causation. If you launch a new button color and signups go up, was it the button? The season? A blog post? An A/B test isolates the variable and tells you what actually caused the change.</p>

              <h3>The A/B Testing Process</h3>
              <p><strong>Step 1: Form a hypothesis.</strong> "We believe that changing the CTA button from blue to green will increase signup rate because green signals 'go' and stands out more on our navy background."</p>
              <p><strong>Step 2: Define your success metric.</strong> What one number will tell you if the experiment worked? (e.g., "signup rate within 24 hours of landing")</p>
              <p><strong>Step 3: Calculate required sample size.</strong> You need enough users in each group to detect a meaningful difference. Underpowered tests produce unreliable results.</p>
              <p><strong>Step 4: Run the experiment.</strong> Split traffic randomly. Don't peek at results early, it inflates false positives.</p>
              <p><strong>Step 5: Analyze results.</strong> Is the difference statistically significant? Is the effect size meaningful?</p>

              <h3>Statistical Significance</h3>
              <p>When a result is "statistically significant at 95%," it means: if there were really no difference between A and B, we'd only see a result this extreme 5% of the time by chance. A p-value < 0.05 is the common threshold.</p>
              <p><strong>Critical: significance ≠ importance.</strong> A 0.01% improvement can be statistically significant with a billion users but meaningless in practice. Always check effect size, not just significance.</p>

              <h3>Common A/B Testing Mistakes</h3>
              <p><strong>Mistake 1: Stopping early.</strong> If you stop an experiment as soon as it looks significant, you're "peeking", this inflates your false positive rate. Let the test run for the planned duration.</p>
              <p><strong>Mistake 2: Testing too many things at once.</strong> If you change the headline, button color, AND image simultaneously, you can't tell which change drove the result.</p>
              <p><strong>Mistake 3: Novelty effects.</strong> Sometimes a new experience gets engagement just because it's new. A/B tests need to run long enough for novelty to wear off.</p>
              <p><strong>Mistake 4: Not considering secondary metrics.</strong> Your CTA might get more clicks, but if users who clicked convert at half the rate, you've lost ground overall.</p>

              <h3>When NOT to A/B Test</h3>
              <p>A/B testing requires traffic volume and time. Small products often cannot run reliable A/B tests. The sample you need depends on your baseline conversion and the size of change you want to detect. Use the <a href="https://www.evanmiller.org/ab-testing/sample-size.html" target="_blank" rel="noopener">Evan Miller sample size calculator</a> before you plan a test. Also, qualitative changes (a redesign, a new product direction) shouldn't be A/B tested first, use user research and judgment, then validate with metrics post-launch.</p>
            `,
  },
  quiz: [
    {
      question:
        "A fixed-sample test needs 20,000 users and two full weeks. After three days, p = 0.03. No safety limits have been breached. What should you do?",
      options: [
        {
          text: "Stop when the result stays significant for two days",
          feedback:
            "This adds an unplanned stopping rule and still misses the full weekly cycle.",
        },
        {
          text: "Increase the sample until the lift stabilizes",
          feedback:
            "A moving endpoint changes the test design in response to observed results.",
        },
        {
          text: "Stop now because the result crossed 0.05",
          feedback:
            "Repeated opportunities to stop on a favorable result increase false positives.",
        },
        {
          text: "Continue until both planned conditions are met",
          feedback:
            "The original stopping rule accounts for sample size and weekly patterns.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A shared workspace shows one dashboard to all members. Changes by one member affect everyone. How should you assign variants to limit spillover?",
      options: [
        {
          text: "Randomize members and compare individual outcomes",
          feedback:
            "Members in opposite groups can still change each other’s shared dashboard.",
        },
        {
          text: "Randomize visits and compare each session",
          feedback:
            "The same team can encounter both designs and carry effects across sessions.",
        },
        {
          text: "Assign large teams to treatment and small teams to control",
          feedback: "Team size would be confounded with the dashboard design.",
        },
        {
          text: "Randomize workspaces and analyze by workspace",
          feedback:
            "This keeps collaborators in one variant and respects the unit of assignment.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A checkout test raises conversion by 3% but breaches a pre-agreed refund limit. The effect is reliable. What should the team do?",
      options: [
        {
          text: "Report purchases before refunds as the primary result",
          feedback: "Gross purchases conceal the reason the guardrail was set.",
        },
        {
          text: "Pause the rollout and investigate the extra refunds",
          feedback:
            "The guardrail identifies harm the conversion metric misses.",
        },
        {
          text: "Ship to all users and monitor next month’s refunds",
          feedback:
            "A known breach makes broader exposure hard to justify without investigation.",
        },
        {
          text: "Extend the test to narrow the conversion estimate",
          feedback:
            "A more precise conversion estimate does not resolve the refund problem.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A test estimates a 1% lift with a 95% confidence interval from −4% to +6%. A 3% lift would justify shipping. What can you conclude?",
      options: [
        {
          text: "The variants perform equally for practical purposes",
          feedback:
            "Equivalence would require ruling out material differences in both directions.",
        },
        {
          text: "The effect is too small to justify another study",
          feedback:
            "The point estimate is small, but the interval still includes meaningful gains.",
        },
        {
          text: "The data allow both harm and a worthwhile gain",
          feedback:
            "The interval spans negative values and gains above the business threshold.",
        },
        {
          text: "A positive estimate establishes a small improvement",
          feedback:
            "Sampling uncertainty still allows a decline in performance.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "A B2B tool has 30 customers. The team needs to learn why admins abandon a complex setup step. Which approach gives the fastest useful evidence?",
      options: [
        {
          text: "Split customers evenly between two new setups",
          feedback:
            "A small comparison has limited precision and does little to explain behavior.",
        },
        {
          text: "Survey admins about which redesign looks simpler",
          feedback:
            "Visual preference can differ from what people can complete unaided.",
        },
        {
          text: "Observe admins as they attempt setup and describe obstacles",
          feedback:
            "Observation exposes the source of confusion even with few participants.",
        },
        {
          text: "Compare setup completion before and after a redesign",
          feedback:
            "A change in completion may reflect customer mix and leaves the mechanism unclear.",
        },
      ],
      correct: 2,
    },
  ],
  resources: [
    {
      title: "Evan Miller's A/B Test Sample Size Calculator",
      url: "https://www.evanmiller.org/ab-testing/sample-size.html",
      description:
        "The most widely-used free tool for calculating how many users you need before running an A/B test.",
    },
    {
      title: "Ronny Kohavi: Trustworthy Online Controlled Experiments",
      url: "https://www.amazon.com/Trustworthy-Online-Controlled-Experiments-Practical/dp/1108724264",
      description:
        "The definitive book on A/B testing by Microsoft's former experimentation head, the industry bible.",
    },
    {
      title: "Netflix: Experimentation at Scale",
      url: "https://netflixtechblog.com/its-all-a-bout-testing-the-netflix-experimentation-platform-4e1ca458c15b",
      description:
        "Netflix's engineering blog on how they run thousands of A/B tests simultaneously, great for understanding scale.",
    },
  ],
};
