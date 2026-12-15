export default {
  id: "case-study-flipkart",
  title: "Case Study: Flipkart Success Metrics",
  duration: "15-20 min",
  isCaseStudy: true,
  brand: "Flipkart",
  name: "Defining success for Flipkart",
  skill: "Metrics",
  logo: "flipkart",
  color: "#2365ef",
  position: 10,
  category: "E-commerce & Fashion",
  scenario: {
    title: "Flipkart: How Would You Define and Measure Success?",
    context: `Flipkart is India's largest e-commerce marketplace with over 400 million registered users. It operates as a two-sided marketplace, creating value for customers who buy products and sellers who list and fulfil orders. You have just joined as a senior PM. In your first week, the CPO asks you: "How would you define success for Flipkart, and what metrics would you track?"`,
    prompt: `In your answer, address the following:
1. Start with a clarifying question. Is this about Flipkart as a whole business or a specific product area?
2. Frame Flipkart's business model and who the key stakeholders are.
3. Define a North Star Metric and explain why you chose it.
4. List the supporting metrics across customer growth, seller health, revenue, and operations.
5. Map the buyer journey and identify key leading indicators at each stage.
6. Identify guardrail metrics you would monitor to avoid optimising the wrong thing.
7. Discuss at least two trade-offs you would consider when making product decisions.`,
    rubric: [
      {
        dimension: "Clarifying Question",
        strong:
          "Asks whether the question is about overall business success or a specific feature or initiative before diving in. This shows structured thinking and avoids answering the wrong question.",
        weak: "Jumps straight into metrics without establishing scope.",
      },
      {
        dimension: "Business Model Framing",
        strong:
          "Identifies Flipkart as a two-sided marketplace with three stakeholders: customers (discover and buy products), sellers (access buyers and fulfilment infrastructure), and Flipkart (sustainable revenue and trust). States that success means all three grow together.",
        weak: "Treats Flipkart as a simple retail site without acknowledging the marketplace dynamics and seller side.",
      },
      {
        dimension: "North Star Metric",
        strong:
          "Chooses Successful Orders Delivered and explains why: it captures value for all three stakeholders at once. A successful delivery means the customer found the right product, trusted the platform, the seller fulfilled it, and logistics worked. It is a leading indicator of revenue and a lagging indicator of platform health.",
        weak: "Chooses GMV or revenue as the North Star, which are business outcomes not user value metrics, or picks DAU which does not reflect whether Flipkart is actually delivering value.",
      },
      {
        dimension: "Metric Coverage",
        strong:
          "Covers all five areas: customer growth (MAU, repeat purchase rate, retention), seller health (active sellers, seller retention, fulfilment success rate), revenue (GMV, contribution margin), operations (on-time delivery rate, product availability, COD success rate), and customer experience (CSAT, NPS).",
        weak: "Only covers customer-side metrics and ignores seller health or operational efficiency.",
      },
      {
        dimension: "Buyer Funnel and Leading Metrics",
        strong:
          "Maps the buyer journey step by step (open app, search, listing page, product detail, add to cart, checkout, payment, delivery) and identifies a leading metric at each step: search success rate, listing to detail CTR, add-to-cart rate, checkout completion rate, payment success rate, delivery success rate.",
        weak: "Lists metrics without connecting them to the funnel or explaining why they are leading indicators.",
      },
      {
        dimension: "Guardrail Metrics",
        strong:
          "Identifies at least three guardrail metrics that prevent optimising one thing at the cost of another: return rate and refund rate (customer trust), order cancellation rate and late delivery rate (delivery quality), payment failure rate (platform health).",
        weak: "Does not identify guardrails, or identifies only one without explaining what it guards against.",
      },
      {
        dimension: "Trade-offs",
        strong:
          "Discusses real trade-offs: if GMV grows through aggressive discounting but contribution margin falls, prioritise profitability; if faster delivery increases damaged goods or return rates, prioritise quality over speed; if seller acquisition grows but catalog quality falls, prioritise high-quality sellers over volume.",
        weak: "States generic trade-offs without grounding them in Flipkart's specific business context.",
      },
    ],
    modelAnswer: `
              <h3>1. Clarifying Question</h3>
              <p>Before I define success, I want to clarify: are we evaluating Flipkart as an overall business, or are we evaluating the success of a specific product area or initiative? This changes what metrics matter most.</p>
              <p>For this answer, I will assume we are evaluating overall business success.</p>

              <h3>2. Business Model and Stakeholders</h3>
              <p>Flipkart is a two-sided marketplace. It creates value for three groups:</p>
              <ul>
                <li><strong>Customers:</strong> discover and purchase products conveniently.</li>
                <li><strong>Sellers:</strong> access millions of buyers along with payment, logistics, and fulfilment infrastructure.</li>
                <li><strong>Flipkart:</strong> generates sustainable revenue while maintaining customer trust.</li>
              </ul>
              <p>I would define success only when all three stakeholders grow together. Optimising for one at the cost of another is not sustainable.</p>

              <h3>3. North Star Metric: Successful Orders Delivered</h3>
              <p>I would choose Successful Orders Delivered as the North Star because it reflects value delivered to all three stakeholders at once. A successful delivery means the customer found the right product and trusted Flipkart enough to buy, the seller fulfilled the order, and the logistics network delivered it on time. It predicts long-term revenue without being a revenue metric itself.</p>

              <h3>4. Supporting Metrics</h3>
              <p><strong>Customer Growth:</strong> Monthly Active Customers, Repeat Purchase Rate, Customer Retention Rate.</p>
              <p><strong>Seller Health:</strong> Monthly Active Sellers, Seller Retention Rate, Seller Fulfilment Success Rate.</p>
              <p><strong>Revenue:</strong> Gross Merchandise Value (GMV), Contribution Margin.</p>
              <p><strong>Operations:</strong> On-Time Delivery Rate, Product Availability Rate, Cash on Delivery Success Rate.</p>
              <p><strong>Customer Experience:</strong> CSAT, NPS.</p>

              <h3>5. Buyer Journey and Leading Metrics</h3>
              <p>Open App → Search → Product Listing Page → Product Detail Page → Add to Cart → Checkout → Payment → Order Confirmation → Delivery.</p>
              <p>Key leading metrics at each stage: Search Success Rate, Listing to Detail CTR, Add-to-Cart Rate, Checkout Completion Rate, Payment Success Rate, Delivery Success Rate. These tell me where customers are dropping off before the North Star Metric is impacted.</p>

              <h3>6. Guardrail Metrics</h3>
              <p><strong>Customer trust:</strong> Return Rate, Refund Rate, Wrong or Damaged Product Rate.</p>
              <p><strong>Delivery quality:</strong> Order Cancellation Rate, Late Delivery Rate.</p>
              <p><strong>Platform health:</strong> Payment Failure Rate, Customer Support Resolution Time.</p>
              <p>These ensure that improvements in one area do not silently damage the customer experience.</p>

              <h3>7. Trade-offs</h3>
              <ul>
                <li>If GMV grows through aggressive discounting but Contribution Margin falls significantly, prioritise sustainable profitability over short-term GMV.</li>
                <li>If faster delivery increases damaged goods or return rates, prioritise delivery quality before adding more speed.</li>
                <li>If seller acquisition grows rapidly but catalog quality falls, prioritise high-quality sellers over volume.</li>
              </ul>
              <p>The goal is not to maximise a single metric but to build a healthy marketplace where customers receive value, sellers grow successfully, and Flipkart achieves sustainable growth.</p>
            `,
  },
};
