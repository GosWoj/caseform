export default {
  id: "case-study-revolut",
  title: "Case Study: Revolut Feature Prioritisation",
  duration: "15-20 min",
  isCaseStudy: true,
  brand: "Revolut",
  name: "Choosing the next banking feature",
  skill: "Prioritization",
  logo: "revolut",
  color: "#111",
  position: 8,
  category: "Fintech",
  scenario: {
    title: "Revolut: Three Features, One Quarter",
    context: `Revolut is a UK-based fintech super-app with 45 million customers across Europe and globally. It offers banking, currency exchange, stock trading, crypto, and insurance. Three product teams have each proposed a major feature for Q1. Engineering capacity allows only one to be shipped. The three proposals are:
1. Savings Vaults 2.0: allow users to create multiple savings goals with automatic round-up contributions and interest on each vault separately.
2. Shared Expenses: a bill-splitting feature integrated into the app, letting groups of friends track shared spending (similar to Splitwise but native to Revolut).
3. Credit Score Monitoring: show users their credit score within the app, updated monthly, with tips to improve it.
You are the CPO. Which do you ship and why?`,
    prompt: `In your answer, address the following:
1. What framework or criteria would you use to evaluate these options?
2. Walk through your evaluation of each feature.
3. Which feature do you choose and what is your reasoning?
4. What are the risks of your choice and how would you mitigate them?
5. What does success look like?`,
    rubric: [
      {
        dimension: "Framework",
        strong:
          "Defines explicit criteria before evaluating: strategic fit (does this strengthen Revolut's core proposition of being a financial super-app?), user impact (how many users benefit and how often?), revenue potential (does this drive premium subscriptions or reduce churn?), defensibility (is this hard to copy?), and implementation risk.",
        weak: "Picks a favourite without a structured evaluation framework, or uses a framework that does not fit a fintech context.",
      },
      {
        dimension: "Feature Evaluation",
        strong:
          "Savings Vaults 2.0: high engagement for existing users, strengthens the savings habit loop, but marginal improvement on an existing feature rather than a new user segment. Shared Expenses: high social virality potential, could drive acquisition (non-Revolut users get invited), but Splitwise already has strong network effects and this is a new product category for Revolut. Credit Score Monitoring: high awareness and utility, especially in markets like UK where credit scores are opaque, drives daily habit and trust, low complexity, and creates a clear upsell path to Revolut's credit products.",
        weak: "Evaluates features without considering Revolut's strategic position, existing competition, or the frequency with which users would engage with each feature.",
      },
      {
        dimension: "Decision and Reasoning",
        strong:
          "Chooses Credit Score Monitoring (or makes a strong case for Shared Expenses with a clear virality argument). For Credit Score: it requires only a data partnership with credit bureaus, drives a daily or weekly habit (users check their score regularly), creates a natural entry point for Revolut's credit products, and builds trust in a category (financial health) where Revolut has no strong competitor inside the app. It is also the lowest implementation risk of the three.",
        weak: "Chooses Shared Expenses without addressing the Splitwise network effect problem, or chooses Savings Vaults 2.0 without explaining how it grows the user base rather than just improving existing users' experience.",
      },
      {
        dimension: "Risk and Mitigation",
        strong:
          "Names specific risks for the chosen feature. For Credit Score: data partnership risk (credit bureaus are slow to integrate, mitigate by starting with one bureau and expanding); accuracy risk (a wrong score damages user trust, mitigate by showing the bureau source and a clear disclaimer); engagement risk (users check once and forget, mitigate by adding monthly score change notifications and personalised improvement tips to drive repeat opens).",
        weak: "Names generic risks without specific mitigation strategies tied to the fintech context.",
      },
      {
        dimension: "Success Metrics",
        strong:
          "Primary: weekly active users of the Credit Score feature within 90 days of launch, targeting 30% of eligible users. Secondary: conversion rate from Credit Score screen to Revolut credit product pages. Guardrail: overall app session frequency must not decrease (credit score monitoring should add a reason to open the app, not replace other habits).",
        weak: "Uses sign-up rate or downloads as the success metric, which do not capture whether the feature is actually being used or whether it is driving the intended behaviour.",
      },
    ],
    modelAnswer: `
              <h3>1. Evaluation Framework</h3>
              <p>I would evaluate each feature across five criteria: strategic fit with Revolut's super-app vision, user reach and engagement frequency, revenue or retention impact, defensibility, and implementation risk.</p>

              <h3>2. Feature Evaluation</h3>
              <p><strong>Savings Vaults 2.0:</strong> Good for existing users who already use vaults, strengthens the savings habit loop. But it is an improvement to an existing feature rather than a new capability. It does not attract new users or open a new revenue stream. Medium impact, low risk.</p>

              <p><strong>Shared Expenses:</strong> High virality potential. When one Revolut user invites five friends to split a bill, non-Revolut users get exposed to the product. But Splitwise has strong network effects and a loyal user base. Building a competing product from scratch in a category where the incumbent has years of trust is a high-risk bet. It would also require significant product investment to match Splitwise's feature depth. High potential, high risk.</p>

              <p><strong>Credit Score Monitoring:</strong> In most European markets, users have almost no visibility into their credit score. Bringing this into Revolut creates a weekly or monthly habit (users check their score and its changes), builds trust in the financial health category, and creates a natural upsell path to Revolut's own credit and loan products. It requires a data partnership with credit bureaus rather than a complex product build. Low implementation risk, high strategic value.</p>

              <h3>3. Decision: Credit Score Monitoring</h3>
              <ul>
                <li>It solves a real, frequent user need (understanding financial health) where no competitor inside Revolut's app currently exists.</li>
                <li>It drives weekly engagement rather than one-off use.</li>
                <li>It creates a direct path to Revolut's premium subscription tiers and credit products.</li>
                <li>It is the lowest implementation risk of the three: the main dependency is a credit bureau API, not a complex new product category.</li>
              </ul>

              <h3>4. Risks and Mitigation</h3>
              <ul>
                <li><strong>Data partnership risk:</strong> credit bureau integrations can be slow. Mitigate by starting with one bureau and building the product to be bureau-agnostic so we can add more over time.</li>
                <li><strong>Accuracy risk:</strong> a wrong credit score damages user trust significantly in a financial context. Mitigate by always showing the bureau source, a last-updated date, and a clear disclaimer that this is informational.</li>
                <li><strong>Engagement drop-off:</strong> users check once and forget. Mitigate by adding monthly score change notifications and personalised tips to improve the score, creating a reason to return each month.</li>
              </ul>

              <h3>5. Success Metrics</h3>
              <p><strong>Primary:</strong> 30% of eligible users actively using the Credit Score feature within 90 days of launch (defined as opening the feature at least once per month). This is an illustrative hypothesis. The actual target should be calibrated against comparable feature adoption rates within Revolut.</p>
              <p><strong>Secondary:</strong> conversion rate from the Credit Score screen to Revolut credit product pages.</p>
              <p><strong>Guardrail:</strong> overall app session frequency must not decrease. Credit Score Monitoring should add a reason to open the app, not replace other habits.</p>
            `,
  },
};
