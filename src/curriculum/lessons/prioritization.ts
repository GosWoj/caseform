export default {
  id: "prioritization",
  title: "Prioritization Frameworks",
  duration: "3 min read",
  lesson: {
    title: "How PMs Decide What to Build Next",
    content: `
              <p>Prioritization is arguably the hardest PM skill. Every team has more ideas than time, and every stakeholder is convinced their request is the most important. Frameworks give you a defensible, structured way to make decisions, and to explain them.</p>

              <h3>1. RICE Scoring</h3>
              <p>RICE is a quantitative framework developed at Intercom. Score each feature on four dimensions:</p>
              <ul>
                <li><strong>R</strong>each, how many users will this affect per period? (e.g., 2,000 users/month)</li>
                <li><strong>I</strong>mpact, how much will it improve each user's experience? (0.25 = minimal, 0.5 = low, 1 = medium, 2 = high, 3 = massive)</li>
                <li><strong>C</strong>onfidence, how sure are you? (80% = medium, 100% = high, 50% = low)</li>
                <li><strong>E</strong>ffort, how many person-months will it take?</li>
              </ul>
              <p><strong>RICE Score = (Reach × Impact × Confidence) / Effort</strong></p>
              <p>Example: A feature affecting 5,000 users/month, medium impact (1), 80% confidence, taking 2 months: RICE = (5,000 × 1 × 0.8) / 2 = 2,000</p>

              <h3>2. HEART Framework (Google)</h3>
              <p>HEART is a qualitative framework for evaluating UX quality, good for understanding the "why" behind prioritization:</p>
              <ul>
                <li><strong>H</strong>appiness, user satisfaction, NPS</li>
                <li><strong>E</strong>ngagement, depth of interaction</li>
                <li><strong>A</strong>doption, new users using the feature</li>
                <li><strong>R</strong>etention, users returning over time</li>
                <li><strong>T</strong>ask Success, users completing key actions</li>
              </ul>
              <p>HEART is most useful when defining what to measure, not just what to build.</p>

              <h3>3. MoSCoW Method</h3>
              <p>A simple framework for sprint or release planning:</p>
              <ul>
                <li><strong>M</strong>ust Have, essential for launch</li>
                <li><strong>S</strong>hould Have, important but not critical</li>
                <li><strong>C</strong>ould Have, nice-to-have if time allows</li>
                <li><strong>W</strong>on't Have (this time), explicitly deferred</li>
              </ul>
              <p>The most important category is "Won't Have", it forces explicit decisions about what you're NOT doing, which prevents scope creep.</p>

              <h3>4. The 2×2 Impact/Effort Matrix</h3>
              <p>Plot features on a 2×2 grid: high/low impact on Y-axis, high/low effort on X-axis.</p>
              <ul>
                <li><strong>High impact, low effort</strong> → Quick wins, do these first</li>
                <li><strong>High impact, high effort</strong> → Big bets, plan these carefully</li>
                <li><strong>Low impact, low effort</strong> → Fill-ins, do when nothing else is urgent</li>
                <li><strong>Low impact, high effort</strong> → Avoid, rarely worth it</li>
              </ul>

              <h3>When to Use What</h3>
              <p>Use <strong>RICE</strong> when you have quantitative data and need to justify ranking to stakeholders. Use <strong>MoSCoW</strong> for sprint planning and release scoping. Use <strong>HEART</strong> when defining success metrics for a feature. Use <strong>2×2</strong> for quick team alignment during brainstorms.</p>
            `,
  },
  quiz: [
    {
      question:
        "Feature A has: Reach=1,000/month, Impact=2, Confidence=80%, Effort=1 month. Feature B has: Reach=500/month, Impact=3, Confidence=100%, Effort=2 months. Which has a higher RICE score?",
      options: [
        "Feature A: RICE = 1,600; Feature B: RICE = 750. Feature A wins",
        "Feature B wins — higher impact (3) and full confidence outweigh Feature A's larger reach",
        "Feature B: RICE = 1,500; Feature A: RICE = 1,600. Feature A wins by a slim margin",
        "Both are equal when rounded to the nearest hundred",
      ],
      correct: 0,
      explanation:
        "Feature A: (1,000 × 2 × 0.8) / 1 = 1,600. Feature B: (500 × 3 × 1.0) / 2 = 750. Feature A wins despite lower individual impact because it reaches more people and requires less effort. RICE is about expected value per unit of investment.",
    },
    {
      question:
        "A stakeholder insists that a niche feature should be 'Must Have' in MoSCoW because it's important to one key client. What should a PM do?",
      options: [
        "Agree, customer requests should always be Must Have",
        "Accept it as Must Have but add extra time to the sprint",
        "Push back by asking whether this is truly essential for the product to function or for broader user value",
        "Escalate to the CEO to decide",
      ],
      correct: 2,
      explanation:
        "'Must Have' should mean 'the product cannot launch or function without this', not 'this is important to someone.' A niche request from one client is typically a Should Have or Could Have. MoSCoW only works if Must Haves are kept to a genuine minimum.",
    },
    {
      question:
        "A team uses a 2×2 Impact/Effort matrix and identifies a 'low impact, low effort' feature. What should they do?",
      options: [
        "Build it immediately, low effort means low risk",
        "Discard it entirely, low impact work should never be done",
        "Move it to 'Must Have' since it won't take long",
        "Make it a stretch goal, do it if bandwidth allows, but don't prioritize it",
      ],
      correct: 3,
      explanation:
        "Low impact, low effort features are 'fill-ins', fine to build when there's truly nothing more important, but they shouldn't displace high-impact work. They're not worth zero, but they shouldn't be prioritized over quick wins or big bets.",
    },
    {
      question: "What is the primary weakness of the RICE scoring framework?",
      options: [
        "It requires too much engineering input to calculate",
        "The inputs (especially Impact and Confidence) are subjective estimates that can be gamed",
        "It doesn't account for revenue potential",
        "It can only be used for features affecting more than 1,000 users",
      ],
      correct: 1,
      explanation:
        "RICE's power is also its weakness: the numbers feel precise, but Impact and Confidence are subjective estimates. Teams can unconsciously inflate scores for features they're already excited about. RICE should be treated as a decision-aid, not a decision-maker.",
    },
    {
      question: "The HEART framework's 'Task Success' dimension measures:",
      options: [
        "The efficiency, effectiveness, and error rate of users completing key tasks",
        "Whether users complete onboarding within 24 hours",
        "How many tasks are completed per session",
        "Whether users successfully refer friends after completing a task",
      ],
      correct: 0,
      explanation:
        "Task Success measures usability: can users actually complete the tasks your product is designed for? Metrics include completion rate, time-on-task, and error rate. A task that most users fail or struggle with signals a UX problem regardless of other HEART dimensions.",
    },
  ],
  resources: [
    {
      title: "Intercom: Introducing RICE Scoring",
      url: "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
      description:
        "The original RICE framework post from Intercom's product team, clear and practical.",
    },
    {
      title: "Google HEART Framework",
      url: "https://research.google/pubs/pub36299/",
      description:
        "Google's research paper introducing HEART, the standard for UX quality measurement.",
    },
    {
      title: "Reforge: Prioritization in Practice",
      url: "https://www.reforge.com/blog/prioritization-frameworks",
      description:
        "Reforge's analysis of when to use different prioritization frameworks, with real startup examples.",
    },
  ],
};
