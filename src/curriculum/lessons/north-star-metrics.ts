export default {
  id: "north-star-metrics",
  title: "North Star Metrics",
  duration: "3 min read",
  lesson: {
    title: "Finding the One Metric That Captures Everything",
    content: `
              <p>A North Star Metric (NSM) is the single number that best captures whether your product is delivering value to users. It's not your revenue number (that's a lagging indicator), it's the metric that, if it goes up, you're confident both users and the business are winning.</p>

              <h3>What Makes a Good North Star Metric?</h3>
              <p>A strong NSM has three properties:</p>
              <ul>
                <li><strong>It reflects user value</strong>, it measures whether users are actually getting something out of your product</li>
                <li><strong>It predicts long-term revenue</strong>, if this number grows, revenue will follow</li>
                <li><strong>It can be influenced by your team</strong>, your features and decisions can move it</li>
              </ul>

              <h3>Famous North Star Metrics</h3>
              <p><strong>Airbnb:</strong> Nights booked, captures both host and guest value in one number</p>
              <p><strong>Spotify:</strong> Time spent listening, the more you listen, the more value you're getting</p>
              <p><strong>Slack:</strong> Messages sent by org per day, signals active team collaboration</p>
              <p><strong>Facebook:</strong> Daily Active Users, measures whether users are returning (debated, but widely cited)</p>
              <p><strong>Duolingo:</strong> Lessons completed per learner per week, closer to actual learning value than raw DAU</p>
              <p><strong>Uber:</strong> Trips per day, captures both rider and driver value simultaneously</p>

              <h3>NSM vs. Input Metrics</h3>
              <p>The NSM lives at the top. Below it are "input metrics", the levers your team can actually pull. If your NSM is "nights booked," your inputs might be: search-to-booking conversion rate, listing quality score, and pricing competitiveness. Input metrics are what teams optimize daily; the NSM is what you track monthly to see if everything is working.</p>

              <h3>AARRR (Pirate Metrics)</h3>
              <p>AARRR maps the user lifecycle as a funnel. Use it to find which stage is leaking, then pick input metrics for that stage.</p>
              <ul>
                <li><strong>A</strong>cquisition, how users find you</li>
                <li><strong>A</strong>ctivation, first experience of value</li>
                <li><strong>R</strong>etention, do they come back?</li>
                <li><strong>R</strong>eferral, do they tell others?</li>
                <li><strong>R</strong>evenue, do you make money?</li>
              </ul>

              <h3>Common Mistakes</h3>
              <p><strong>Mistake 1: Choosing revenue as your NSM.</strong> Revenue is a business outcome, not a user value signal. It lags behind what's actually happening in your product.</p>
              <p><strong>Mistake 2: Choosing an activity metric over a value metric.</strong> "Users who logged in today" is activity. "Users who completed a workout today" is value. The second tells you much more.</p>
              <p><strong>Mistake 3: Too many metrics called 'North Star.'</strong> If you have five North Stars, you have none. One metric, aligned across the company.</p>
            `,
  },
  quiz: [
    {
      question:
        "Why is 'Monthly Revenue' generally a poor choice for a North Star Metric?",
      options: [
        "It's too difficult to track accurately across different currencies",
        "Revenue metrics should be tracked weekly, not monthly",
        "It's a lagging business outcome, it doesn't directly measure whether users are getting value",
        "It combines too many product lines into a single number",
      ],
      correct: 2,
      explanation:
        "Revenue is a consequence of user value, not the value itself. A company can grow revenue short-term through pricing changes or discounts while its product actually gets worse. NSMs should measure user value that predicts long-term revenue health.",
    },
    {
      question:
        "Slack's North Star Metric is 'messages sent per active organization per day.' Why is this a strong NSM?",
      options: [
        "It measures actual team collaboration behavior, which directly reflects Slack's core value proposition",
        "It's easy to manipulate and shows growth quickly",
        "It's the metric investors care about most during fundraising",
        "It's aligned with how email metrics are tracked, making it easier to benchmark",
      ],
      correct: 0,
      explanation:
        "Slack's value is team communication. If teams are sending messages daily, they're actively collaborating, that's genuine product value. This metric also predicts retention (active teams keep paying) and is directly influenced by product improvements.",
    },
    {
      question:
        "A PM at a recipe app has two candidate NSMs: (A) 'recipes viewed per week' and (B) 'recipes cooked per week.' Which is better and why?",
      options: [
        "'Recipes viewed' is better — it's easier to track and includes more user touchpoints",
        "'Recipes viewed' is better — viewing more recipes signals stronger intent to cook",
        "Both are equally valid as co-North Star metrics",
        "'Recipes cooked' is better — it measures actual value delivery (cooking a meal), not just browsing",
      ],
      correct: 3,
      explanation:
        "'Recipes cooked' is the actual value the app delivers, helping people cook meals. 'Recipes viewed' is a proxy that could include aimless browsing. NSMs should measure value delivered, not just activity. The gap between viewed and cooked would also reveal activation problems.",
    },
    {
      question: "In the AARRR framework, the 'Activation' stage refers to:",
      options: [
        "The moment a new user first hears about your product",
        "The first time a user experiences the core value of your product",
        "When a user upgrades from free to paid",
        "The moment a user refers a friend",
      ],
      correct: 1,
      explanation:
        "Activation is about the 'aha moment', when a new user first experiences why your product is valuable. For Dropbox, it's when you sync your first file across devices. For Twitter, it was following 30 people in your first week. Poor activation is why many apps have great downloads but poor retention.",
    },
    {
      question:
        "What is the relationship between a North Star Metric and input metrics?",
      options: [
        "They are the same thing, input metrics is just another term for NSM",
        "Input metrics measure user acquisition; the NSM measures long-term retention",
        "The NSM is the top-level outcome; input metrics are the specific levers teams optimize to move it",
        "Input metrics are only used during growth phases; NSMs are used during maturity",
      ],
      correct: 2,
      explanation:
        "The NSM is the company-wide measure of value. Input metrics are the specific, actionable levers below it, like search conversion rate, onboarding completion, or feature adoption, that teams work on daily. Moving the inputs should move the NSM.",
    },
  ],
  resources: [
    {
      title: "Amplitude North Star Playbook",
      url: "https://amplitude.com/north-star",
      description:
        "The definitive free guide to North Star Metrics, with worksheets and real company examples.",
    },
    {
      title: "Brian Balfour: North Star Metric",
      url: "https://brianbalfour.com/essays/north-star-metric",
      description:
        "Brian Balfour's deep dive into how to find the right metric for your company.",
    },
    {
      title: "Amplitude: Every Product Needs a North Star Metric",
      url: "https://amplitude.com/blog/product-north-star-metric",
      description:
        "Amplitude's blog post on how to define your North Star Metric, free, practical, with real company examples.",
    },
  ],
};
