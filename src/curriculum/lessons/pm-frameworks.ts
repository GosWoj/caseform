export default {
  id: "pm-frameworks",
  title: "Key PM Frameworks",
  duration: "3 min read",
  lesson: {
    title: "Frameworks PMs Use to Structure Thinking",
    content: `
              <p>Frameworks are mental shortcuts, they help PMs structure ambiguous problems, communicate clearly, and avoid forgetting important angles. You don't use frameworks to sound smart; you use them to think more completely.</p>

              <h3>1. The Problem Space vs. Solution Space</h3>
              <p>New PMs often jump straight to solutions ("we should build a notification!") before fully understanding the problem ("why are users not returning?"). The discipline is: <strong>spend more time in the problem space</strong> before entering the solution space.</p>
              <p>Problem space questions: Who is the user? What are they trying to accomplish? Where are they failing? Why does this matter?</p>
              <p>Solution space questions: What features could address this? What's the simplest version? What are the tradeoffs?</p>

              <h3>2. User Stories</h3>
              <p>A user story is a short template for expressing a requirement from the user's perspective:</p>
              <blockquote><em>"As a [type of user], I want to [do something], so that [I get some benefit]."</em></blockquote>
              <p>Example: "As a job seeker, I want to filter LinkedIn jobs by remote-only, so that I don't waste time applying to roles that require relocation."</p>
              <p>User stories keep requirements grounded in real user needs instead of arbitrary feature ideas.</p>

              <h3>3. The Jobs-to-be-Done Framework</h3>
              <p>Clayton Christensen's framework: users don't buy products, they "hire" products to do a job. People don't buy a quarter-inch drill; they hire it to make a quarter-inch hole.</p>
              <p>Example: People don't use Spotify to stream music; they hire Spotify to soundtrack their workout, manage their mood, or discover something new. These are different "jobs", and Spotify should build features for each one.</p>

              <h3>4. The CIRCLES Method (for PM interviews)</h3>
              <p>A structured way to answer "design a product for X" questions:</p>
              <ul>
                <li><strong>C</strong>omprehend the situation, clarify constraints and goals</li>
                <li><strong>I</strong>dentify the customer, who is the user?</li>
                <li><strong>R</strong>eport the customer's needs, what are they trying to do?</li>
                <li><strong>C</strong>ut through prioritization, which needs matter most?</li>
                <li><strong>L</strong>ist solutions, brainstorm features</li>
                <li><strong>E</strong>valuate tradeoffs, pros, cons, risks</li>
                <li><strong>S</strong>ummarize your recommendation</li>
              </ul>

              <h3>5. PRDs, Product Requirements Documents</h3>
              <p>A PRD is the source of truth for what you're building. A good PRD includes:</p>
              <ul>
                <li><strong>Problem statement:</strong> Why are we building this?</li>
                <li><strong>Goals and success metrics:</strong> How will we know it worked?</li>
                <li><strong>User stories / requirements:</strong> What exactly should it do?</li>
                <li><strong>Out of scope:</strong> What are we explicitly NOT building?</li>
                <li><strong>Open questions:</strong> What's still unknown?</li>
              </ul>
              <p>The "out of scope" section is often the most important, it prevents scope creep and forces honest conversations.</p>
            `,
  },
  quiz: [
    {
      question:
        "A PM says: 'We should add in-app chat because our competitor has it.' What PM principle are they violating?",
      options: [
        "They're not using a formal framework like CIRCLES to evaluate the idea",
        "They're failing to write a proper PRD before proposing the feature",
        "They're prioritizing without a scoring model like RICE",
        "They're skipping the problem space, they haven't established that users actually need this",
      ],
      correct: 3,
      explanation:
        "Jumping to a solution (in-app chat) because a competitor has it skips the problem space entirely. The right question first is: 'Do our users have a communication need we're not meeting?' Competitor features are signals, not requirements.",
    },
    {
      question: "Which user story is written correctly?",
      options: [
        "'As a late-night user, I want a dark mode, so that I can read without straining my eyes'",
        "'Build a dark mode for the app'",
        "'Users want dark mode because everyone else has it'",
        "'Dark mode should be added in the next sprint'",
      ],
      correct: 0,
      explanation:
        "A proper user story follows: 'As a [user], I want [action], so that [benefit].' It grounds the requirement in a real user context and a clear reason, which makes it much easier to decide what to build and how to measure success.",
    },
    {
      question:
        "According to the Jobs-to-be-Done framework, why do people actually use Instagram?",
      options: [
        "To upload and store photos",
        "To view content from their favorite influencers",
        "To 'hire' the app for jobs like staying connected, getting validation, discovering trends, or building a personal brand",
        "To access a social media feed",
      ],
      correct: 2,
      explanation:
        "JTBD reframes user motivation: people hire Instagram for specific emotional or functional jobs, feeling connected, getting attention, being entertained. Each 'job' has different requirements and should influence different feature decisions.",
    },
    {
      question:
        "In a PM interview, you're asked: 'Design a product for elderly users to manage their medications.' What should you do FIRST?",
      options: [
        "List features: reminders, dosage tracking, doctor integration",
        "Clarify the goal, what does success look like? What constraints exist?",
        "Jump to the recommendation to show confidence",
        "Ask about the tech stack and platform constraints",
      ],
      correct: 1,
      explanation:
        "The first step in CIRCLES is 'Comprehend the situation.' Clarifying the goal, context, and constraints before brainstorming ensures you're solving the right problem. Jumping to features before understanding the problem produces low-quality, generic answers.",
    },
    {
      question:
        "A PM is writing a PRD and lists: 'User profile customization, friend recommendations, and in-app payments.' Why is this PRD incomplete?",
      options: [
        "It doesn't include mockups or wireframes",
        "The features listed are too broad, they need to be broken into tasks",
        "It hasn't been reviewed by engineering and design",
        "It's missing the problem statement, success metrics, and out-of-scope section",
      ],
      correct: 3,
      explanation:
        "A feature list alone is an incomplete PRD. Without a problem statement (why?), success metrics (how will we know it worked?), and out-of-scope definition (what are we NOT building?), a team can't make good decisions or know when they're done.",
    },
  ],
  resources: [
    {
      title: "Jobs-to-be-Done: A Framework for Customer Needs",
      url: "https://hbr.org/2016/09/know-your-customers-jobs-to-be-done",
      description:
        "Clayton Christensen's Harvard Business Review article explaining the original Jobs-to-be-Done framework.",
    },
    {
      title: "How to Write a Great PRD (Jackie Bavaro)",
      url: "https://hackernoon.com/how-to-write-a-killer-prd-product-requirements-doc-that-gets-what-you-want-built-c6d95c26e5b8",
      description:
        "A practical, template-driven guide to writing PRDs from a former Asana and Google PM.",
    },
    {
      title: "Mind the Product: Mental Models for PMs",
      url: "https://www.mindtheproduct.com/mental-models-product-managers",
      description:
        "A clear guide to the mental models PMs use to structure ambiguous problems, written for practitioners, not academics.",
    },
  ],
};
