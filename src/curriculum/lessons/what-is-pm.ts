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
        "A retailer asks for a stock dashboard. You have one sprint and no evidence about the problem. What should you do first?",
      options: [
        {
          text: "Test a clickable inventory dashboard",
          feedback:
            "A prototype tests a proposed interface before you know which decision it should support.",
        },
        {
          text: "Observe how managers handle a stockout today",
          feedback:
            "Seeing the actual decision reveals what information managers lack and when they need it.",
        },
        {
          text: "Estimate the cost of real-time stock feeds",
          feedback:
            "A cost estimate matters once you know how fresh the data needs to be.",
        },
        {
          text: "Survey managers on preferred dashboard charts",
          feedback: "Chart preferences assume a dashboard solves the problem.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "Sales wants a reporting feature for one prospect. Support wants a fix for failed renewals. Both take a week. Your goal is to retain current customers. Which evidence matters most?",
      options: [
        {
          text: "The number of tickets mentioning each request",
          feedback:
            "One customer can open many tickets, and a ticket need not imply churn.",
        },
        {
          text: "How many renewals fail and go unrecovered",
          feedback:
            "This estimates preventable losses among existing customers.",
        },
        {
          text: "How many competitors offer similar reports",
          feedback:
            "Competitive parity alone gives no estimate of cancellations avoided.",
        },
        {
          text: "The annual value of the potential contract",
          feedback:
            "That measures new business and does not establish a retention benefit.",
        },
      ],
      correct: 1,
    },
    {
      question:
        "Your team shipped easier onboarding. Which result best shows that new users now reach value sooner?",
      options: [
        {
          text: "The share of users skipping the tutorial increased",
          feedback:
            "Skipping can mean confidence or confusion. It says little about project success.",
        },
        {
          text: "More new users opened the project editor on day one",
          feedback:
            "Opening the editor shows intent. Users may still struggle to finish.",
        },
        {
          text: "Median time to first project fell as completion held steady",
          feedback:
            "This measures time to a meaningful outcome and checks that slower users still finish.",
        },
        {
          text: "Average time on the welcome screen fell by half",
          feedback: "A faster first step can move delays to a later screen.",
        },
      ],
      correct: 2,
    },
    {
      question:
        "Engineering wants a rewrite. Design wants a new flow. Both claim they can reduce failed uploads. How should the PM resolve the disagreement?",
      options: [
        {
          text: "Ask frequent uploaders to vote on the new flow",
          feedback:
            "A preference test misses people who gave up and cannot diagnose server failures.",
        },
        {
          text: "Run a design review of the proposed retry flow",
          feedback:
            "A review can improve the interface while leaving the underlying failure untouched.",
        },
        {
          text: "Compare engineering estimates for both proposals",
          feedback:
            "Effort helps rank viable fixes once the team knows the cause.",
        },
        {
          text: "Review failure logs and watch users retry uploads",
          feedback:
            "These observations distinguish technical failures from confusing recovery steps.",
        },
      ],
      correct: 3,
    },
    {
      question:
        "A launch date is fixed. The full import tool will miss it, but a CSV version covers most pilot users. What should the PM do?",
      options: [
        {
          text: "Move the pilot until every format is available",
          feedback:
            "This gives up a fixed date despite a useful smaller release.",
        },
        {
          text: "Launch every file format with limited error handling",
          feedback:
            "A larger format list offers little value if users cannot recover failed imports.",
        },
        {
          text: "Let each pilot customer choose a preferred format",
          feedback:
            "Collecting more preferences leaves the team without a feasible release scope.",
        },
        {
          text: "Agree on a CSV pilot and identify who must wait",
          feedback:
            "This preserves the pilot goal and makes the scope trade-off explicit.",
        },
      ],
      correct: 3,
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
