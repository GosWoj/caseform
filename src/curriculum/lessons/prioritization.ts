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
        "Two projects have equal impact per user. A reaches 600 people at 50% confidence for two person-months. B reaches 400 at 90% for three. What does RICE favor?",
      options: [
        {
          text: "A because its raw reach is 50% larger than B’s",
          feedback:
            "Reach alone ignores both uncertainty and the cost of delivery.",
        },
        {
          text: "B because its higher confidence outweighs the smaller audience",
          feedback:
            "Confidence offsets the reach gap before accounting for B’s higher effort.",
        },
        {
          text: "B because its weighted reach is 360 versus 300",
          feedback:
            "This correctly adjusts for confidence but leaves effort out of the comparison.",
        },
        {
          text: "A leads with 150 weighted users per person-month versus 120 for B",
          feedback:
            "Multiply reach by confidence and divide by effort. Equal impact cancels out.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A low-reach export fix is required for a signed launch commitment. A popular search upgrade scores higher on RICE. Missing the commitment blocks launch. What should you do?",
      options: [
        {
          text: "Deliver search first and revisit export after launch",
          feedback:
            "That plan assumes launch can happen without the required fix.",
        },
        {
          text: "Increase the export reach estimate until it ranks first",
          feedback:
            "Changing the inputs hides the real reason for the decision.",
        },
        {
          text: "Reserve time for the fix, then rank other projects",
          feedback:
            "A binding launch condition limits which plans are feasible.",
        },
        {
          text: "Split capacity evenly between search and export",
          feedback:
            "Equal allocation gives no assurance the blocking fix will finish on time.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "A team uses HEART to assess whether users can recover a forgotten password. Which measure best captures task success?",
      options: [
        {
          text: "Satisfaction with the wording of the reset email",
          feedback:
            "This measures sentiment about the email rather than recovery completion.",
        },
        {
          text: "Share of resets ending in a successful login",
          feedback: "This follows the user through the actual recovery goal.",
        },
        {
          text: "Average number of reset requests per user",
          feedback:
            "Repeated attempts may signal friction, so more requests are ambiguous.",
        },
        {
          text: "Share of users opening the reset email",
          feedback:
            "Opening a message is only one step in the recovery process.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A client needs monthly reports. An automated scheduler saves hours, but staff can send reports manually for the first release. The benefit is important. Where does scheduling fit in MoSCoW?",
      options: [
        {
          text: "Must have because reports are part of the agreement",
          feedback:
            "The agreement requires reports. It does not specify automated delivery.",
        },
        {
          text: "Should have because a workable fallback exists",
          feedback:
            "The feature matters, yet the manual route lets the release meet its goal.",
        },
        {
          text: "Won’t have because the first release has a manual process",
          feedback:
            "A fallback does not mean the team has agreed to exclude automation from scope.",
        },
        {
          text: "Could have because staff can cover the task",
          feedback:
            "A fallback reduces urgency, but the stated time savings make this more than a minor convenience.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "A promising feature sits in the high-impact, high-effort quadrant. Its impact depends on one untested assumption. What should you fund first?",
      options: [
        {
          text: "A full build to capture the projected upside",
          feedback:
            "The estimate rests on a premise that could invalidate the investment.",
        },
        {
          text: "A detailed engineering estimate for the entire project",
          feedback:
            "Cost precision adds little when customer demand is the main uncertainty.",
        },
        {
          text: "A small pilot that tests the critical assumption",
          feedback:
            "The pilot buys evidence before the team commits significant capacity.",
        },
        {
          text: "A cheaper feature with a more certain but small return",
          feedback:
            "That secures a quick win but leaves the larger opportunity unexamined.",
        },
      ],
      correct: 2,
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
