/**
 * Centralized SEO configuration for TechTitude Labs (https://techtitudelabs.com).
 * Pure data + helpers (no browser/React globals) so both the runtime <SeoManager />
 * and the Vite build-time per-route HTML prerenderer share one source of truth.
 */

export const SITE_URL = "https://techtitudelabs.com";
export const SITE_NAME = "TechTitude Labs";
export const SITE_LOCALE = "en_US";
export const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeo {
  /** Route path, e.g. "/services" */
  path: string;
  /** Canonical path (defaults to `path`; `/gateway` canonicalizes to `/`) */
  canonicalPath?: string;
  /** File written inside `dist/__seo/` during build (null = root `dist/index.html`) */
  prerenderFile: string | null;
  title: string;
  description: string;
  keywords: string[];
  ogImage: "/og-image.png" | "/og-academy.png" | "/og-studio.png";
  ogImageAlt: string;
  robots?: string;
  inSitemap?: boolean;
  sitemapPriority?: string;
  sitemapChangefreq?: "daily" | "weekly" | "monthly" | "yearly";
  breadcrumbs?: BreadcrumbItem[];
  /** Extra Schema.org nodes appended to the page's `@graph` */
  schemaNodes?: Record<string, unknown>[];
  /** Semantic HTML summary rendered inside <noscript> for JS-disabled crawlers */
  noscriptHeading?: string;
  noscriptSummary?: string;
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const ORGANIZATION_NODE: Record<string, unknown> = {
  "@type": ["Organization", "EducationalOrganization", "LocalBusiness"],
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["Techtitude Labs", "TechTitude Labs Academy", "TechTitude Labs Development Studio"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
  },
  image: `${SITE_URL}/og-image.png`,
  description:
    "TechTitude Labs is a hybrid technology academy and software development studio in Sri Lanka offering O/L & A/L ICT classes, coding & robotics workshops, and custom web, mobile, AI, and business automation engineering.",
  email: "techtitude.labs@gmail.com",
  telephone: "+94 74 074 7677",
  foundingDate: "2026",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thihariya",
    addressRegion: "Western Province",
    addressCountry: "LK",
  },
  areaServed: [
    { "@type": "Country", name: "Sri Lanka" },
    { "@type": "Place", name: "Worldwide" },
  ],
  sameAs: [
    "https://www.instagram.com/techtitude_labs/",
    "https://www.facebook.com/techtitudelabs/",
    "https://www.linkedin.com/company/techtitude-labs/",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+94 74 074 7677",
      email: "techtitude.labs@gmail.com",
      contactType: "customer service",
      availableLanguage: ["English", "Tamil", "Sinhala"],
    },
  ],
  founder: [
    { "@type": "Person", name: "Bashith Ahamed", jobTitle: "Founder & CEO" },
    { "@type": "Person", name: "Mohamed Mufassir", jobTitle: "Co-Founder" },
    { "@type": "Person", name: "Ahamed Ishrath", jobTitle: "Co-Founder" },
    { "@type": "Person", name: "Mohamed Musharraf", jobTitle: "Co-Founder" },
  ],
};

export const WEBSITE_NODE: Record<string, unknown> = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

const defaultCourseItems = [
  {
    name: "ICT — O/L (Grade 10 & 11) Hands-on Programme",
    description: "Full GCE O/L ICT syllabus coverage with practical sessions, past-paper practice, HTML, databases, and exam technique.",
  },
  {
    name: "Advanced Level (A/L) ICT Practicals & Theory",
    description: "Hands-on A/L ICT modules covering programming, networking, databases, and real-world engineering problem solving.",
  },
  {
    name: "Programming Foundations & Web Engineering",
    description: "Learn Python, JavaScript, HTML, CSS, React, and full-stack software development from first principles to deployed projects.",
  },
  {
    name: "Next-Gen AI, Machine Learning & Prompt Engineering",
    description: "Practical AI, machine learning foundations, and prompt engineering workflows for building modern applications.",
  },
  {
    name: "Introduction to Robotics & Embedded Systems",
    description: "Hands-on Arduino, sensors, IoT, and embedded systems projects for school and university learners.",
  },
  {
    name: "UI/UX Design & Final Year Project Mentorship",
    description: "Figma product design workflows and A–Z university final year project guidance from proposal to defense.",
  },
];

