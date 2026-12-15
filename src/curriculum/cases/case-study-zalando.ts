export default {
  id: "case-study-zalando",
  title: "Case Study: Zalando Responds to a New Competitor",
  duration: "15-20 min",
  isCaseStudy: true,
  brand: "Zalando",
  name: "Responding to a new competitor",
  skill: "Strategy",
  logo: "zalando",
  color: "#fc6800",
  position: 12,
  category: "E-commerce & Fashion",
  scenario: {
    title: "Zalando: A Fast Fashion Competitor Has Entered Your Market",
    context: `Zalando is Europe's largest online fashion platform, operating in 25 European markets with 50 million active customers. It positions itself as a premium fashion destination with strong brand partnerships, a wide assortment, and a high-quality customer experience (free returns, fast delivery, personal styling features). A new ultra-fast-fashion competitor (think Shein-style) has just launched aggressively in Zalando's core markets, targeting younger demographics with extremely low prices, heavy social media marketing, and a broad but low-cost product range. Assume your data shows that customer acquisition cost has increased 15% and conversion rate among 18-24 year olds has dropped 8% in the past quarter. You are the Chief Product Officer. What do you do?`,
    prompt: `In your answer, address the following:
1. How do you frame the competitive threat? Is this a crisis, a signal, or a distraction?
2. What data would you gather before deciding on a response strategy?
3. What are the strategic options available to Zalando? Evaluate at least three.
4. What is your recommended response and why?
5. What product changes would you prioritise in the next 90 days?
6. How would you define success?`,
    rubric: [
      {
        dimension: "Threat Framing",
        strong:
          "Frames it as a real but manageable signal rather than an existential crisis. The competitor is winning on price with a younger demographic. Zalando's core strength is curation, brand trust, and returns policy. The question is whether Zalando should compete on price (which it cannot win) or double down on what it does better. Recognises that the 18-24 segment is important for long-term customer lifetime value but is not Zalando's most profitable segment today.",
        weak: "Either dismisses the threat entirely or panics and recommends Zalando try to compete directly on price, which plays into the competitor's strength.",
      },
      {
        dimension: "Data Gathering",
        strong:
          "Before deciding, gathers: which 18-24 users are leaving (new customers or returning?), where they are going (exit surveys, attribution data), what they are buying on the competitor (is it overlapping product categories or purely the low-price segment?), and whether brand partners are also seeing pressure. Also looks at whether the conversion drop is across all categories or specific ones (casual wear vs. premium brands).",
        weak: "Makes strategic recommendations without specifying what data is needed to validate the diagnosis first.",
      },
      {
        dimension: "Strategic Options",
        strong:
          "Evaluates at least three distinct options: (1) compete on price in selected categories (risky, damages brand perception, hard to win against a lower-cost operator); (2) double down on Zalando's differentiation (curation, sustainability, brand partnerships, returns, styling features) and accept losing the ultra-price-sensitive segment; (3) create a separate brand or sub-platform targeting younger, price-sensitive users without cannibalising the main brand. Also considers: accelerate loyalty programme to improve retention among at-risk users.",
        weak: "Only considers one or two options, or all options are variations of the same strategy (e.g., all price-based).",
      },
      {
        dimension: "Recommended Response",
        strong:
          "Recommends doubling down on differentiation rather than competing on price. Zalando cannot win a price war against a vertically integrated ultra-fast-fashion competitor. Instead, invest in the features that make Zalando worth paying more for: better discovery (personalisation, trend curation), sustainability signals that resonate with value-conscious younger Europeans, a stronger loyalty programme that rewards repeat purchase, and a social/community layer that creates belonging rather than just transactions.",
        weak: "Recommends price matching or discounting without acknowledging that this destroys Zalando's margin and brand positioning.",
      },
      {
        dimension: "90-Day Product Priorities",
        strong:
          "Specific and sequenced: (1) launch or improve a sustainability filter and badge system (resonates with European 18-24 consumers who care about ethics alongside price); (2) improve the personalisation and discovery experience for the 18-24 segment specifically (they are driven by trends, not brand names); (3) run a retention campaign for at-risk 18-24 users already in the database before they fully switch. All three are achievable in 90 days without a platform rebuild.",
        weak: "90-day priorities are either too high-level (improve the product) or too ambitious (rebuild the entire mobile experience).",
      },
      {
        dimension: "Success Metrics",
        strong:
          "Primary: conversion rate recovery among 18-24 year olds back to pre-competitor baseline within two quarters. Secondary: repeat purchase rate among 18-24 users (retention, not just acquisition). Guardrail: average order value and brand partner satisfaction scores must not deteriorate (Zalando's premium positioning must remain intact).",
        weak: "Defines success as market share or gross revenue, which are lagging indicators that would not tell Zalando quickly enough whether the response is working.",
      },
    ],
    modelAnswer: `
              <h3>1. Framing the Threat</h3>
              <p>This is a real signal but not an existential crisis. The competitor is winning on price with a demographic that is inherently price-sensitive. Zalando's strength is curation, brand trust, returns, and the experience of shopping for fashion you feel good about. The mistake would be to try to compete on the competitor's terms. Zalando cannot win a price war against a vertically integrated low-cost operator without destroying its margins and damaging its brand partnerships.</p>
              <p>The 8% conversion drop among 18-24 year olds is a warning, not a catastrophe. This age group has the lowest lifetime value today but the highest potential for the future. The question is how to retain them without compromising what makes Zalando valuable to its core customers.</p>

              <h3>2. Data to Gather First</h3>
              <ul>
                <li>Are the 18-24 users leaving new customers or returning ones? Losing new customers is a different problem from losing loyal ones.</li>
                <li>Exit survey or attribution data: where are these users going? Is it directly to the competitor or are they just not converting anywhere?</li>
                <li>Which product categories are affected? Is the drop in casual everyday wear (where price matters most) or across all categories including premium brands?</li>
                <li>Are brand partners reporting pressure from the same competitor?</li>
              </ul>

              <h3>3. Strategic Options</h3>
              <p><strong>Option 1: Compete on price in selected categories.</strong> Match or approach the competitor's prices in high-volume casual categories. Risk: destroys margin, sends a confusing signal to brand partners, and Zalando structurally cannot be the cheapest due to its cost base. Not recommended.</p>

              <p><strong>Option 2: Double down on differentiation.</strong> Accept that Zalando will not win the ultra-price-sensitive segment. Invest in what makes Zalando worth more: better curation, sustainability, brand partnerships, returns, and a more personalised experience. Risk: Zalando cedes the 18-24 volume segment in the short term. Recommended.</p>

              <p><strong>Option 3: Create a separate value sub-brand.</strong> Launch a separate, clearly distinct value platform targeting younger and more price-sensitive users, without cannibalising the main Zalando brand. Risk: operationally complex and expensive. Consider for a later phase if Option 2 does not slow the decline.</p>

              <p><strong>Option 4: Accelerate loyalty programme.</strong> Invest in retaining the 18-24 users already in the Zalando ecosystem before they switch. Upgrade rewards, introduce early access to drops and exclusive collections, and personalise offers to this cohort. This is complementary to Option 2.</p>

              <h3>4. Recommended Response</h3>
              <p>Double down on differentiation (Option 2) combined with a targeted loyalty push (Option 4). Zalando's moat is trust, curation, and the experience of shopping for fashion that feels considered rather than disposable. These values actually resonate with European 18-24 year olds who are increasingly concerned about sustainability and conscious consumption, even while they are price-sensitive. The response is to make those values more visible and actionable inside the product.</p>

              <h3>5. 90-Day Product Priorities</h3>
              <ol>
                <li><strong>Sustainability filter and badge system:</strong> make it easy for users to filter by certified sustainable brands and show sustainability credentials on product cards. Resonates with European Gen Z values and differentiates from the competitor, which has a poor sustainability reputation.</li>
                <li><strong>Improved trend discovery for 18-24 users:</strong> this segment is driven by trends and social signals, not brand names. Improve the personalisation algorithm and add a trend-led discovery surface (what is popular this week in your city, style inspiration from real people).</li>
                <li><strong>Retention push for at-risk 18-24 users:</strong> identify users in this cohort who have not purchased in the last 60 days and run a targeted retention campaign with personalised recommendations and a first-order-back incentive.</li>
              </ol>

              <h3>6. Success Metrics</h3>
              <p><strong>Primary:</strong> conversion rate among 18-24 year olds recovers to the pre-competitor baseline within two quarters.</p>
              <p><strong>Secondary:</strong> repeat purchase rate among 18-24 users (we want retention, not just a one-time conversion).</p>
              <p><strong>Guardrail:</strong> average order value and brand partner satisfaction scores must not deteriorate. Zalando's premium positioning must remain intact even as we work to win back the younger segment.</p>
            `,
  },
};
