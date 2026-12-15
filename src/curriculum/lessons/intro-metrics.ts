export default {
  id: "intro-metrics",
  title: "Introduction to Product Metrics",
  duration: "3 min read",
  lesson: {
    title: "Why Metrics Are a PM's Best Friend",
    content: `
              <p>Product metrics are how you tell whether you're actually winning. Without them, product decisions are just opinions. A PM who says "users love the new onboarding" without data is guessing. A PM who says "onboarding completion rate improved from 42% to 68% after the change" is leading.</p>

              <h3>The Four Categories of Product Metrics</h3>

              <p><strong>1. Acquisition</strong>, How are users finding you?</p>
              <ul>
                <li>Signups per day, cost per acquisition (CPA), traffic by channel</li>
                <li>Example: "300 new users signed up today, 60% from organic search"</li>
              </ul>

              <p><strong>2. Activation</strong>, Are new users getting value quickly?</p>
              <ul>
                <li>Onboarding completion rate, time-to-first-value</li>
                <li>Example: "Users who complete onboarding within 24 hours are 3x more likely to return"</li>
              </ul>

              <p><strong>3. Retention</strong>, Are users coming back?</p>
              <ul>
                <li>Day-7 retention, Monthly Active Users (MAU), churn rate</li>
                <li>Example: "We have 80% D1 retention but only 20% D30, something's wrong in weeks 2-4"</li>
              </ul>

              <p><strong>4. Revenue</strong>, Are you making money?</p>
              <ul>
                <li>Monthly Recurring Revenue (MRR), Average Revenue Per User (ARPU), conversion rate</li>
                <li>Example: "Our free-to-paid conversion rate is 3%, industry average is 5%"</li>
              </ul>

              <h3>Vanity Metrics vs. Actionable Metrics</h3>
              <p>A <strong>vanity metric</strong> looks good but doesn't drive decisions. Total app downloads is a vanity metric, it only goes up and doesn't tell you if users are getting value.</p>
              <p>An <strong>actionable metric</strong> connects to behavior and informs decisions. Daily Active Users (DAU) ÷ Monthly Active Users (MAU) = a "stickiness ratio" that tells you if users actually come back regularly.</p>

              <p><strong>Example:</strong></p>
              <ul>
                <li>Vanity: "We hit 1 million downloads!" ← says nothing about value</li>
                <li>Actionable: "Our 30-day retention is 15%, down from 22%, we're losing users in week 2" ← tells you exactly where to look</li>
              </ul>

              <h3>The Counter-Metric</h3>
              <p>Every metric needs a counter-metric, a guardrail to prevent gaming. If you optimize purely for "messages sent," users might spam each other. So you also track "message reply rate" (quality) and "report/block rate" (spam). Counter-metrics keep you honest.</p>

              <h3>Real Example: Duolingo</h3>
              <p>A useful way to think about Duolingo: opening the app is not learning. A metric like lessons completed per learner per week is closer to the value the user gets than raw DAU. Teams that make this distinction build different features, streaks, smarter lesson length, social accountability, all targeting meaningful engagement, not just opens.</p>
            `,
  },
  quiz: [
    {
      question:
        "A mobile app celebrates reaching '10 million downloads.' Why might a PM push back on using this as a key success metric?",
      options: [
        "Downloads are too hard to track accurately",
        "Downloads only go up, they don't reveal whether users are getting value or returning",
        "Downloads aren't tracked by Apple or Google accurately",
        "This metric is only useful for consumer apps, not B2B apps",
      ],
      correct: 1,
      explanation:
        "Total downloads is a classic vanity metric. It always increases and never decreases, so it creates a false sense of progress. Actionable metrics like Day-7 retention or activation rate reveal whether users actually found value.",
    },
    {
      question:
        "Which metric best measures whether new users are experiencing value quickly after signing up?",
      options: [
        "Monthly Active Users (MAU)",
        "Total revenue",
        "Time-to-first-value / Activation rate",
        "App store rating",
      ],
      correct: 2,
      explanation:
        "Activation rate measures whether new users complete a key action that signals they've found value, like posting their first photo, sending their first message, or completing onboarding. It's the bridge between acquisition and retention.",
    },
    {
      question:
        "Your app's MAU is 500,000 and DAU is 50,000. What is the DAU/MAU ratio and what does it tell you?",
      options: [
        "10%, the average user opens the app about 3 days per month",
        "90%, most monthly users are also daily users",
        "50%, exactly half of users are active every day",
        "The ratio cannot be calculated without knowing weekly actives",
      ],
      correct: 0,
      explanation:
        "DAU/MAU = 50,000 / 500,000 = 10%. This 'stickiness ratio' means the average user opens the app about 3 days per month (10% × 30 days). Social apps that people open daily can have very high DAU/MAU. Many consumer apps would be happy above 20%. What counts as good depends on how often the user's need comes up. A low ratio suggests users have no reason to return daily.",
    },
    {
      question:
        "A PM is optimizing for 'number of messages sent per user.' What counter-metric should they also watch?",
      options: [
        "Number of users who signed up this month",
        "Time spent in the app",
        "App store download count",
        "Message reply rate and spam/block rate",
      ],
      correct: 3,
      explanation:
        "If you only optimize for messages sent, users might spam or send low-quality messages to inflate the number. Counter-metrics like reply rate (quality signal) and block/report rate (spam signal) prevent gaming and keep you focused on genuine engagement.",
    },
    {
      question:
        "A PM argues that tracking 'daily active users' is misleading because opening the app is not the same as getting value. They propose switching to 'sessions completed per week.' What PM principle does this illustrate?",
      options: [
        "Revenue should always be the primary metric",
        "Measuring the action that most directly connects to user value, not just presence",
        "Weekly metrics are always better than daily metrics",
        "Simplifying metrics to make them easier to communicate to stakeholders",
      ],
      correct: 1,
      explanation:
        "Opening an app does not equal getting value from it. A metric like 'sessions completed' is directly tied to the user outcome. Great PMs identify the metric most tightly linked to genuine value delivery, not just presence.",
    },
  ],
  resources: [
    {
      title: "Amplitude's North Star Playbook (Free PDF)",
      url: "https://amplitude.com/north-star",
      description:
        "Amplitude's comprehensive guide to identifying the metrics that actually matter for your product.",
    },
    {
      title: "Andrew Chen: Why DAU/MAU is the key stickiness ratio",
      url: "https://andrewchen.com/dau-mau-is-an-important-metric/",
      description:
        "Andrew Chen breaks down the stickiness ratio that top consumer PMs live by, with examples from social and gaming products.",
    },
    {
      title: "Andrew Chen: 5 Steps to a Metrics-Driven Business",
      url: "https://andrewchen.com/5-steps-towards-building-a-metrics-driven-business/",
      description:
        "A practical framework for building the habit of measuring what actually matters, not just what's easy to track.",
    },
  ],
};
