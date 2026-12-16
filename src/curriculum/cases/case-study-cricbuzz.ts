export default {
  id: "case-study-cricbuzz",
  title: "Case Study: Cricbuzz Feature Prioritisation",
  duration: "15–20 min",
  isCaseStudy: true,
  brand: "Cricbuzz",
  name: "Three features, one team",
  skill: "Prioritization",
  logo: "cricbuzz.ico",
  color: "#007678",
  position: 14,
  category: "Sports",
  scenario: {
    title: "Cricbuzz, Three Features, One Engineering Team",
    context: `Cricbuzz is India's largest cricket scores and news platform, with 50M+ monthly active users. Three internal teams have each proposed a feature for the next quarter, but there's only engineering capacity to ship one. The three proposals are:
1. Live score widgets for smartwatches (Apple Watch + Wear OS)
2. Fantasy cricket integration, allow users to build and track fantasy teams within Cricbuzz
3. Vernacular language support, localise the app into 6 regional Indian languages (Hindi, Tamil, Telugu, Kannada, Bengali, Marathi)

You are the CPO. Which do you ship and why?`,
    prompt: `In your answer, address the following:
1. What framework or criteria would you use to evaluate these three options?
2. Walk through your evaluation of each feature against those criteria.
3. Which feature do you choose, and what is your reasoning?
4. What are the risks of your choice, and how would you mitigate them?
5. What does success look like?`,
    rubric: [
      {
        dimension: "Framework Clarity",
        strong:
          "Defines explicit criteria before evaluating, e.g., user impact (how many users benefit), strategic alignment (does it strengthen Cricbuzz's core job-to-be-done), revenue potential, implementation complexity, and competitive differentiation. Applies the same criteria to all three options.",
        weak: "Jumps to a conclusion without a structured evaluation. Picks a favourite and works backwards.",
      },
      {
        dimension: "Feature Evaluation Depth",
        strong:
          "For smartwatch widgets: niche audience, high delight for a small segment, low strategic leverage. For fantasy: high engagement + monetisation potential but raises a 'does this dilute Cricbuzz's identity as a scores platform?' question; also high build complexity. For vernacular: massive underserved audience, aligns with India's next-billion-user opportunity, defensible moat, relatively lower complexity vs. fantasy.",
        weak: "Treats all three as equally plausible without real differentiation or acknowledges obvious winner without evaluating trade-offs.",
      },
      {
        dimension: "Decision & Reasoning",
        strong:
          "Chooses vernacular (or makes a well-reasoned case for fantasy) with clear reasoning: largest addressable user segment, strategic moat (hard to copy once done well), aligns with how India actually consumes content. If choosing fantasy: strong revenue argument + engagement depth argument with a clear scope for an MVP that doesn't turn Cricbuzz into a full fantasy platform.",
        weak: "Chooses smartwatch widgets without a strong strategic argument, or picks fantasy without addressing the identity/complexity risks.",
      },
      {
        dimension: "Risk Identification",
        strong:
          "Names specific risks for the chosen feature and mitigation for each. For vernacular: translation quality risk (mitigate with native speaker review + community feedback loop); content pipeline risk (sports news needs to be translated in near-real-time). For fantasy: scope creep risk (mitigate with a tight MVP, only track pre-existing fantasy leagues, don't build team selection logic).",
        weak: "Identifies generic risks ('it might not work') without specifics or mitigation.",
      },
      {
        dimension: "Success Metrics",
        strong:
          "Defines success in terms of the specific user problem solved, for vernacular: new user activation rate in target language regions, D30 retention for vernacular users vs. English users, share of MAU from non-English sessions. For fantasy: daily fantasy interactions per active user, retention impact.",
        weak: "Uses a single vanity metric like 'downloads increase' without segment-specific or behaviour-specific measures.",
      },
    ],
    modelAnswer: `
              <h3>1. Evaluation Framework</h3>
              <p>I'd evaluate each feature across five criteria:</p>
              <ul>
                <li><strong>User reach:</strong> How many existing and potential users does this benefit?</li>
                <li><strong>Strategic fit:</strong> Does this strengthen Cricbuzz's core value proposition (the go-to place for cricket)?</li>
                <li><strong>Revenue potential:</strong> Does this open or strengthen a monetisation path?</li>
                <li><strong>Defensibility:</strong> Does this create a moat that's hard for competitors to replicate?</li>
                <li><strong>Implementation complexity:</strong> What's the realistic cost and timeline?</li>
              </ul>

              <h3>2. Evaluation</h3>
              <p><strong>Smartwatch widgets:</strong> Smartwatch penetration in India is low and skews premium urban. High delight for a small segment, but limited reach and no strategic leverage. Low complexity. Low priority.</p>

              <p><strong>Fantasy cricket integration:</strong> High engagement potential, fantasy cricket (Dream11, MPL) is massive in India. Adding it within Cricbuzz could drive daily active usage, not just during matches. Revenue potential is real (commission, partnerships). However: high complexity, and it risks diluting Cricbuzz's identity as a neutral scores platform. Fantasy is inherently partisan, you root for individual players, not teams. Also requires a significant product investment to do well; a half-built fantasy feature is worse than none.</p>

              <p><strong>Vernacular language support:</strong> India has 22 scheduled languages. A huge proportion of cricket fans, particularly in Tier 2/3 cities and rural areas, consume content in regional languages but are currently underserved by Cricbuzz. This is the next-billion-user opportunity. High reach, strong strategic fit (cricket is India's shared language, regional languages make Cricbuzz India's cricket platform, not just urban India's). Once done well, translation infrastructure is a defensible moat. Complexity is real but scoped: UI localisation + content translation pipeline.</p>

              <h3>3. Decision: Vernacular Language Support</h3>
              <p>I'd ship vernacular language support because:</p>
              <ul>
                <li>Largest addressable audience, unlocks users who are currently excluded, not just improving experience for existing users.</li>
                <li>Strategic moat, competitors who haven't invested in regional language infrastructure can't copy this overnight.</li>
                <li>Aligns with India's consumption shift, WhatsApp and YouTube's growth in regional India is a clear signal that vernacular is the unlock for the next wave of internet users.</li>
                <li>Fantasy is appealing but carries identity risk and scope risk. I'd revisit it next quarter with a clearer MVP scope.</li>
              </ul>

              <h3>4. Risks and Mitigation</h3>
              <ul>
                <li><strong>Translation quality:</strong> Machine translation of cricket commentary and match updates can feel unnatural. Mitigation: hire native-speaking editors per language for QA; use community feedback (report a translation) to improve over time.</li>
                <li><strong>Real-time content pipeline:</strong> Live scores and match updates need near-real-time translation. Mitigation: prioritise structured data (scores, player names, match status) first, these are template-based and easier to translate accurately. Long-form news articles can lag by minutes.</li>
                <li><strong>Which 6 languages first:</strong> Hindi, Tamil, Telugu, Kannada, Bengali, Marathi covers the major bases, but prioritise by user base size and competitive gap. Hindi and Bengali first (largest reach), then South Indian languages.</li>
              </ul>

              <h3>5. Success Metrics</h3>
              <p><strong>Primary:</strong> % of MAU using a non-English language within 90 days of launch. As a hypothesis: if regional-language users are currently underserved, a 10 to 15% adoption rate among MAU within 90 days would be a reasonable early signal. The actual target should be anchored to the share of users in supported regions.</p>
              <p><strong>Secondary:</strong> D30 retention for vernacular users vs. English baseline, hypothesis: regional language users retain better because the product finally feels native to them.</p>
              <p><strong>Leading indicator:</strong> Language selection rate during onboarding for new installs in target regions.</p>
              <p><strong>Guardrail:</strong> English user experience metrics must not degrade, no regression in load time, scores accuracy, or existing feature reliability.</p>
            `,
  },
};
