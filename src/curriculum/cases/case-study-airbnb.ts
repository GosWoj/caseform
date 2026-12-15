export default {
  id: "case-study-airbnb",
  title: "Case Study: Airbnb Reducing Misleading Listings",
  duration: "20–25 min",
  isCaseStudy: true,
  brand: "Airbnb",
  name: "Reducing misleading listings",
  skill: "Product design",
  logo: "airbnb",
  color: "#ff405c",
  position: 1,
  category: "Travel & Hospitality",
  scenario: {
    title: "Airbnb: Reducing Misleading Listings Without Hurting Bookings",
    context: `Airbnb is a marketplace connecting travellers with accommodation hosts. Assume the following illustrative, hypothetical quarterly business review for this exercise: guest reports about misleading listings have increased by 30%, complaints primarily involve inaccurate property descriptions, outdated photos, and missing amenities, and some complaints result in refunds, cancellations, and negative guest experiences. Leadership proposes introducing stricter host verification before listings can accept bookings. However, hosts worry that additional verification requirements could delay listing activation and increase administrative work. You are the PM responsible for listing quality and guest trust. Your goal is to improve listing reliability while maintaining a healthy supply of accommodation.`,
    prompt: `In your answer, address the following:
1. How would you define and size the trust problem before deciding on a solution?
2. What data would you investigate, and how would you segment affected listings and guests?
3. Evaluate three possible interventions, including their impact on guests and hosts.
4. What solution would you prioritise, and how would you test it safely?
5. How would you measure trust improvements while protecting marketplace health?`,
    rubric: [
      {
        dimension: "Trust Problem Framing",
        strong:
          "Separates complaint volume, complaint rate (per completed stay), severity, and actual listing inaccuracies. Recognises that rising reports may reflect worsening quality, higher booking volume, or improved reporting.",
        weak: "Assumes every complaint represents fraud, or confuses raw complaint count with trust deterioration.",
      },
      {
        dimension: "Marketplace Investigation",
        strong:
          "Considers guests, hosts, listing characteristics, complaint validity, severity, and both sides of the marketplace. Segments by host type, property, location, listing age, and the proportion of complaints that are substantiated.",
        weak: "Examines guest complaints without considering host supply, or ignores complaint validity.",
      },
      {
        dimension: "Intervention Trade-offs",
        strong:
          "Evaluates verification, post-stay accuracy feedback, and quality signals, and explicitly weighs host burden, supply growth, and false-positive risk alongside guest protection.",
        weak: "Assumes universal strict verification is risk-free, or ignores host friction entirely.",
      },
      {
        dimension: "Risk-Based Prioritisation",
        strong:
          "Targets higher-risk listings based on validated signals (repeated complaints, outdated information), tests enforcement with safeguards (appeal and correction), and keeps serious safety issues in existing escalation paths.",
        weak: "Applies expensive restrictions indiscriminately, or disregards appeal and correction mechanisms.",
      },
      {
        dimension: "Marketplace Metrics",
        strong:
          "Balances verified listing accuracy, guest outcomes (refunds, cancellations), supply activation, host fairness, and complaint reporting rates. Watches for reduced reporting as a false improvement signal.",
        weak: "Measures only reduction in complaints, missing the risk of suppressed reporting.",
      },
    ],
    modelAnswer: `
              <p><em>Illustrative PM reasoning. A well-argued alternative that addresses the underlying problem with evidence and trade-offs is also acceptable.</em></p>

              <h3>1. Define the Problem</h3>
              <p>I would distinguish deliberate misrepresentation from inaccurate but unintentional listing information. A 30% rise in reports might reflect worsening listing quality, increased booking volume, or improved complaint reporting.</p>
              <p>I would measure the rate of substantiated complaints per completed stay and categorise complaints by severity. Raw complaint count on its own is not a trust metric.</p>

              <h3>2. Investigate the Data</h3>
              <ul>
                <li>New versus established hosts.</li>
                <li>Professional versus occasional hosts.</li>
                <li>Property type, location, and listing age.</li>
                <li>Complaint category and severity.</li>
                <li>Listings with repeated complaints.</li>
                <li>Time since photos and amenities were last updated.</li>
              </ul>
              <p>I would also examine the proportion of complaints that are validated, and their refund and cancellation outcomes.</p>

              <h3>3. Evaluate Interventions</h3>
              <p><strong>Option A: Universal listing verification.</strong> Requires hosts to verify descriptions, photos, and amenities. <em>Benefit:</em> broad coverage. <em>Risk:</em> onboarding friction, operational expense, and slower supply growth.</p>
              <p><strong>Option B: Risk-based verification.</strong> Target listings with repeated complaints, outdated information, or other validated risk indicators. <em>Benefit:</em> directs verification effort where it is most useful. <em>Risk:</em> false positives and unfair treatment of certain host segments.</p>
              <p><strong>Option C: Improved post-stay listing accuracy feedback.</strong> Ask guests to confirm whether key amenities and descriptions were accurate. <em>Benefit:</em> generates ongoing quality signals. <em>Risk:</em> feedback can be noisy, incomplete, or biased.</p>

              <h3>4. Prioritise and Test</h3>
              <p>I would start with risk-based verification paired with clearer listing accuracy feedback. First, validate the risk signals using historical complaints. Then introduce the process to a limited group of listings, monitor false positives, and provide hosts with an appeal and correction process. Serious safety violations should continue through existing safety escalation processes rather than being left to the experiment.</p>

              <h3>5. Define Success</h3>
              <p><strong>Primary metric:</strong> rate of substantiated material listing inaccuracies per completed stay.</p>
              <p><strong>Secondary metrics:</strong> refunds, listing-related cancellations, repeated complaints, and guest trust scores.</p>
              <p><strong>Guardrails:</strong> host listing activation time, active supply, booking conversion, false-positive verification flags, and host satisfaction.</p>
              <p>I would also monitor complaint reporting rates to avoid mistaking reduced reporting for improved trust.</p>
              <p><strong>Key learning:</strong> marketplace safety improvements must protect guests without unnecessarily penalising legitimate supply.</p>
            `,
  },
};
