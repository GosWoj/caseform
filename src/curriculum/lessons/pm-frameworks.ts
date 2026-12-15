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
        "Commuters download podcasts before entering a tunnel. Which statement captures the job they want done?",
      options: [
        {
          text: "Reduce mobile data use during the commute",
          feedback:
            "Saving data is plausible, but the tunnel points more directly to interrupted playback.",
        },
        {
          text: "Schedule automatic downloads before commuting",
          feedback:
            "This commits to automation before considering other ways to keep audio playing.",
        },
        {
          text: "Find a larger selection of offline podcasts",
          feedback:
            "The observed barrier is connectivity. There is no evidence of a catalog gap.",
        },
        {
          text: "Keep listening when the connection drops",
          feedback:
            "This describes the outcome in context and leaves room for several solutions.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A team is investigating missed deliveries. Which statement keeps the discussion in the problem space?",
      options: [
        {
          text: "Buildings need a shared delivery access code",
          feedback:
            "A shared code commits to a specific access mechanism before testing it.",
        },
        {
          text: "Residents should get a live map of the van",
          feedback:
            "A map assumes knowing the van’s location resolves the missed handoff.",
        },
        {
          text: "Drivers need a one-tap arrival notification",
          feedback:
            "A one-tap alert is one proposed solution to the access problem.",
        },
        {
          text: "Residents often miss driver access requests",
          feedback:
            "It names an obstacle without prescribing a particular channel or feature.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "Which user story gives a designer both a clear goal and room to choose the interface?",
      options: [
        {
          text: "As a host, I want a weekly email listing all my reservations",
          feedback:
            "An email digest specifies a delivery method without explaining the decision it supports.",
        },
        {
          text: "As a host, I want a better calendar so I can work faster",
          feedback:
            "The broad goal gives little guidance about which task needs improvement.",
        },
        {
          text: "As a host, I want a red badge beside each conflicting date",
          feedback:
            "A badge specifies how to display information and leaves the purpose implicit.",
        },
        {
          text: "As a host, I want to spot clashes so I can avoid double bookings",
          feedback:
            "The role, need and outcome are clear while the interaction remains open.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "In a CIRCLES interview you have clarified the goal and identified three user groups. Each faces different obstacles. What comes before comparing solutions?",
      options: [
        {
          text: "Draft a release plan for the largest group",
          feedback:
            "Size alone does not establish urgency, and a release plan is premature.",
        },
        {
          text: "List competing products and rank their main features",
          feedback:
            "Competitors can inspire ideas but cannot choose your target user for you.",
        },
        {
          text: "Pick a user segment and rank the needs it faces",
          feedback:
            "A specific user and need give you a basis for judging ideas.",
        },
        {
          text: "Estimate effort for the most common feature requests",
          feedback:
            "Requests are proposed fixes. Their cost says little about whose need matters most.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "Two engineers disagree about what happens when an invitation expires. What would best resolve this in a PRD?",
      options: [
        {
          text: "Include a screenshot of a successful invitation",
          feedback: "The happy path leaves the expired state undefined.",
        },
        {
          text: "Specify what an expired link shows and how to get a new one",
          feedback: "A testable rule covers the failure and the recovery path.",
        },
        {
          text: "Name the service that stores invitation tokens",
          feedback: "The storage choice leaves the user-facing behavior open.",
        },
        {
          text: "Add a target for invitation acceptance rates",
          feedback:
            "A success metric evaluates results but gives no rule for expired links.",
        },
      ],
      correct: 1,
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
