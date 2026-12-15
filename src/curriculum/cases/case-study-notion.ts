export default {
  id: "case-study-notion",
  title: "Case Study: Notion Onboarding Drop-off",
  duration: "15-20 min",
  isCaseStudy: true,
  brand: "Notion",
  name: "New user onboarding drop-off",
  skill: "Product design",
  logo: "notion",
  color: "#111",
  position: 3,
  category: "Work & Productivity",
  scenario: {
    title: "Notion: New Users Are Not Returning After Day 1",
    context: `Notion is an all-in-one workspace tool used by individuals and teams for notes, wikis, project management, and databases. Despite strong top-of-funnel growth (driven by word of mouth and social media), the data team has flagged that D7 retention for new users is at 18%, significantly below the industry benchmark of 35% for productivity tools. Users sign up, spend time exploring Notion on Day 0, but most do not return by Day 7. You are the PM for the new user experience. Design a solution.`,
    prompt: `In your answer, address the following:
1. What do you think is the core user problem driving the drop-off?
2. How would you validate your hypothesis before building anything?
3. What are three distinct feature or experience changes you would consider to improve D7 retention?
4. Which one would you prioritise and why?
5. What does your MVP look like and how would you measure success?`,
    rubric: [
      {
        dimension: "Problem Diagnosis",
        strong:
          "Identifies the core issue: Notion is a blank canvas. It is infinitely powerful but that power creates paralysis. New users do not know what to build first, spend time exploring rather than completing a meaningful task, and leave without experiencing a moment of value. The insight is that the problem is not feature-related but activation-related: users need to reach their first aha moment faster.",
        weak: "Identifies the problem as Notion being too complex without digging into why that leads to drop-off, or assumes users need more features rather than a better path to existing ones.",
      },
      {
        dimension: "Validation Approach",
        strong:
          "Before building, talks to churned users (why did you stop using Notion after Day 1?), looks at session recordings for new users on Day 0 (where do they spend time, where do they drop off?), and analyses what actions the 18% who return actually complete on Day 0 that the 82% who churn do not. The goal is to find the activation event that predicts retention.",
        weak: "Proposes building immediately without validating the hypothesis, or proposes a survey alone without looking at behavioural data.",
      },
      {
        dimension: "Solution Breadth",
        strong:
          "Three meaningfully different directions: (1) use-case based onboarding that asks users what they want to do and drops them into a pre-built template relevant to that goal; (2) a guided first task that walks new users through completing one meaningful action (e.g., moving a to-do list from another tool) before letting them explore freely; (3) a personal AI setup assistant that asks 3 questions and generates a starter workspace for the user.",
        weak: "Three solutions are too similar (all are variations of a tutorial or tooltip overlay) or are too complex (a full redesign of the editor) without scoping to what would actually move D7 retention.",
      },
      {
        dimension: "Prioritisation",
        strong:
          "Prioritises the use-case based onboarding with templates because: templates solve the blank canvas problem immediately without requiring the user to learn Notion's system; templates are already a Notion strength (thousands exist); it is low implementation risk (existing infrastructure); and it directly creates the first moment of value, which is the most important factor for Day 1 retention.",
        weak: "Picks a solution without explaining why it addresses the root cause better than the alternatives, or picks the most technically complex option without justification.",
      },
      {
        dimension: "MVP and Metrics",
        strong:
          "MVP: a 3-question onboarding flow (What do you want to use Notion for? Are you using it for work, personal, or both? Have you used a tool like Notion before?) that routes users to one of five starter templates and prompts them to edit one thing in the template before they can freely explore. No AI, no complex personalisation. Just routing to a template and a guided first edit. Success metric: D7 retention for users who go through the new flow vs. control. Leading indicator: percentage of new users who make their first edit within 10 minutes of signing up.",
        weak: "MVP is too large (full redesign) or too small (just a tooltip), or success is defined as sign-up rate rather than retention.",
      },
    ],
    modelAnswer: `
              <h3>1. Core User Problem</h3>
              <p>Notion is a blank canvas. That is its strength and its biggest onboarding problem. New users sign up because they heard Notion can do everything. They open the app and see... nothing. No structure, no starting point, no clear first task. The natural response is to explore, get overwhelmed, and leave before reaching any meaningful value.</p>
              <p>The core problem is not that Notion is too complex. It is that users cannot find their first moment of value quickly enough. The gap between "signing up" and "this is useful to me" is too wide.</p>

              <h3>2. Validation Before Building</h3>
              <ul>
                <li><strong>Talk to churned users:</strong> interview 10 people who signed up in the last 30 days and did not return. Ask: what did you do on Day 0? What were you hoping Notion would help you with? What made you stop?</li>
                <li><strong>Session recordings:</strong> watch new user sessions on Day 0. Where do they spend their time? Where do they abandon?</li>
                <li><strong>Activation event analysis:</strong> find the one action that the 18% who return on Day 7 complete on Day 0 that the 82% who churn do not. That action is the activation event to optimise for.</li>
              </ul>

              <h3>3. Three Feature Ideas</h3>
              <p><strong>Option 1: Use-case based onboarding with templates</strong></p>
              <p>Ask users 3 questions at signup (What do you want to use Notion for? Work or personal? Have you used a similar tool?). Route them to a relevant starter template. They start with a pre-built structure and customise it rather than starting from nothing.</p>

              <p><strong>Option 2: Guided first task</strong></p>
              <p>After signup, show a single guided task: "Add your first to-do list." Walk the user through completing one concrete task step by step before letting them explore freely. Forces them to experience a moment of value before they can leave.</p>

              <p><strong>Option 3: AI setup assistant</strong></p>
              <p>A conversational setup flow where users describe what they want in plain language ("I want to track my job applications") and Notion generates a starter workspace for them automatically. High delight but higher implementation complexity.</p>

              <h3>4. Prioritisation: Option 1</h3>
              <p>Use-case based onboarding with templates is the right first bet because:</p>
              <ul>
                <li>Templates solve the blank canvas problem immediately without users needing to learn Notion's system first.</li>
                <li>Notion already has thousands of templates. The infrastructure exists.</li>
                <li>Low implementation risk: the change is in the onboarding routing logic, not the core product.</li>
                <li>Directly drives the activation event: a user who edits a template has experienced value. One who looked at the editor and closed it has not.</li>
              </ul>

              <h3>5. MVP and Success Metrics</h3>
              <p><strong>MVP:</strong> a 3-question onboarding screen that routes new users to one of five starter templates (Personal tasks, Team project, Note-taking, Job search tracker, Study notes). After landing on the template, users are prompted to make one edit before they can explore freely. No AI, no personalisation engine. Just smart routing and a guided first edit.</p>
              <p><strong>Primary metric:</strong> D7 retention for users who go through the new flow vs. a control group on the old blank canvas experience.</p>
              <p><strong>Leading indicator:</strong> percentage of new users who make their first edit within 10 minutes of signup (the activation event).</p>
              <p><strong>Guardrail:</strong> time to first edit should not increase (the new flow must not add friction for users who already know what they want to do).</p>
            `,
  },
};