const defaultStudioServices = [
  {
    name: "Full-Stack Web Application Development",
    description: "Scalable business websites, SaaS platforms, portals, and e-commerce systems built with React, Next.js, TypeScript, and Node.js.",
  },
  {
    name: "Mobile App Engineering",
    description: "Cross-platform and native iOS & Android mobile apps using Flutter and modern cloud backends.",
  },
  {
    name: "AI, Machine Learning & Business Automation",
    description: "Custom AI integrations, n8n workflow automation, intelligent analytics pipelines, and operational automation.",
  },
  {
    name: "Cloud Architecture & DevOps",
    description: "AWS/GCP infrastructure, Docker, CI/CD pipelines, PostgreSQL, and zero-downtime cloud deployments.",
  },
  {
    name: "UI/UX & Product Design",
    description: "User research, interactive wireframing, design systems, and conversion-focused web & app interfaces.",
  },
  {
    name: "Dedicated Engineering Teams",
    description: "Agile developer team extension for startups and growing businesses shipping software faster.",
  },
];

const defaultAcademyFaqs = [
  {
    question: "Do I need to know the basics before joining?",
    answer: "Not for our practicals. We start from the absolute basics of theory with clear explanations and guide you into hands-on practicals.",
  },
  {
    question: "Are classes online or in-person?",
    answer: "We offer hybrid models. You can join live streams from anywhere in Sri Lanka or attend in-person sessions at our Thihariya campus.",
  },
  {
    question: "Do you provide certificates?",
    answer: "Yes. Based on our bootcamps and workshops, we provide a completion certificate for participants.",
  },
];

const defaultStudioFaqs = [
  {
    question: "How do I start a project with TechTitude Labs?",
    answer: "Send the form on our Development Contact page with New Project selected, along with your budget and timeline, or message us on WhatsApp.",
  },
  {
    question: "What happens after I send a project inquiry?",
    answer: "We schedule a discovery conversation to align on your goals, then draft the technical scope, architecture, timeline, and budget.",
  },
  {
    question: "Will I see progress before launch?",
    answer: "Yes. We build in short agile cycles with working builds you can preview and test at every milestone.",
  },
  {
    question: "Do you support the product after launch?",
    answer: "Yes. Every launch includes handoff documentation and a defined post-launch support window.",
  },
  {
    question: "What if I do not know which technology I need?",
    answer: "Describe the business problem you want to solve and our engineers will recommend the right architecture and stack.",
  },
];

