export default {
  id: "case-study-slack",
  title: "Case Study: Slack Workspaces That Never Become Teams",
  duration: "20–25 min",
  isCaseStudy: true,
  brand: "Slack",
  name: "Turning workspaces into teams",
  skill: "Growth",
  logo: "slack",
  color: "#571b52",
  position: 6,
  category: "Work & Productivity",
  scenario: {
    title: "Slack: Workspaces That Never Become Teams",
    context: `Slack is a workplace communication platform that helps teams exchange messages and collaborate. Assume the following illustrative, hypothetical analytics for this exercise: 10,000 new workspaces are created each month, 65% of workspace creators invite at least one teammate within seven days, but only 20% of new workspaces reach meaningful collaboration within 30 days. Workspaces that achieve meaningful collaboration show significantly stronger long-term retention. For this exercise, meaningful collaboration means at least three members exchanging messages across two separate days within their first 30 days. You are the PM responsible for new-workspace activation. Leadership wants to improve the 30-day collaboration rate without introducing unnecessary onboarding complexity.`,
    prompt: `In your answer, address the following:
1. How would you distinguish a successful workspace signup from successful team activation?
2. What data and qualitative research would you use to identify the largest activation barriers?
3. Propose three distinct product interventions and explain the user value and risks of each.
4. Which intervention would you prioritise, and what would its minimum viable experiment look like?
5. How would you measure success, including guardrail metrics?`,
    rubric: [
      {
        dimension: "Activation Framing",
        strong:
          "Distinguishes workspace creation, invitations, teammate onboarding, and repeated collaboration. Treats the workspace (not the individual) as the primary unit of analysis because Slack's value depends on multiple people participating.",
        weak: "Treats new workspace creation as activation, or ignores that Slack's value is multi-user by nature.",
      },
      {
        dimension: "Investigation",
        strong:
          "Would analyse invitation acceptance rates, first shared conversations, workspace size distribution, and differences between activating and abandoning workspaces. Would interview creators and invitees separately because they face different problems.",
        weak: "Assumes inactivity is caused by a missing feature, or jumps to solutions without diagnosing the funnel first.",
      },
      {
        dimension: "Solution Breadth",
        strong:
          "Proposes meaningfully different interventions targeting separate funnel barriers (e.g., a guided first collaboration, team-specific templates, and richer invitation context) with explicit user value and risks for each.",
        weak: "Suggests several variations of reminder notifications or three near-identical onboarding tweaks.",
      },
      {
        dimension: "Prioritisation and MVP",
        strong:
          "Selects a specific barrier based on evidence from the funnel analysis and scopes a narrow test (for example, a short setup prompt for a random slice of new workspaces that guides the creator to start one team conversation).",
        weak: "Proposes a complete onboarding redesign immediately, or picks a solution without connecting it to a diagnosed barrier.",
      },
      {
        dimension: "Metrics and Guardrails",
        strong:
          "Measures collaborative activation by workspace cohort (not individual engagement) and monitors invitation acceptance, time to first multi-person conversation, notification fatigue, and retention. Guardrails cover workspace creation completion, onboarding abandonment, and opt-outs.",
        weak: "Uses signups or total message volume alone, which conflates per-workspace success with workspace size.",
      },
    ],
    modelAnswer: `
              <p><em>Illustrative PM reasoning. A well-argued alternative that addresses the underlying problem with evidence and trade-offs is also acceptable.</em></p>

              <h3>1. Define Activation</h3>
              <p>Workspace creation is an expression of intent, not proof of collaborative value. I would map activation as a sequence: <strong>workspace created → teammates invited → invitations accepted → first meaningful exchange → repeat collaboration</strong>.</p>
              <p>The primary unit of analysis should be the <strong>workspace</strong>, not the individual user, because Slack's value depends on multiple people participating. A workspace with three regular contributors is far more valuable than one with ten passive accounts.</p>

              <h3>2. Investigate the Funnel</h3>
              <ul>
                <li>Invitation acceptance rates and time to acceptance.</li>
                <li>Percentage of workspaces with at least three active members within 30 days.</li>
                <li>Time from first invitation to first multi-person conversation.</li>
                <li>Activation by workspace size, company type, and acquisition channel.</li>
                <li>Differences between workspaces that activate and those that abandon setup.</li>
              </ul>
              <p>Qualitatively, I would interview creators and invitees <em>separately</em>. A workspace creator might struggle to convince colleagues to join. An invitee might join but see no reason to contribute. Those are different problems requiring different solutions.</p>

              <h3>3. Three Interventions</h3>
              <p><strong>Option A: Guided first collaboration.</strong> Help creators invite teammates and complete one useful collaborative task, such as a team check-in. <em>Value:</em> demonstrates the product's purpose quickly. <em>Risk:</em> generic guidance may not fit every team's workflow.</p>
              <p><strong>Option B: Team-specific workspace templates.</strong> Offer templates for project teams, small businesses, or community groups. <em>Value:</em> reduces the blank-workspace problem and establishes context. <em>Risk:</em> templates can create unnecessary channels and complexity.</p>
              <p><strong>Option C: Invitation context.</strong> Let workspace creators include a clear reason for joining, such as a project or shared goal, in invitations. <em>Value:</em> improves invitee understanding and willingness to participate. <em>Risk:</em> additional invitation steps could reduce invitations sent.</p>

              <h3>4. Prioritise and Test</h3>
              <p>I would not select a solution before examining the funnel. If invitation acceptance is healthy but conversations rarely begin, I would prioritise <strong>guided first collaboration</strong>. The MVP would introduce a short setup prompt to a randomly selected group of newly created workspaces, guiding the creator to start one team conversation. I would avoid rebuilding the entire onboarding experience.</p>

              <h3>5. Define Success</h3>
              <p><strong>Primary metric:</strong> percentage of new workspaces reaching meaningful collaboration (three members exchanging messages across two separate days) within 30 days.</p>
              <p><strong>Leading metrics:</strong> invitation acceptance, first multi-person conversation, and time to first collaboration.</p>
              <p><strong>Guardrails:</strong> workspace creation completion rate, onboarding abandonment, notification opt-outs, and member satisfaction.</p>
              <p>I would examine results by workspace cohort rather than relying on total message volume, which larger workspaces would dominate.</p>
              <p><strong>Key learning:</strong> B2B activation is about helping multiple users reach shared value, not merely increasing individual engagement.</p>
            `,
  },
};
