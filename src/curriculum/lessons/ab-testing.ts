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
        "Your team runs an A/B test on a new checkout flow. After 3 days, the variant is showing +8% conversion. Should you ship it?",
      options: [
        "Yes, an 8% improvement is significant and you should move fast",
        "No, you should wait for statistical significance and the pre-determined sample size before concluding",
        "Yes, 3 days is enough time to account for weekly user behavior patterns",
        "No, any change to checkout requires a minimum 30-day test by industry standard",
      ],
      correct: 1,
      explanation:
        "Stopping early ('peeking') is one of the most common A/B testing mistakes. Results after 3 days may not be statistically significant, and early positive signals often regress. Always run tests for the pre-determined duration and required sample size.",
    },
    {
      question: "What does a p-value of 0.03 mean in an A/B test?",
      options: [
        "There is a 3% chance the variant is better than the control",
        "The test has 3% more statistical power than needed",
        "The variant improved the metric by 3%",
        "There is a 3% chance of seeing this result (or more extreme) if there were actually no difference",
      ],
      correct: 3,
      explanation:
        "A p-value of 0.03 means: if the null hypothesis (no real difference) were true, you'd only observe a difference this large by random chance 3% of the time. At a 0.05 threshold, this is statistically significant, but remember, significance doesn't equal practical importance.",
    },
    {
      question:
        "You change the button text, color, AND position all at once in an A/B test, and the variant wins. What's the problem?",
      options: [
        "You can't determine which specific change caused the improvement, it could be any of the three",
        "You violated statistical independence by changing three variables",
        "The test will be considered invalid by most analysis tools",
        "There is no problem, the variant won, so ship it",
      ],
      correct: 0,
      explanation:
        "Changing multiple variables at once is a multivariate test, not a clean A/B test. You can't isolate which variable drove the result. If you want to learn what works (not just win this one test), change one variable at a time.",
    },
    {
      question:
        "A new feature gets +40% engagement in its first week, then drops back to baseline in week 3. This is most likely:",
      options: [
        "A successful test, the feature worked and then users normalized",
        "Statistical noise, the initial result was a false positive",
        "A novelty effect, users engaged with something new, but it didn't provide lasting value",
        "A sign the feature needs more users to achieve significance",
      ],
      correct: 2,
      explanation:
        "The novelty effect is real: users engage with new things just because they're new, not because they're valuable. This is why A/B tests should run long enough for novelty to wear off, typically 2-4 weeks for most consumer products.",
    },
    {
      question:
        "A PM wants to test whether a 20% price increase affects conversion. The current monthly traffic is 500 users. What's the key concern?",
      options: [
        "A price increase test requires regulatory approval",
        "500 users is likely too small to detect a meaningful difference within a reasonable time frame",
        "Price tests should only be run on premium users, not all users",
        "The test should be run for exactly 14 days to avoid novelty effects",
      ],
      correct: 1,
      explanation:
        "Statistical power requires sufficient sample size. With 500 monthly users, detecting a meaningful change in conversion rate (say 5%) would require many months of testing, far too slow to be practical. Small-volume products should use qualitative methods (user interviews, surveys) rather than A/B tests.",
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
