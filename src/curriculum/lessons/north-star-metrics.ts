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
        "A tutoring marketplace wants one weekly measure of students actually receiving instruction. Which metric fits best?",
      options: [
        {
          text: "Hours tutors make available for booking",
          feedback: "Supply matters, but available hours may go unused.",
        },
        {
          text: "Tutoring sessions booked by students",
          feedback: "Bookings include cancellations and no-shows.",
        },
        {
          text: "Students who message at least one tutor",
          feedback: "A conversation shows interest before instruction happens.",
        },
        {
          text: "Tutoring sessions completed each week",
          feedback:
            "A completed session records a delivered service for both sides of the marketplace.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A collaboration tool tracks teams completing a shared project each month. The onboarding team owns invitations. Which input can it influence most directly?",
      options: [
        {
          text: "Time from project creation to final approval",
          feedback:
            "Approval bottlenecks often lie downstream of adding collaborators.",
        },
        {
          text: "Number of projects completed per active team",
          feedback:
            "This outcome also depends on the work teams do long after onboarding.",
        },
        {
          text: "Monthly revenue from multi-seat subscriptions",
          feedback:
            "Pricing and renewals drive revenue even when invitations stay unchanged.",
        },
        {
          text: "Share of new teams with an invite accepted in week one",
          feedback:
            "Acceptance creates a collaborator and responds directly to invitation flow changes.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A learning app rewards lesson completions. Authors split each lesson into five parts and completions surge. Which replacement best captures learning?",
      options: [
        {
          text: "Learners passing a weekly mastery check",
          feedback:
            "A stable test of understanding resists changes in lesson length.",
        },
        {
          text: "Share of learners starting a second lesson",
          feedback:
            "Shorter lessons make the second start easier without proving mastery.",
        },
        {
          text: "Average lessons completed per active learner",
          feedback: "Splitting content also inflates the per-learner count.",
        },
        {
          text: "Weekly minutes spent reading lesson material",
          feedback:
            "Longer reading time can indicate difficulty or distraction.",
        },
      ],
      correct: 0,
    },
    {
      question:
        "Meal deliveries rise, but more orders arrive late. The team wants to keep delivery volume as its North Star. What should constrain growth?",
      options: [
        {
          text: "A target for weekly active delivery drivers",
          feedback:
            "Staffing helps capacity but does not measure customer experience directly.",
        },
        {
          text: "A ceiling on average restaurant prep time",
          feedback:
            "Prep time misses traffic, dispatch and other causes of late delivery.",
        },
        {
          text: "A limit on the proportion of late orders",
          feedback:
            "A rate sets a clear quality limit even as order volume changes.",
        },
        {
          text: "A minimum number of on-time orders per week",
          feedback:
            "This count can rise while the share of late orders gets worse.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "A file-sharing service wants to measure referral in AARRR. Which event most clearly marks a successful referral?",
      options: [
        {
          text: "A teammate’s invite brings in a new account",
          feedback: "A current user brought someone new into the product.",
        },
        {
          text: "An existing teammate reopens a shared folder",
          feedback:
            "A returning user signals retention within the existing team.",
        },
        {
          text: "A trial account upgrades to a paid team plan",
          feedback:
            "An upgrade is a revenue event, even when collaboration influenced it.",
        },
        {
          text: "A new user uploads a first shared document",
          feedback:
            "This signals activation without identifying how the user arrived.",
        },
      ],
      correct: 0,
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