export const SEO_ROUTES: RouteSeo[] = [
  {
    path: "/",
    canonicalPath: "/",
    prerenderFile: null,
    title: "TechTitude Labs | ICT Academy & Software Development Studio in Sri Lanka",
    description:
      "TechTitude Labs empowers innovators through two tracks: an Academy for O/L & A/L ICT, coding, AI & robotics, and a Development Studio building custom web, mobile, and AI software.",
    keywords: [
      "TechTitude Labs",
      "Techtitude Labs Sri Lanka",
      "ICT classes Sri Lanka",
      "O/L ICT practicals",
      "A/L ICT tuition",
      "software development company Sri Lanka",
      "web development agency Sri Lanka",
      "AI automation",
      "coding workshops Thihariya",
    ],
    ogImage: "/og-image.png",
    ogImageAlt: "TechTitude Labs — Academy & Software Development Studio in Sri Lanka",
    inSitemap: true,
    sitemapPriority: "1.0",
    sitemapChangefreq: "weekly",
    noscriptHeading: "TechTitude Labs — Where Learning Meets Innovation",
    noscriptSummary:
      "Choose your track at TechTitude Labs: explore TechTitude Labs Academy for Grade 6–11 O/L & A/L ICT, programming, robotics, and AI workshops, or partner with TechTitude Labs Development Studio for custom websites, web apps, mobile apps, and AI business automation.",
  },
  {
    path: "/gateway",
    canonicalPath: "/",
    prerenderFile: "gateway.html",
    title: "Welcome to TechTitude Labs | Choose Academy or Development",
    description:
      "One platform, two possibilities. Explore TechTitude Labs Academy for ICT & coding education, or TechTitude Labs Development for custom software and web engineering.",
    keywords: ["TechTitude Labs", "TechTitude Academy", "TechTitude Development", "ICT education", "custom software"],
    ogImage: "/og-image.png",
    ogImageAlt: "Welcome to TechTitude Labs — Academy & Development",
    inSitemap: false,
    noscriptHeading: "Welcome to TechTitude Labs",
    noscriptSummary: "Select TechTitude Labs Academy for ICT courses and workshops, or TechTitude Labs Development for custom software, websites, and AI engineering.",
  },

  // ==================== ACADEMY ====================
  {
    path: "/academy",
    prerenderFile: "academy.html",
    title: "TechTitude Labs Academy | O/L & A/L ICT, Programming, AI & Robotics",
    description:
      "Hands-on ICT education in Sri Lanka. Master Grade 6–11 O/L & A/L ICT practicals, Python, JavaScript, web development, robotics, and AI with industry mentors.",
    keywords: [
      "TechTitude Labs Academy",
      "O/L ICT classes Sri Lanka",
      "A/L ICT practicals",
      "ICT tuition Thihariya",
      "coding classes for students Sri Lanka",
      "robotics workshop Sri Lanka",
      "AI and programming courses",
    ],
    ogImage: "/og-academy.png",
    ogImageAlt: "TechTitude Labs Academy — Engineering the Next Generation of Tech Talent",
    inSitemap: true,
    sitemapPriority: "0.95",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
    ],
    noscriptHeading: "TechTitude Labs Academy — Engineering the Next Generation",
    noscriptSummary:
      "Project-based ICT and software engineering education for Grade 6 to A/L students and aspiring developers in Sri Lanka, covering O/L & A/L ICT practicals, Python, web development, AI, and robotics.",
  },
  {
    path: "/courses",
    prerenderFile: "courses.html",
    title: "ICT, Programming & AI Courses | Grade 6–11 O/L, A/L & Web Dev | TechTitude Labs",
    description:
      "Explore structured courses at TechTitude Labs Academy: Grade 6–11 O/L ICT, A/L ICT practicals, Web Engineering, Python, UI/UX Design, AI/ML, and university project mentorship.",
    keywords: [
      "O/L ICT course Sri Lanka",
      "A/L ICT syllabus practicals",
      "Grade 6 to 11 ICT classes",
      "web development course Sri Lanka",
      "Python programming course",
      "AI machine learning course for beginners",
      "final year project guidance Sri Lanka",
    ],
    ogImage: "/og-academy.png",
    ogImageAlt: "Courses at TechTitude Labs Academy",
    inSitemap: true,
    sitemapPriority: "0.9",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "Courses", path: "/courses" },
    ],
    schemaNodes: [
      {
        "@type": "ItemList",
        name: "TechTitude Labs Academy Courses",
        itemListElement: defaultCourseItems.map((c, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Course",
            name: c.name,
            description: c.description,
            provider: { "@id": ORG_ID },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: defaultAcademyFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
    noscriptHeading: "ICT, Web Development, Robotics & AI Courses",
    noscriptSummary:
      "Structured hands-on curriculums from Grade 6 Digital Literacy and GCE O/L & A/L ICT to Web Engineering, AI/ML, UI/UX Design, and Final Year Project Guidance.",
  },
  {
    path: "/workshops",
    prerenderFile: "workshops.html",
    title: "Hands-On ICT, Robotics & Coding Workshops in Sri Lanka | TechTitude Labs",
    description:
      "Join live hands-on workshops in Thihariya and online: GCE O/L ICT Number Systems & Logic Gates, Robotics & Arduino for school students, and Digital Skills for university students.",
    keywords: [
      "ICT workshops Sri Lanka",
      "GCE O/L ICT free workshop",
      "robotics workshop Thihariya",
      "Arduino workshop school students",
      "number systems logic gates workshop",
      "digital skills workshop university students",
    ],
    ogImage: "/og-academy.png",
    ogImageAlt: "Hands-On Tech & ICT Workshops at TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.85",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "Workshops", path: "/workshops" },
    ],
    noscriptHeading: "Hands-On Tech, Robotics & ICT Workshops",
    noscriptSummary:
      "Intensive instructor-led workshops with live practicals and completion certificates in O/L ICT, robotics, Arduino, HTML, and university digital skills.",
  },
  {
    path: "/builds",
    prerenderFile: "builds.html",
    title: "Class Gallery & Workshop Sessions | TechTitude Labs Academy",
    description:
      "Browse photos, highlights, and real student practical sessions from TechTitude Labs ICT, HTML, and robotics workshops in Thihariya, Sri Lanka.",
    keywords: [
      "TechTitude Labs class gallery",
      "ICT workshop photos Sri Lanka",
      "coding class highlights",
      "student workshop sessions Thihariya",
    ],
    ogImage: "/og-academy.png",
    ogImageAlt: "TechTitude Labs Academy Class Gallery",
    inSitemap: true,
    sitemapPriority: "0.7",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "Class Gallery", path: "/builds" },
    ],
    schemaNodes: [
      {
        "@type": "CollectionPage",
        name: "TechTitude Labs Class Gallery",
        description: "Photos and practical session moments from TechTitude Labs Academy workshops.",
      },
    ],
    noscriptHeading: "Class Gallery & Workshop Highlights",
    noscriptSummary: "Explore classroom moments, live practicals, and student builds from our ICT and robotics workshops.",
  },
  {
    path: "/student-showcase",
    prerenderFile: "student-showcase.html",
    title: "Student Projects & Innovation Lab Showcase | TechTitude Labs",
    description:
      "Discover real software, websites, OpenCV AI models, and Arduino robotics projects built by students at TechTitude Labs Academy.",
    keywords: [
      "student tech projects Sri Lanka",
      "Arduino robot arm student project",
      "OpenCV hand controlled car",
      "TechTitude Labs student showcase",
    ],
    ogImage: "/og-academy.png",
    ogImageAlt: "TechTitude Labs Student Innovation Lab Showcase",
    inSitemap: true,
    sitemapPriority: "0.7",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "Student Showcase", path: "/student-showcase" },
    ],
    schemaNodes: [
      {
        "@type": "CollectionPage",
        name: "TechTitude Labs Student Project Showcase",
        description: "Web apps, AI models, and embedded robotics builds created by Academy students.",
      },
    ],
    noscriptHeading: "Student Projects — Proof of Work",
    noscriptSummary: "See real websites, Arduino robotics builds, and OpenCV AI projects engineered by TechTitude Labs students.",
  },
  {
    path: "/academy/about",
    prerenderFile: "academy-about.html",
    title: "About TechTitude Labs Academy | Mission, Mentors & Story",
    description:
      "Meet the founders and mentors behind TechTitude Labs Academy in Thihariya, Sri Lanka — bridging school ICT theory with real-world software engineering.",
    keywords: ["About TechTitude Labs Academy", "TechTitude Labs founders", "ICT mentors Sri Lanka", "Thihariya tech academy"],
    ogImage: "/og-academy.png",
    ogImageAlt: "About TechTitude Labs Academy",
    inSitemap: true,
    sitemapPriority: "0.75",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "About Us", path: "/academy/about" },
    ],
    schemaNodes: [
      {
        "@type": "AboutPage",
        name: "About TechTitude Labs Academy",
        mainEntity: { "@id": ORG_ID },
      },
    ],
    noscriptHeading: "About TechTitude Labs Academy",
    noscriptSummary: "Founded in 2026 in Sri Lanka, TechTitude Labs combines real-world software studio practice with hands-on ICT and computer science education.",
  },
  {
    path: "/academy/contact",
    prerenderFile: "academy-contact.html",
    title: "Enroll & Contact TechTitude Labs Academy | Thihariya, Sri Lanka",
    description:
      "Enroll in Grade 6–11 O/L ICT, A/L ICT, programming, or robotics classes at TechTitude Labs Academy. Reach us via WhatsApp, phone, or online enrollment form.",
    keywords: ["enroll ICT classes Sri Lanka", "TechTitude Labs Academy contact", "Thihariya ICT class registration"],
    ogImage: "/og-academy.png",
    ogImageAlt: "Contact & Enroll at TechTitude Labs Academy",
    inSitemap: true,
    sitemapPriority: "0.8",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academy", path: "/academy" },
      { name: "Contact & Enrollment", path: "/academy/contact" },
    ],
    schemaNodes: [
      {
        "@type": "ContactPage",
        name: "Enroll at TechTitude Labs Academy",
        mainEntity: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        mainEntity: defaultAcademyFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
    noscriptHeading: "Enroll at TechTitude Labs Academy",
    noscriptSummary: "Apply for upcoming Saturday and Sunday ICT, coding, and workshop batches in Thihariya or online across Sri Lanka.",
  },

  // ==================== DEVELOPMENT STUDIO ====================
  {
    path: "/studio",
    prerenderFile: "studio.html",
    title: "Software & Web Development Studio | TechTitude Labs",
    description:
      "Partner with TechTitude Labs Development Studio to design, build, and scale custom websites, full-stack web apps, mobile apps, cloud backends, and AI automation.",
    keywords: [
      "software development studio Sri Lanka",
      "custom web development Sri Lanka",
      "React Next.js agency",
      "business website design Sri Lanka",
      "AI automation agency",
      "SaaS development team",
      "TechTitude Labs Development",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "TechTitude Labs Development Studio — Keep Your Software on Track to Scale",
    inSitemap: true,
    sitemapPriority: "0.95",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
    ],
    schemaNodes: [
      {
        "@type": "ProfessionalService",
        name: "TechTitude Labs Development Studio",
        url: `${SITE_URL}/studio`,
        provider: { "@id": ORG_ID },
        areaServed: ["Sri Lanka", "United States", "Worldwide"],
        serviceType: [
          "Custom Software Development",
          "Web Application Development",
          "Mobile App Development",
          "UI/UX Design",
          "AI & Business Automation",
        ],
      },
    ],
    noscriptHeading: "TechTitude Labs Development Studio",
    noscriptSummary:
      "Full-stack web development, mobile engineering, UI/UX design, cloud architecture, and AI automation built by agile engineering teams for businesses in Sri Lanka and worldwide.",
  },
  {
    path: "/services",
    prerenderFile: "services.html",
    title: "Software Development, Web App, Mobile & AI Services | TechTitude Labs",
    description:
      "End-to-end software engineering services: full-stack web apps, business websites, e-commerce, mobile apps, cloud & DevOps, UI/UX design, dedicated dev teams, and AI automation.",
    keywords: [
      "full-stack web development services",
      "mobile app development Sri Lanka",
      "e-commerce website development",
      "UI UX product design",
      "cloud DevOps services",
      "AI data engineering",
      "n8n business automation",
      "dedicated dev team",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "Software Engineering Services by TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.9",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "Services", path: "/services" },
    ],
    schemaNodes: [
      {
        "@type": "Service",
        name: "Software Engineering & Digital Product Services",
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "TechTitude Labs Development Services",
          itemListElement: defaultStudioServices.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.description,
            },
          })),
        },
      },
    ],
    noscriptHeading: "Software Engineering Services Tailored to Scale",
    noscriptSummary:
      "Full-Stack Web Development, Mobile App Engineering, Cloud Architecture & DevOps, UI/UX Product Design, Dedicated Dev Teams, and AI & Automation.",
  },
  {
    path: "/stack",
    prerenderFile: "stack.html",
    title: "Our Technology Stack | React, Next.js, Node.js, Python, Cloud & Flutter | TechTitude Labs",
    description:
      "Explore the modern engineering stack behind TechTitude Labs: React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, Go, GraphQL, AWS, Docker, PostgreSQL, Redis, and Flutter.",
    keywords: [
      "React Next.js development",
      "TypeScript Node.js backend",
      "Python FastAPI AI stack",
      "AWS Docker Kubernetes",
      "PostgreSQL Redis Flutter",
      "modern software tech stack",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "Modern Technology Stack at TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.8",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "Our Stack", path: "/stack" },
    ],
    noscriptHeading: "Modern Technologies We Master & Scale",
    noscriptSummary:
      "Production-ready frontend, backend, cloud, mobile, and automation technologies including React, Next.js, TypeScript, Node.js, Python, Go, AWS, Docker, PostgreSQL, and Flutter.",
  },
  {
    path: "/portfolio",
    prerenderFile: "portfolio.html",
    title: "Portfolio & Case Studies | Websites & Software Built by TechTitude Labs",
    description:
      "Explore real websites, web platforms, and digital products built by TechTitude Labs for real estate, landscaping, tree services, equipment rental, and global businesses.",
    keywords: [
      "TechTitude Labs portfolio",
      "software development case studies",
      "web design portfolio Sri Lanka",
      "business website examples",
      "real estate and service business websites",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "Case Studies & Portfolio — TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.9",
    sitemapChangefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "Case Studies & Portfolio", path: "/portfolio" },
    ],
    schemaNodes: [
      {
        "@type": "CollectionPage",
        name: "TechTitude Labs Case Studies & Portfolio",
        description: "Client websites, web applications, and digital products engineered by TechTitude Labs.",
      },
    ],
    noscriptHeading: "Real Work, Measurable Impact — Case Studies & Portfolio",
    noscriptSummary:
      "Browse live client websites and custom software engineered by TechTitude Labs across real estate, landscaping, tree services, fencing, equipment rental, and SaaS.",
  },
  {
    path: "/process",
    prerenderFile: "process.html",
    title: "Software Development Process & Delivery Blueprint | TechTitude Labs",
    description:
      "See how TechTitude Labs takes software, web, mobile, AI, and hardware products from Discovery & Scope through Design, Agile Core Build, Testing, and Launch & Support.",
    keywords: [
      "software development process",
      "agile product delivery",
      "UI UX prototyping workflow",
      "QA testing and cloud launch",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "Software Delivery Process at TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.75",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "Our Process", path: "/process" },
    ],
    schemaNodes: [
      {
        "@type": "HowTo",
        name: "How TechTitude Labs Builds and Ships Software Products",
        description: "Our 5-step engineering delivery blueprint from discovery to launch and ongoing support.",
        step: [
          { "@type": "HowToStep", position: 1, name: "Discovery & Scope", text: "Define constraints, goals, technical scope, architecture draft, timeline, and budget." },
          { "@type": "HowToStep", position: 2, name: "Design & Prototyping", text: "Create interactive UI prototypes, design systems, and architecture blueprints." },
          { "@type": "HowToStep", position: 3, name: "Core Build", text: "Iterative agile development sprints with regular demos and working milestones." },
          { "@type": "HowToStep", position: 4, name: "Testing & Validation", text: "Functional, security, performance, and edge-case QA before launch." },
          { "@type": "HowToStep", position: 5, name: "Launch & Support", text: "Production deployment, handoff documentation, and post-launch support." },
        ],
      },
    ],
    noscriptHeading: "The Blueprint to Execution — Our Delivery Process",
    noscriptSummary: "Five structured engineering stages: Discovery & Scope, Design & Prototyping, Core Build, Testing & Validation, and Launch & Support.",
  },
  {
    path: "/studio/about",
    prerenderFile: "studio-about.html",
    title: "About TechTitude Labs Development Studio | Leadership & Culture",
    description:
      "Meet the software engineers, designers, and founders behind TechTitude Labs Development Studio — crafting reliable, scalable digital products from Sri Lanka for clients worldwide.",
    keywords: [
      "About TechTitude Labs Development",
      "software engineering team Sri Lanka",
      "TechTitude Labs leadership",
      "remote-first dev agency",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "About TechTitude Labs Development Studio",
    inSitemap: true,
    sitemapPriority: "0.75",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "About Us", path: "/studio/about" },
    ],
    schemaNodes: [
      {
        "@type": "AboutPage",
        name: "About TechTitude Labs Development Studio",
        mainEntity: { "@id": ORG_ID },
      },
    ],
    noscriptHeading: "Engineering the Future Together — About Development Studio",
    noscriptSummary: "Meet our founders and engineering leadership delivering scalable software, web platforms, and AI systems.",
  },
  {
    path: "/studio/contact",
    prerenderFile: "studio-contact.html",
    title: "Start a Software Project | Contact TechTitude Labs Development",
    description:
      "Ready to build a website, web app, mobile app, or AI automation system? Request a quote or schedule a discovery call with TechTitude Labs Development Studio.",
    keywords: [
      "hire web developers Sri Lanka",
      "request software project quote",
      "contact TechTitude Labs Development",
      "build a business website Sri Lanka",
    ],
    ogImage: "/og-studio.png",
    ogImageAlt: "Start a Project with TechTitude Labs Development",
    inSitemap: true,
    sitemapPriority: "0.85",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Development Studio", path: "/studio" },
      { name: "Contact", path: "/studio/contact" },
    ],
    schemaNodes: [
      {
        "@type": "ContactPage",
        name: "Contact TechTitude Labs Development Studio",
        mainEntity: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        mainEntity: defaultStudioFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
    noscriptHeading: "Start Your Software Project with TechTitude Labs",
    noscriptSummary: "Send your project scope, timeline, and budget or connect via WhatsApp and email to start building.",
  },

  // ==================== SHARED / ADMIN ====================
  {
    path: "/contact",
    prerenderFile: "contact.html",
    title: "Contact TechTitude Labs | Academy Enrollments & Software Inquiries",
    description:
      "Get in touch with TechTitude Labs in Thihariya, Sri Lanka for ICT course enrollments, workshops, or custom software and web development projects.",
    keywords: ["contact TechTitude Labs", "TechTitude Labs WhatsApp", "TechTitude Labs email", "Thihariya Sri Lanka"],
    ogImage: "/og-image.png",
    ogImageAlt: "Contact TechTitude Labs",
    inSitemap: true,
    sitemapPriority: "0.8",
    sitemapChangefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
    schemaNodes: [
      {
        "@type": "ContactPage",
        name: "Contact TechTitude Labs",
        mainEntity: { "@id": ORG_ID },
      },
    ],
    noscriptHeading: "Contact TechTitude Labs",
    noscriptSummary: "Reach us by email (techtitude.labs@gmail.com), phone (+94 74 074 7677), WhatsApp, or our online inquiry forms for Academy or Development Studio.",
  },
  {
    path: "/admin",
    prerenderFile: "admin.html",
    title: "Admin Dashboard | TechTitude Labs",
    description: "TechTitude Labs internal administration portal.",
    keywords: [],
    ogImage: "/og-image.png",
    ogImageAlt: "TechTitude Labs Admin Dashboard",
    robots: "noindex, nofollow",
    inSitemap: false,
  },
];

