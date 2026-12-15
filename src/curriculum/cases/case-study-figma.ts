export default {
  id: "case-study-figma",
  title: "Case Study: Figma Plugin Ecosystem Quality",
  duration: "20–25 min",
  isCaseStudy: true,
  brand: "Figma",
  name: "Improving plugin quality",
  skill: "Strategy",
  logo: "figma",
  color: "#932dfa",
  position: 7,
  category: "Work & Productivity",
  scenario: {
    title: "Figma: Growing a Plugin Ecosystem Without Losing Product Quality",
    context: `Figma is a collaborative design platform with an ecosystem of third-party plugins that extend its functionality. Assume the following illustrative, hypothetical situation for this exercise: plugin submissions have doubled over the past year, plugin discovery is becoming difficult as the catalogue grows, users increasingly report outdated plugins, unreliable performance, and unclear permission requests, and developers argue that stricter reviews and approval requirements could discourage innovation. Leadership wants to accelerate ecosystem growth while maintaining trust in the core design experience. You are the PM responsible for Figma's plugin ecosystem. You have one quarter to improve ecosystem quality without materially slowing developer participation.`,
    prompt: `In your answer, address the following:
1. How would you define a healthy plugin ecosystem for users, developers, and the platform?
2. What data would you gather to identify the most important quality and discovery problems?
3. Evaluate three possible initiatives to improve the ecosystem, including their trade-offs.
4. Which initiative would you prioritise for the next quarter, and how would you scope its MVP?
5. What metrics would you use to evaluate ecosystem health and developer experience?`,
    rubric: [
      {
        dimension: "Ecosystem Framing",
        strong:
          "Identifies incentives and needs of users, plugin developers, and the platform, and recognises plugin count alone is a weak measure of ecosystem success.",
        weak: "Focuses only on the number of available plugins or treats developers as a single undifferentiated group.",
      },
      {
        dimension: "Quality Investigation",
        strong:
          "Evaluates adoption, retention, crash and failure rates, support complaints, permission concerns, discovery-to-install conversion, and developer submission-to-approval time.",
        weak: "Assumes more review requirements automatically improve quality without diagnosing the underlying problem.",
      },
      {
        dimension: "Strategic Options",
        strong:
          "Compares discovery improvements, quality signals, risk-based governance, and developer tooling. Separates discovery problems from quality and security problems.",
        weak: "Recommends only tighter approval processes, or conflates discovery, quality, and security into one lever.",
      },
      {
        dimension: "Prioritisation and MVP",
        strong:
          "Selects an evidence-based intervention, defines a small initial scope (for example, trust signals shown on a subset of plugins), and considers the impact on smaller developers.",
        weak: "Proposes rebuilding the marketplace without a testable hypothesis or an MVP that can be delivered within one quarter.",
      },
      {
        dimension: "Ecosystem Metrics",
        strong:
          "Measures trusted adoption (installations that lead to meaningful repeat usage without trust incidents), reliability, developer participation, and marketplace efficiency. Guardrails cover developer approval time and false-positive enforcement.",
        weak: "Measures success only through submission growth or raw install counts.",
      },
    ],
    modelAnswer: `
              <p><em>Illustrative PM reasoning. A well-argued alternative that addresses the underlying problem with evidence and trade-offs is also acceptable.</em></p>

              <h3>1. Define Ecosystem Health</h3>
              <p>A healthy ecosystem creates value for three stakeholders. <strong>Users</strong> can find useful, reliable plugins that respect their data. <strong>Developers</strong> can build, publish, and improve plugins without unnecessary friction. <strong>Figma</strong> benefits from a platform that becomes more useful without undermining its core product experience.</p>
              <p>Plugin count alone is a weak measure of ecosystem success.</p>

              <h3>2. Diagnose the Issues</h3>
              <ul>
                <li>Plugin discovery-to-install conversion.</li>
                <li>Active usage and repeat usage by plugin category.</li>
                <li>Crash and failure rates.</li>
                <li>Frequency of plugin updates.</li>
                <li>Complaints and permission-related concerns.</li>
                <li>Developer submission-to-approval time.</li>
                <li>Developer abandonment during publishing.</li>
              </ul>
              <p>I would separate discovery problems from quality and security problems rather than assuming a single solution addresses all three.</p>

              <h3>3. Evaluate Strategic Initiatives</h3>
              <p><strong>Option A: Trust and quality signals.</strong> Display verified information about update recency, permissions, and reliability. <em>Benefit:</em> users make better-informed decisions. <em>Risk:</em> simplified quality labels may unfairly penalise new plugins.</p>
              <p><strong>Option B: Risk-based plugin reviews.</strong> Require stronger review for plugins with sensitive permissions or elevated risk. <em>Benefit:</em> protects users while avoiding universal review overhead. <em>Risk:</em> inconsistent classification and longer approval times for some developers.</p>
              <p><strong>Option C: Improved discovery and recommendations.</strong> Help users find relevant plugins based on their workflows. <em>Benefit:</em> greater value from the existing catalogue. <em>Risk:</em> recommendations may disproportionately favour established developers.</p>

              <h3>4. Prioritise and Scope</h3>
              <p>I would begin by assessing which issue creates the greatest measurable harm. If reliability and unclear permissions are major drivers of dissatisfaction, I would prioritise <strong>trust and quality signals</strong>, supported by a targeted verification process.</p>
              <p>The MVP would show permission disclosures, last update date, and a limited reliability indicator for a subset of plugins. I would test whether these signals improve successful plugin adoption without unfairly reducing discovery of smaller developers. Plugins presenting serious security risks should be handled through existing security controls, independently of the experiment.</p>

              <h3>5. Define Success</h3>
              <p><strong>Primary metric:</strong> percentage of plugin installations that lead to meaningful repeat usage without a reliability or trust incident.</p>
              <p><strong>Secondary metrics:</strong> discovery-to-install conversion, plugin retention, reported issues, and successful developer publications.</p>
              <p><strong>Guardrails:</strong> developer approval time, developer retention, discoverability of new plugins, and false-positive enforcement actions.</p>
              <p><strong>Key learning:</strong> platform strategy is about balancing ecosystem growth, developer incentives, governance, and user trust.</p>
            `,
  },
};
