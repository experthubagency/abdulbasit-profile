export const site = {
  name: "Abdulbasit",
  fullName: "Abubakar Abdulbasit",
  url: "https://www.abdulbasitabubakar.cv",
  domain: "abdulbasitabubakar.cv",
  title: "Abdulbasit | Website Designer and Executive CV Strategist",
  description:
    "Website designer, e-commerce specialist, digital marketer, brand designer, and executive CV and LinkedIn strategist. Built in Nigeria, working worldwide.",
  positioning: [
    "Website Designer",
    "E-commerce Specialist",
    "Digital Marketer",
    "Brand Designer",
    "Executive CV & LinkedIn Strategist",
  ],
  footerLine: "Abdulbasit. Built in Nigeria, working worldwide.",
} as const;

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const whatsappUrl = "https://wa.me/2347026222049";

export const socials: SocialLink[] = [
  {
    label: "WhatsApp",
    href: whatsappUrl,
    handle: "+2347026222049",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdulbasit-abubakar-32a1a33b7",
    handle: "abdulbasit-abubakar",
  },
  {
    label: "X",
    href: "https://x.com/branddcorex",
    handle: "@branddcorex",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/mystiqueabdulbasit",
    handle: "@mystiqueabdulbasit",
  },
 {
    label: "Fiverr",
    href: "https://www.fiverr.com/sohmad_expert",
    handle: "@sohmad_expert",
  },
];

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
  { label: "Career", href: "/executive-cv" },
];

export const hero = {
  badge: "Available for Q1 2027 Projects",
  headline:
    "Digital storefronts, sharp brands, and executive positioning built to convert.",
  subheadline:
    "I partner with founders, e-commerce brands, and executives to turn messy ideas into structured, high-performing digital experiences.",
  primaryLabel: "View Selected Work",
  primaryHref: "/work",
  secondaryLabel: "Chat on WhatsApp",
  secondaryHref: whatsappUrl,
};

export const aboutHeadline =
  "I build digital storefronts, sharp brands, and executive positioning that actually convert.";

/* Bio source text. Rendered word for word on /about. Do not edit. */
export const bio: string[] = [
  "My name is Abubakar Abdulbasit. I am a Civil Engineering graduate, digital brand designer, and executive resume strategist driven by a simple conviction: real capability should never be overlooked because of poor presentation.",
  "My path into digital design started out of necessity. When I turned to freelancing on Fiverr to build financial independence, I expected a way to earn a living. What I found instead was an obsession with problem solving. I fell in love with taking an abstract business idea, applying the structural discipline I learned in engineering, and shaping it into a clear, high converting digital storefront that earns trust and drives revenue.",
  "Along the way, I discovered a second calling that became deeply personal. Earlier in my career, I was rejected from an opportunity I genuinely wanted. It was not because I lacked the work ethic or the skill, but because I relied on a generic, AI generated resume that failed to communicate my real value. Watching capable professionals face silence when they are betting everything on hope is a helplessness I never want anyone else to experience, not even a stranger.",
  "That moment pushed me to master the architecture of executive resume strategy and LinkedIn positioning. Today, I combine technical execution across HTML, CSS, JavaScript, Next.js, JSON, Framer, and Shopify with conversion strategy and sharp career storytelling. Over the years, I have helped founders launch authoritative brand websites and guided professionals across healthcare, cybersecurity, engineering, and corporate leadership into rooms they once thought were out of reach.",
  "Whether I am building a flagship e-commerce store or structuring an executive career dossier from scratch, my goal remains the same: to create work with lasting structure, clarity, and measurable impact.",
];

export interface Service {
  id: string;
  number: string;
  title: string;
  body: string;
  href?: string;
  hrefLabel?: string;
}

export const services: Service[] = [
  {
    id: "web-design",
    number: "01",
    title: "Web Design & Interactive Development",
    body: "Custom websites, high-converting landing pages, and scrollytelling product experiences. Built clean with HTML, CSS, JavaScript, JSON, Framer, WordPress, Squarespace, and Wix so every page loads fast and looks editorial on any screen.",
  },
  {
    id: "ecommerce",
    number: "02",
    title: "E-Commerce & Conversion Optimization",
    body: "Full storefront builds, theme customization, and technical audits designed to turn browsers into buyers. Includes hands-on experience with Shopify (OS 2.0 themes, Liquid, technical SEO, robots.txt, schema markup, Google Search Console, Klaviyo, and POS setup).",
  },
  {
    id: "brand-marketing",
    number: "03",
    title: "Brand Design & Digital Marketing",
    body: "Minimalist visual identities, sharp campaign assets, and clear digital positioning. No cluttered templates or trend-chasing, just cohesive brand systems that build immediate trust.",
  },
  {
    id: "executive-cv",
    number: "04",
    title: "Executive CVs & LinkedIn Strategy",
    body: "Board-ready documentation, executive CVs, and LinkedIn profile positioning crafted for senior leaders who need their track record to read with clarity and authority.",
    href: "/executive-cv",
    hrefLabel: "See the career page",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Audit & Strategy",
    body: "We strip away the noise, pinpoint what is holding your site or brand back, and map out a clear structure before writing a single line of code.",
  },
  {
    number: "02",
    title: "Design & Rapid Build",
    body: "I turn the strategy into an interactive, high-contrast layout and ship a clean, responsive build without dragging timelines out for months.",
  },
  {
    number: "03",
    title: "Launch & Optimize",
    body: "Everything goes live on reliable infrastructure with proper SEO, speed checks, and clean handoff so you can scale without breaking anything.",
  },
];

export type ProjectCategory =
  | "E-Commerce Concepts"
  | "Web Apps & SaaS"
  | "Client Brands";

