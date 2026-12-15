export default {
  id: "product-strategy",
  title: "Product Strategy Fundamentals",
  duration: "4 min read",
  lesson: {
    title: "What Is Product Strategy and How Do You Write One?",
    content: `
              <p>Product strategy answers three questions: <strong>Where are we going? Why does it matter? How will we get there?</strong> A strategy isn't a roadmap (that's tactics), it's the logic behind why you're making the choices you're making.</p>

              <h3>The Three Levels of Strategy</h3>
              <p><strong>Company strategy:</strong> What market does the company operate in? What is its competitive advantage? (e.g., Amazon's strategy: be the lowest-cost, fastest-delivery marketplace by owning logistics infrastructure)</p>
              <p><strong>Product strategy:</strong> What is the product's role in achieving company goals? Which users does it serve? What are the top 3-5 bets the product is making? (e.g., Spotify's product strategy: own audio, not just music, expand into podcasts and audiobooks to reduce dependency on record labels)</p>
              <p><strong>Roadmap:</strong> What specific things are you building this quarter to execute on the product strategy? This is tactical.</p>

              <h3>The "Good Strategy / Bad Strategy" Framework (Richard Rumelt)</h3>
              <p>Richard Rumelt's book Good Strategy Bad Strategy identifies a common mistake: people confuse goals with strategy. "We will grow to $100M by 2025" is not a strategy. It's a goal.</p>
              <p>Good strategy has three elements (the "kernel"):</p>
              <ul>
                <li><strong>Diagnosis:</strong> What is the challenge we face? Where is the real constraint? (e.g., "Our churn rate is high because users don't complete setup")</li>
                <li><strong>Guiding policy:</strong> What is our overall approach to addressing that challenge? (e.g., "We will reduce time-to-value by removing steps from onboarding")</li>
                <li><strong>Coherent actions:</strong> What specific steps follow from that policy? (e.g., "We will remove the address verification step, pre-fill defaults from social login, and add interactive onboarding tips")</li>
              </ul>

              <h3>Moats and Defensibility</h3>
              <p>A product strategy should answer: "Why won't a well-funded competitor copy this?" The answer is your moat. Common product moats:</p>
              <ul>
                <li><strong>Network effects:</strong> The product gets more valuable as more people use it (LinkedIn, WhatsApp)</li>
                <li><strong>Data advantage:</strong> The product gets smarter with use (Spotify's recommendations, Google Search)</li>
                <li><strong>Switching costs:</strong> Users have invested enough that leaving is painful (Salesforce, Slack integrations)</li>
                <li><strong>Brand:</strong> Trust and recognition that's hard to replicate (Apple)</li>
              </ul>

              <h3>Strategy vs. Roadmap Trap</h3>
              <p>Many companies confuse a list of features (a roadmap) with a strategy. A strategy explains <em>why</em> you're making these bets and what you're choosing NOT to do. The "won't do" is just as important as the "will do." A strategy that tries to do everything is no strategy at all.</p>
            `,
  },
  quiz: [
    {
      question:
        "A small invoicing tool loses freelancers because irregular billing takes too much setup. Which guiding policy addresses that diagnosis?",
      options: [
        {
          text: "Ship invoice templates and reminders next quarter",
          feedback:
            "This lists deliverables before establishing a rule for choosing them.",
        },
        {
          text: "Make variable billing easy for freelancers first",
          feedback:
            "This selects a customer and problem that can guide future choices.",
        },
        {
          text: "Cut freelancer churn by half over the next year",
          feedback:
            "This sets a target without choosing how the product will compete.",
        },
        {
          text: "Expand into payroll for larger finance teams",
          feedback:
            "A new segment leaves the diagnosed freelancer problem untouched.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A local marketplace grows more useful to buyers as more sellers join, which attracts more sellers. What makes this advantage durable?",
      options: [
        {
          text: "Buyers face a high cost to transfer their purchase history",
          feedback:
            "Switching costs require evidence that leaving is costly for an individual.",
        },
        {
          text: "Sellers trust the marketplace’s established reputation",
          feedback:
            "Brand can help, but trust does not explain the two-way increase in participation.",
        },
        {
          text: "More buyers attract sellers who attract yet more buyers",
          feedback:
            "This feedback loop makes it harder for an empty rival marketplace to compete.",
        },
        {
          text: "Higher order volume lowers payment processing fees",
          feedback:
            "That would be a scale economy. The scenario describes growing value to participants.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "A team promises the fastest setup for independent shops. Which roadmap choice best reinforces that promise?",
      options: [
        {
          text: "Add advanced analytics for shops with a year of sales",
          feedback: "Analytics helps established shops after the setup stage.",
        },
        {
          text: "Import existing product lists from shop spreadsheets",
          feedback:
            "Reusing existing data removes a major setup task for the target shops.",
        },
        {
          text: "Build approval workflows for multi-location retailers",
          feedback:
            "That serves larger organizations and adds complexity for independent shops.",
        },
        {
          text: "Launch a rewards program for frequent shoppers",
          feedback:
            "Rewards may increase repeat purchases but do little to speed up setup.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A rival launches a cheaper plan. Your customers say reliability drives renewals. Which evidence would most justify matching the price?",
      options: [
        {
          text: "Customers switch over price despite equal reliability",
          feedback:
            "This isolates price as the reason customers switch when reliability is similar.",
        },
        {
          text: "The rival’s pricing page receives more traffic",
          feedback:
            "Visits reveal interest without showing why paying customers leave.",
        },
        {
          text: "The rival adds more features to its cheapest tier",
          feedback:
            "Feature count alone says little about what your customers value.",
        },
        {
          text: "Several prospects ask sales for a larger discount",
          feedback:
            "Negotiating requests do not establish that price determines the purchase.",
        },
      ],
      correct: 0,
    },
    {
      question:
        "A scheduling app serves clinics and salons. It chooses clinics because missed visits are costly. Which choice makes that strategy credible with a fixed budget?",
      options: [
        {
          text: "Publish a roadmap listing every requested integration",
          feedback:
            "A comprehensive list avoids choosing which work to decline.",
        },
        {
          text: "Set an ambitious growth target for the clinic segment",
          feedback:
            "A target names the destination but leaves resource choices unresolved.",
        },
        {
          text: "Split development evenly to protect both customer groups",
          feedback:
            "Equal allocation weakens the stated priority under a fixed budget.",
        },
        {
          text: "Fund clinic reminders and postpone salon campaigns",
          feedback:
            "The resource trade-off commits the team to the chosen segment and problem.",
        },
      ],
      correct: 3,
    },
  ],
  resources: [
    {
      title: "Good Strategy Bad Strategy (Richard Rumelt)",
      url: "https://www.amazon.com/Good-Strategy-Bad-Difference-Matters/dp/0307886239",
      description:
        "The most important book on strategy for PMs. Rumelt's kernel framework changes how you'll think about product decisions.",
    },
    {
      title: "Stratechery by Ben Thompson",
      url: "https://stratechery.com",
      description:
        "Weekly essays on tech company strategy, arguably the best public source for product strategy thinking in tech.",
    },
    {
      title: "Stratechery: The Aggregation Theory (Ben Thompson)",
      url: "https://stratechery.com/2015/aggregation-theory/",
      description:
        "Ben Thompson's foundational free essay on how internet companies build strategic moats, essential product strategy reading.",
    },
  ],
};
