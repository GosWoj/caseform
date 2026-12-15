export default {
  id: "what-is-pm",
  title: "What Does a PM Do?",
  duration: "3 min read",
  lesson: {
    title: "What Does a Product Manager Do?",
    content: `
              <p>A Product Manager (PM) sits at the intersection of business, technology, and user experience. Their job is to figure out <strong>what to build, why to build it, and whether it worked</strong>, without directly managing the engineers, designers, or data scientists who do the building.</p>

              <h3>The Core Job</h3>
              <p>Think of a PM as the CEO of their product area. They own the "what" and "why," while engineering owns the "how." A PM working on Spotify's search feature, for example, is responsible for:</p>
              <ul>
                <li>Understanding why users struggle to find music</li>
                <li>Prioritizing improvements that matter most</li>
                <li>Writing clear specs so engineers know what to build</li>
                <li>Measuring whether the changes worked</li>
              </ul>

              <h3>What a PM's Week Actually Looks Like</h3>
              <p><strong>Monday:</strong> Review last week's metrics, did the new feature move the needle? Write up findings for the team.</p>
              <p><strong>Tuesday:</strong> User research session, interview 3 users to understand why they're abandoning the onboarding flow.</p>
              <p><strong>Wednesday:</strong> Sprint planning, work with engineers to scope what's feasible for the next two weeks.</p>
              <p><strong>Thursday:</strong> Write a PRD (Product Requirements Document) for the next feature.</p>
              <p><strong>Friday:</strong> Stakeholder sync, align with Marketing on the launch plan, align with Legal on compliance.</p>

              <h3>PM vs Other Roles</h3>
              <p><strong>PM vs Project Manager:</strong> A Project Manager ensures things get done on time. A PM decides <em>what</em> things should get done at all. PMs set direction; PjMs keep the train on schedule.</p>
              <p><strong>PM vs Designer:</strong> A Designer owns the look, feel, and usability of a product. A PM works with designers but owns the business goals and user outcomes, the "why," not just the "how it looks."</p>
              <p><strong>PM vs Engineer:</strong> Engineers build the product. PMs define what needs to be built and why. Great PMs earn engineers' trust by writing precise specs and shielding them from scope creep.</p>

              <h3>The "Without Authority" Problem</h3>
              <p>PMs influence without authority, they lead teams they don't manage. This means PMs win through <strong>clarity, credibility, and communication</strong>. When a PM says "we should build X," the engineers, designers, and stakeholders need a reason to believe them. That reason is usually: clear data, a deep understanding of users, and a logical argument.</p>

              <h3>Real Example: Instagram Stories</h3>
              <p>When Instagram's PM team saw Snapchat's Stories feature gaining traction, they had to make a hard call: build it into the existing app or launch something separate. They chose to add Stories directly into Instagram. Instagram added Stories inside the existing app instead of launching a separate one, and it became one of the most used parts of the product. That choice is product judgment.</p>
            `,
  },
  quiz: [
    {
      question:
        "A PM is often described as the 'CEO of the product.' What does this mean in practice?",
      options: [
        "They own the product vision and outcomes, but lead through influence rather than authority",
        "They have authority to hire and fire engineers on their team",
        "They report directly to the CEO and make all final product decisions",
        "They manage the budget for the product team",
      ],
      correct: 0,
      explanation:
        "PMs 'own' the product in the sense of accountability for outcomes, but they have no direct authority over engineers or designers. They must lead through credibility, data, and clear communication, hence the 'influence without authority' challenge.",
    },
    {
      question:
        "Which of the following best describes the difference between a Product Manager and a Project Manager?",
      options: [
        "Product Managers focus on technical implementation; Project Managers focus on user needs",
        "Product Managers decide what to build and why; Project Managers ensure it gets delivered on time",
        "Product Managers work at startups; Project Managers work at enterprises",
        "There is no real difference, the titles are used interchangeably",
      ],
      correct: 1,
      explanation:
        "A PM sets product direction (what and why). A Project Manager (PjM) manages timelines, resources, and delivery (when and how it gets done). In many companies both roles exist; in startups, one person often does both.",
    },
    {
      question:
        "A PM at a food delivery app notices that 40% of users abandon the app after placing their first order. What should be their FIRST step?",
      options: [
        "Immediately redesign the post-order experience to add more features",
        "Ask engineers to optimize the app's loading speed",
        "Investigate why users are dropping off, through data analysis and user research",
        "Launch a push notification campaign to bring users back",
      ],
      correct: 2,
      explanation:
        "Good PMs diagnose before prescribing. Before jumping to solutions, a PM must understand the root cause: Is it a bad experience? Unmet expectations? A competitor? Data and qualitative research answer these questions first.",
    },
    {
      question:
        "A designer on your team disagrees with your decision to simplify a feature. How should a PM handle this?",
      options: [
        "Override the designer since PMs have final say on product decisions",
        "Defer entirely to the designer since they're the UX expert",
        "Escalate to the VP of Product to resolve the disagreement",
        "Share the user data and business reasoning behind the decision, and listen to their concerns",
      ],
      correct: 3,
      explanation:
        "PMs lead through transparency and reasoning, not authority. Sharing your logic, user data, business goals, invites genuine debate and often surfaces better ideas. Overriding or ignoring silences talented teammates and erodes trust.",
    },
    {
      question:
        "Instagram's PM decided to add Stories to the main Instagram app rather than building a separate app. What PM skill does this best illustrate?",
      options: [
        "Strategic product judgment, deciding what to build and where to build it",
        "Technical architecture planning",
        "Project management, coordinating a cross-functional team",
        "User interface design",
      ],
      correct: 0,
      explanation:
        "The decision to add Stories to Instagram (not a new app) was a strategic product call: leverage existing distribution, user habit, and trust rather than starting from zero. That's PM judgment, picking the right problem, right scope, right approach.",
    },
  ],
  resources: [
    {
      title: "Exponent, PM Interview Prep (YouTube Channel)",
      url: "https://www.youtube.com/@tryexponent",
      description:
        "The best free PM content on YouTube, role breakdowns, mock interviews, and framework walkthroughs. Browse the channel for intro videos.",
    },
    {
      title: "Lenny Rachitsky: The Jobs of a Product Manager",
      url: "https://www.lennysnewsletter.com/p/jobs-of-product-manager",
      description:
        "A clear breakdown of the three core jobs every PM owns, directly from one of the most-read PM writers.",
    },
    {
      title: "Ken Norton: How to Hire a Product Manager",
      url: "https://www.bringthedonuts.com/essays/productmanager.html",
      description: "A classic essay on what makes a strong PM.",
    },
  ],
};
