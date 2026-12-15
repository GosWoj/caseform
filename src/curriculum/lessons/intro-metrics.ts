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
        "A campaign doubled signups. You want to know whether a higher share reaches the first meaningful action within a week. What should you compare?",
      options: [
        {
          text: "Seven-day activation rates for mature signup cohorts",
          feedback:
            "Equal observation windows and a signup denominator separate activation from acquisition.",
        },
        {
          text: "Total first actions in each calendar week",
          feedback:
            "More signups can lift counts even if the activation rate falls.",
        },
        {
          text: "Daily active users divided by monthly active users",
          feedback:
            "This measures usage frequency across the user base, including existing users.",
        },
        {
          text: "Average time to first action among users who finish",
          feedback: "This excludes everyone who never activates.",
        },
      ],
      correct: 0,
    },
    {
      question:
        "Last month 800 people joined. Of those, 200 returned on day 30 and 320 returned at least once during days 1–30. What is exact day-30 retention?",
      options: [
        {
          text: "75% using users absent on day 30",
          feedback: "That is the complement of the requested retention rate.",
        },
        {
          text: "25% using day-30 returns over signups",
          feedback:
            "Divide the 200 who returned on the specified day by all 800 signups.",
        },
        {
          text: "40% using any return in the first month",
          feedback:
            "This counts a return on day one even if the user never came back.",
        },
        {
          text: "62.5% using day-30 returns among returners",
          feedback:
            "This removes 480 signups from the denominator and inflates retention.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A news app sends more alerts. Opens rise, but the team worries readers will mute future alerts. Which guardrail fits?",
      options: [
        {
          text: "Share of alerts that reach a device",
          feedback:
            "Delivery failures describe infrastructure and can miss user opt-outs.",
        },
        {
          text: "Share of alert recipients opting out",
          feedback:
            "This measures the specific harm among people exposed to the change.",
        },
        {
          text: "Average opens per delivered notification",
          feedback:
            "A high open rate can coexist with more people muting the channel.",
        },
        {
          text: "Weekly active readers across all platforms",
          feedback:
            "Overall reach mixes recipients with readers who received no alerts.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "Overall checkout conversion fell. Both mobile and desktop conversion stayed flat. Tracking is unchanged. What should you inspect next?",
      options: [
        {
          text: "The average order value by device type",
          feedback:
            "Order value changes revenue per purchase without changing how visits convert.",
        },
        {
          text: "The median checkout duration on desktop",
          feedback:
            "Timing may explain friction within desktop, where conversion stayed flat.",
        },
        {
          text: "The number of new products listed this week",
          feedback:
            "Catalog size cannot explain the aggregate change without a link to traffic mix.",
        },
        {
          text: "The share of visits on each device",
          feedback:
            "More traffic on the lower-converting device can reduce the weighted average.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A team needs to decide which onboarding step to fix. Which report gives the clearest starting point?",
      options: [
        {
          text: "Average onboarding time for successful users",
          feedback: "The people who abandon the flow never enter this average.",
        },
        {
          text: "Weekly counts of completed onboarding flows",
          feedback:
            "Completion counts hide both entry volume and where users leave.",
        },
        {
          text: "Monthly signups by acquisition channel",
          feedback:
            "Signups measure entry volume but reveal nothing about later steps.",
        },
        {
          text: "Step-level drop-off by acquisition source",
          feedback:
            "This locates where different groups leave and helps target follow-up research.",
        },
      ],
      correct: 3,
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
