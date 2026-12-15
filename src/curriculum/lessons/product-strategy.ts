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
        "A product team's strategy statement reads: 'We will grow to $50M ARR by Q4 next year.' What is wrong with this?",
      options: [
        "The target is too ambitious for a single year",
        "ARR is a lagging metric that shouldn't appear in product strategy",
        "This is a goal, not a strategy, it states where you want to go but not how or why",
        "Strategies should be set for 3-5 year horizons, not 12 months",
      ],
      correct: 2,
      explanation:
        "Rumelt's key insight: strategy is the logic of how you'll win, not just where you want to end up. '$50M ARR' is a financial target. A strategy would say: 'Given that SMB customers churn due to poor onboarding, we'll invest in high-touch activation to reduce churn by 20% and expand via account expansion.'",
    },
    {
      question:
        "Spotify's decision to expand into podcasts and audiobooks is best described as:",
      options: [
        "A tactical product decision to add new content types",
        "A response to Apple Podcasts' market dominance",
        "A way to improve Spotify's North Star metric of time spent listening",
        "A strategic move to reduce dependence on record labels and own a broader audio platform",
      ],
      correct: 3,
      explanation:
        "This is a strategic move, not just a feature add. Spotify was heavily dependent on the major record labels for licensing. By expanding to podcasts (which they can own the distribution of) and audiobooks, they diversified their content moat and reduced leverage the labels had over them.",
    },
    {
      question: "LinkedIn's primary competitive moat is best described as:",
      options: [
        "Its user interface and design quality",
        "Network effects, the value of LinkedIn grows as more professionals join, making the data and connections increasingly irreplaceable",
        "Its brand recognition among job seekers",
        "Its recommendation algorithm for job matching",
      ],
      correct: 1,
      explanation:
        "LinkedIn's moat is its professional network, 900M+ profiles connected to their work history, skills, and professional relationships. No competitor can replicate this without getting professionals to add their entire career history again, which they won't do if everyone is already on LinkedIn.",
    },
    {
      question:
        "In Rumelt's strategy kernel, the 'Guiding Policy' element refers to:",
      options: [
        "The overall approach or logic for addressing the diagnosed challenge",
        "The specific actions the team will take this quarter",
        "The company's mission statement and values",
        "The compliance and legal policies that govern product decisions",
      ],
      correct: 0,
      explanation:
        "The guiding policy is the bridge between diagnosis (what's the problem?) and coherent actions (what do we do?). It's the 'bet', the broad approach the team is committing to. Example: 'We will win by being the cheapest option' or 'We will win by being the best for power users, not beginners.'",
    },
    {
      question:
        "A PM says: 'Our product strategy is to build great features for all user types, enterprise, SMB, and consumers, with the best UX in the market.' What is the strategic problem here?",
      options: [
        "The strategy is too expensive to execute",
        "Consumer and enterprise products need separate strategies",
        "UX should not be part of a product strategy",
        "It tries to do everything, which means it makes no hard choices and offers no real direction",
      ],
      correct: 3,
      explanation:
        "A strategy that tries to serve everyone equally, in every segment, with no focus, is actually no strategy, it's just a list of aspirations. Real strategy means choosing what you will NOT do. Trying to win with enterprise, SMB, and consumers simultaneously usually results in a mediocre product for all three.",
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