export const projectCategories: ProjectCategory[] = [
  "E-Commerce Concepts",
  "Web Apps & SaaS",
  "Client Brands",
];

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  url: string;
  summary: string;
  tags: string[];
  /* Optional screenshot, e.g. "/images/work/velora-fashion.webp". Leave out to show the editorial placeholder. */
  image?: string;
}

const conceptTags = ["Concept", "Scrollytelling", "Vercel"];

export const projects: Project[] = [
  {
    slug: "velora-fashion",
    title: "Velora Fashion",
    category: "E-Commerce Concepts",
    url: "https://velora-fashion-five.vercel.app",
    summary:
      "A fashion concept storefront with interactive and 3D scrollytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/velora-fashion.png",
  },
  {
    slug: "veloura-pro",
    title: "Veloura Pro",
    category: "E-Commerce Concepts",
    url: "https://veloura-pro.vercel.app",
    summary:
      "An interactive concept storefront built around scroll-led product storytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/veloura-pro.png",
  },
  {
    slug: "formrun",
    title: "Formrun",
    category: "E-Commerce Concepts",
    url: "https://formrun-gamma.vercel.app",
    summary:
      "An interactive concept storefront with 3D scrollytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/formrun.png",
  },
  {
    slug: "footwear-concept",
    title: "Footwear Concept",
    category: "E-Commerce Concepts",
    url: "https://footwear-concept.vercel.app",
    summary:
      "A footwear concept storefront that presents the product through interactive scrollytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/footwear-concept.png",
  },
  {
    slug: "forme-home-decor",
    title: "Forme Home Decor",
    category: "E-Commerce Concepts",
    url: "https://forme-homedecor-concept-brand.vercel.app",
    summary:
      "A home decor concept brand with an interactive storefront experience, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/forme-home-decor.png",
  },
  {
    slug: "saffron-fire",
    title: "Saffron Fire",
    category: "E-Commerce Concepts",
    url: "https://safron-fire-concept-brand.vercel.app",
    summary:
      "A concept brand storefront with interactive scrollytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/saffron-fire.png",
  },
  {
    slug: "afterglow",
    title: "Afterglow",
    category: "E-Commerce Concepts",
    url: "https://afterglow-concept-brand.vercel.app",
    summary:
      "A concept brand storefront with interactive scrollytelling, live on Vercel.",
    tags: conceptTags,
    image: "/images/work/afterglow.png",
  },
  {
    slug: "siteinsightpro",
    title: "SiteInsightPro",
    category: "Web Apps & SaaS",
    url: "https://siteinsightpro.lovable.app",
    summary: "A custom website auditing tool, built as a working SaaS prototype.",
    tags: ["Web app", "SaaS prototype", "Auditing"],
  },
  {
    slug: "jobflow",
    title: "JobFlow",
    category: "Web Apps & SaaS",
    url: "https://theohiring.lovable.app",
    summary: "A job-board web application prototype.",
    tags: ["Web app", "SaaS prototype", "Job board"],
  },
  {
    slug: "salaam-apparels",
    title: "Salaam Apparels",
    category: "Client Brands",
    url: "https://officalsalaam.com",
    summary: "A live client storefront for an apparel brand.",
    tags: ["Client work", "Storefront", "Apparel"],
  },
  {
    slug: "fibra-nomada",
    title: "Fibra Nomada",
    category: "Client Brands",
    url: "https://fibranomada.com",
    summary: "A live client storefront and brand site.",
    tags: ["Client work", "Storefront", "Brand"],
    image: "/images/work/fibra-nomada.png",
  },
];

export interface Insight {
  slug: string;
  topic: string;
  title: string;
  blurb: string;
}

export const insightsIntro =
  "A clean, minimalist editorial grid for short notes, breakdowns, and perspectives on web design, e-commerce conversion, freelancing, and executive positioning.";

export const insights: Insight[] = [
  {
    slug: "web-design",
    topic: "Web Design",
    title: "Structure before style",
    blurb: "Short notes on layout, hierarchy, and what to cut from a page.",
  },
  {
    slug: "ecommerce-conversion",
    topic: "E-Commerce Conversion",
    title: "What holds a storefront back",
    blurb: "Breakdowns of the details that stop browsers from becoming buyers.",
  },
  {
    slug: "freelancing",
    topic: "Freelancing",
    title: "Working directly with founders",
    blurb: "Perspectives on shipping fast and keeping scope clear.",
  },
  {
    slug: "executive-positioning",
    topic: "Executive Positioning",
    title: "Say what your record proves",
    blurb: "Ideas on CVs and LinkedIn profiles that read with authority.",
  },
];

export const careerPage = {
  headline: "Executive CVs and LinkedIn strategy.",
  intro:
    "Board-ready documentation, executive CVs, and LinkedIn profile positioning crafted for senior leaders who need their track record to read with clarity and authority.",
  coverage: [
    {
      title: "Executive CV",
      body: "A structured, board-ready document that states your record plainly and leads with measurable impact.",
    },
    {
      title: "LinkedIn positioning",
      body: "A profile rebuilt around the role you want next, so the right people understand your value in seconds.",
    },
    {
      title: "Career storytelling",
      body: "A clear narrative across your experience, written in your voice and free of generic filler.",
    },
  ],
  proof:
    "I have guided professionals across healthcare, cybersecurity, engineering, and corporate leadership into rooms they once thought were out of reach.",
};

export const contact = {
  headline: "Have a project in mind?",
  subtext:
    "Send a quick message on WhatsApp or connect on LinkedIn, X, and Instagram. Let us build something sharp.",
  buttonLabel: "Start a Conversation",
  buttonHref: whatsappUrl,
};
