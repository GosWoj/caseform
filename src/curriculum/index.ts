import what_is_pm from "./lessons/what-is-pm";
import intro_metrics from "./lessons/intro-metrics";
import pm_frameworks from "./lessons/pm-frameworks";
import north_star_metrics from "./lessons/north-star-metrics";
import ab_testing from "./lessons/ab-testing";
import prioritization from "./lessons/prioritization";
import case_study_spotify from "./cases/case-study-spotify";
import case_study_linkedin from "./cases/case-study-linkedin";
import case_study_chess from "./cases/case-study-chess";
import case_study_fotmob from "./cases/case-study-fotmob";
import case_study_cricbuzz from "./cases/case-study-cricbuzz";
import case_study_flipkart from "./cases/case-study-flipkart";
import case_study_swiggy from "./cases/case-study-swiggy";
import case_study_notion from "./cases/case-study-notion";
import case_study_revolut from "./cases/case-study-revolut";
import case_study_zalando from "./cases/case-study-zalando";
import case_study_slack from "./cases/case-study-slack";
import case_study_netflix from "./cases/case-study-netflix";
import case_study_airbnb from "./cases/case-study-airbnb";
import case_study_google_maps from "./cases/case-study-google-maps";
import case_study_figma from "./cases/case-study-figma";
import product_strategy from "./lessons/product-strategy";
export const CASEFORM_DATA = {
  levels: [
    {
      id: "beginner",
      title: "Beginner",
      subtitle: "I don't know what a PM does",
      description:
        "Covers: what is PM, key definitions, intro to metrics, basic frameworks",
      icon: "🌱",
      topics: [what_is_pm, intro_metrics, pm_frameworks],
    },
    {
      id: "intermediate",
      title: "Intermediate",
      subtitle: "I have some idea about PM",
      description:
        "Covers: metrics deep-dive, frameworks (HEART, RICE, AARRR), prioritization, A/B testing",
      icon: "📈",
      topics: [north_star_metrics, ab_testing, prioritization],
    },
    {
      id: "advanced",
      title: "Advanced",
      subtitle: "I want to practice real scenarios",
      description:
        "Covers: product sense case studies, scenario-based justification, company strategy analysis",
      icon: "🚀",
      topics: [
        case_study_spotify,
        case_study_linkedin,
        case_study_chess,
        case_study_fotmob,
        case_study_cricbuzz,
        case_study_flipkart,
        case_study_swiggy,
        case_study_notion,
        case_study_revolut,
        case_study_zalando,
        case_study_slack,
        case_study_netflix,
        case_study_airbnb,
        case_study_google_maps,
        case_study_figma,
        product_strategy,
      ],
    },
  ],
  resources: [
    {
      category: "Articles & Blogs",
      items: [
        {
          title: "Lenny: Choosing Your North Star Metric",
          url: "https://www.lennysnewsletter.com/p/choosing-your-north-star-metric",
          description:
            "Lenny's breakdown of how to pick the right North Star Metric, with examples from Airbnb, Slack, and more.",
        },
        {
          title: "Amplitude: The North Star Checklist",
          url: "https://amplitude.com/books/north-star/the-north-star-checklist",
          description:
            "A practical checklist from Amplitude's North Star Playbook to validate and refine your North Star Metric.",
        },
        {
          title: "Stratechery: Aggregation Theory",
          url: "https://stratechery.com/2015/aggregation-theory/",
          description:
            "Ben Thompson's foundational free essay on how internet companies build lasting product advantages.",
        },
        {
          title: "Ken Norton: Leading Cross-Functional Teams",
          url: "https://www.bringthedonuts.com/essays/leading-cross-functional-teams.html",
          description:
            "How PMs lead teams they don't manage, by the author of How to Hire a Product Manager.",
        },
      ],
    },
    {
      category: "Books",
      items: [
        {
          title: "Inspired, Marty Cagan",
          url: "https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/",
          description:
            "The PM bible. Covers how top tech companies build products.",
        },
        {
          title: "Continuous Discovery Habits, Teresa Torres",
          url: "https://www.amazon.com/Continuous-Discovery-Habits-Discover-Products/dp/1736633309",
          description:
            "The modern framework for user research integrated into product development.",
        },
        {
          title: "Good Strategy Bad Strategy, Rumelt",
          url: "https://www.amazon.com/Good-Strategy-Bad-Difference-Matters/dp/0307886239",
          description:
            "The clearest book on what strategy actually is, and isn't.",
        },
        {
          title: "Agile Product Management with Scrum, Roman Pichler",
          url: "https://www.amazon.de/-/en/Agile-Product-Management-Scrum-Addison-Wesley/dp/0321605780",
          description:
            "How to apply Scrum as a Product Owner, practical and concise.",
        },
      ],
    },
    {
      category: "Tools & Calculators",
      items: [
        {
          title: "Evan Miller: A/B Test Sample Size Calculator",
          url: "https://www.evanmiller.org/ab-testing/sample-size.html",
          description:
            "Free calculator for determining how many users you need in each variant before running an A/B test.",
        },
      ],
    },
  ],
};
