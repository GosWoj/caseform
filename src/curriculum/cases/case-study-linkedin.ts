export default {
  id: "case-study-linkedin",
  title: "Case Study: Design for LinkedIn Job Seekers",
  duration: "15–20 min",
  isCaseStudy: true,
  brand: "LinkedIn",
  name: "Design for job seekers",
  skill: "Product design",
  logo: "linkedin",
  color: "#0a66c2",
  position: 4,
  category: "Work & Productivity",
  scenario: {
    title: "Design a Feature for LinkedIn to Help Job Seekers",
    context: `LinkedIn has 900M+ members. The vast majority of LinkedIn's revenue comes from recruiters (LinkedIn Recruiter tool), not from job seekers. Yet job seekers are what make the platform valuable to recruiters. Assume your data shows that job seekers who are actively searching "go dark", they stop engaging with LinkedIn content, about 3 weeks into their search. LinkedIn leadership wants to improve this.`,
    prompt: `In your answer, address the following:
1. What is the core problem you're solving, and for whom?
2. What are 3 distinct feature ideas that could help? For each, explain the user value and any risks.
3. Which one would you prioritize and why?
4. How would you measure success, and what's your MVP?`,
    rubric: [
      {
        dimension: "Problem Framing",
        strong:
          "Identifies the double-sided marketplace dynamic: LinkedIn needs engaged job seekers to serve recruiters. Going dark is bad for both. Frames the problem as 'job seekers disengage because job searching is isolating, opaque, and discouraging, they need progress signals and a supportive community.'",
        weak: "Treats it as a simple engagement problem without understanding why users disengage.",
      },
      {
        dimension: "Feature Breadth & Insight",
        strong:
          "3 distinct features with different mechanisms: e.g., (1) a private job search dashboard with progress tracking, (2) an anonymous peer community for job seekers to share experiences, (3) AI-powered application feedback. Each feature addresses a different root cause of disengagement.",
        weak: "Features are too similar to each other or too generic (e.g., 'better notifications', 'more jobs listed').",
      },
      {
        dimension: "Prioritization Reasoning",
        strong:
          "Uses a framework (RICE, impact/effort) or a clear principle to choose between features. Considers LinkedIn's strategic goals (recruiter revenue), technical feasibility, and differentiation from competitors.",
        weak: "Picks a feature without explaining the reasoning.",
      },
      {
        dimension: "MVP Scoping",
        strong:
          "Proposes a lean first version that tests the core hypothesis without full build-out (e.g., a static dashboard with manual status updates before building algorithm-driven tracking).",
        weak: "MVP is the full feature with all bells and whistles.",
      },
      {
        dimension: "Success Metrics",
        strong:
          "Names specific metrics: engagement rate of job seekers at week 3+ (primary), profile update frequency, application submission rate, and a guardrail metric (recruiter tool revenue not decreasing).",
        weak: "Vague metric like 'improve engagement' with no specific number or timeframe.",
      },
    ],
    modelAnswer: `
              <h3>1. Core Problem</h3>
              <p>The core problem: <em>Active job seekers disengage from LinkedIn 3 weeks into their search because the process feels isolating, opaque, and discouraging, applications go into a void, rejections are silent, and there's no visible progress.</em></p>
              <p>This matters for LinkedIn because job seekers are the "supply" that makes LinkedIn Recruiter valuable. If seekers disengage, they update profiles less, are less discoverable, and the network becomes less valuable. It's a structural threat to LinkedIn's business model.</p>

              <h3>2. Three Feature Ideas</h3>
              <p><strong>Feature 1: Job Search Dashboard (private)</strong></p>
              <p>A private dashboard showing the job seeker's application pipeline, status of each application, how many profile views they received, and where they stand in any active processes. <em>User value:</em> eliminates the "void" feeling by creating visibility. <em>Risk:</em> LinkedIn currently doesn't have application status data for most jobs (only for Easy Apply jobs). Limited data coverage could make the dashboard feel incomplete.</p>

              <p><strong>Feature 2: Anonymous Job Seeker Community</strong></p>
              <p>A separate, anonymous feed (like Blind or Reddit) for active job seekers to share experiences, ask questions, and get peer support, without it affecting their professional reputation. <em>User value:</em> combat the isolation and stigma of job searching. <em>Risk:</em> anonymous content is harder to moderate; could attract negativity or become a competitor complaint board. Also, building community is hard and slow.</p>

              <p><strong>Feature 3: AI Application Coach</strong></p>
              <p>After applying to a job, an AI tool analyzes your resume and cover letter against the job description and provides a readiness score + specific suggestions. <em>User value:</em> turns rejections into learning; gives seekers a sense of control. <em>Risk:</em> raises false expectations; if the AI is wrong, it damages trust in LinkedIn's advice.</p>

              <h3>3. Prioritization</h3>
              <p>I'd prioritize <strong>Feature 3: AI Application Coach</strong> because:</p>
              <ul>
                <li><strong>Feasibility:</strong> LinkedIn has all the data needed, job descriptions and member profiles. This is a natural extension of existing systems.</li>
                <li><strong>Differentiation:</strong> No other job platform provides post-application feedback. It's a genuine insight advantage.</li>
                <li><strong>Engagement:</strong> It gives seekers a reason to return after applying, the exact behavior we want to change.</li>
                <li><strong>Revenue alignment:</strong> Better-prepared candidates = higher acceptance rates = more successful recruiter placements = happy recruiters.</li>
              </ul>

              <h3>4. MVP and Success Metrics</h3>
              <p><strong>MVP:</strong> A post-application prompt (only for Easy Apply jobs) that shows a resume-job description match score and 3 specific suggestions to improve future applications. No AI coaching session, no real-time feedback, just a match score and suggestions after submission.</p>
              <p><strong>Success metrics:</strong></p>
              <ul>
                <li>Primary: Job seeker engagement rate at weeks 3-6 of active search (return visits, profile updates)</li>
                <li>Leading: Application submission rate per active seeker per week</li>
                <li>Guardrail: LinkedIn Recruiter seat revenue (must not decrease)</li>
              </ul>
              <p><strong>Timeline:</strong> 6-week test with 20% of active job seekers on Easy Apply jobs.</p>
            `,
  },
};