export function normalizePath(pathname: string): string {
  const clean = pathname.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  return clean;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const norm = normalizePath(pathname);
  if (norm.startsWith("/admin")) {
    return SEO_ROUTES.find((r) => r.path === "/admin")!;
  }
  return SEO_ROUTES.find((r) => r.path === norm) ?? SEO_ROUTES[0];
}

export function canonicalUrlOf(seo: RouteSeo): string {
  const p = seo.canonicalPath ?? seo.path;
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

export function buildJsonLd(seo: RouteSeo, extraNodes: Record<string, unknown>[] = []): Record<string, unknown> {
  const canonical = canonicalUrlOf(seo);
  const graph: Record<string, unknown>[] = [
    ORGANIZATION_NODE,
    WEBSITE_NODE,
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}${seo.ogImage}`,
      },
    },
  ];

  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: seo.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: b.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${b.path}`,
      })),
    });
  }

  if (seo.schemaNodes) {
    graph.push(...seo.schemaNodes);
  }
  if (extraNodes.length > 0) {
    graph.push(...extraNodes);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildSitemapXml(lastmod: string): string {
  const entries = SEO_ROUTES.filter((r) => r.inSitemap);
  const lines = entries.map((r) => {
    const loc = canonicalUrlOf(r);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${r.sitemapChangefreq ?? "weekly"}</changefreq>`,
      `    <priority>${r.sitemapPriority ?? "0.7"}</priority>`,
      "  </url>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...lines,
    "</urlset>",
    "",
  ].join("\n");
}
