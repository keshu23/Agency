// ============================================================
// CENTRAL SITE CONFIGURATION — edit everything about the site here.
// Agency name, contact details, services, founders, portfolio,
// pricing, FAQs, insights, testimonials and socials all live here.
// ============================================================
import {
    Sparkles,
    MessagesSquare,
    Timer,
    LifeBuoy,
    Gem,
    HeartHandshake,
    Layers,
    SlidersHorizontal,
} from "lucide-react";

export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://agency0101.vercel.app";

// ---------- Brand & contact ----------
export const agency = {
    name: "Agency0101",
    tagline: "Your Partner in Digital Growth.",
    // PLACEHOLDER: Update NEXT_PUBLIC_AGENCY_EMAIL or replace once custom domain mailbox (e.g. hello@agency0101.com) is provisioned
    email: process.env.NEXT_PUBLIC_AGENCY_EMAIL || "contact@agency0101.com",
    emailIsPlaceholder: !process.env.NEXT_PUBLIC_AGENCY_EMAIL,
    whatsappDisplay: "+91 90983 56185",
    whatsappLink:
        "https://wa.me/919098356185?text=Hi%20Agency0101%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    whatsappContactName: "Keshav Jha",
    location: "New Delhi, India",
    socials: [
        {
            label: "Instagram",
            icon: "Instagram",
            url: "https://instagram.com",
            isPlaceholder: true,
        },
        {
            label: "Facebook",
            icon: "Facebook",
            url: "https://facebook.com",
            isPlaceholder: true,
        },
        {
            label: "LinkedIn",
            icon: "Linkedin",
            url: "https://linkedin.com",
            isPlaceholder: true,
        },
        {
            label: "X (Twitter)",
            icon: "Twitter",
            url: "https://x.com",
            isPlaceholder: true,
        },
    ],
};

// ---------- Navigation ----------
export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Pricing", href: "#pricing" },
    { label: "Our Team", href: "#team" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
];

// ---------- Hero ----------
export const hero = {
    lines: [
        { text: "We Build" },
        { text: "Digital Experiences", gradient: true },
        { text: "That Grow Businesses." },
    ],
    sub: "We combine technology, creativity and digital strategy to help businesses grow — from websites and mobile apps to social media, customer support, video and design.",
    trustLine: "Your Partner in Digital Growth.",
    image: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/3802f4f97886a76252915615e95af5f7ce0dc0b9ebbb83c5483607a1ce7577d2.jpeg",
};

// ---------- Trusted By (Client Logo Strip) ----------
// PLACEHOLDER: Replace with real client logos and names when approved for public display.
export const trustedBy = [
    {
        id: "client-slot-1",
        name: "Client Partner 01",
        sector: "E-Commerce & Retail",
        isPlaceholder: true,
    },
    {
        id: "client-slot-2",
        name: "Client Partner 02",
        sector: "B2B Advisory",
        isPlaceholder: true,
    },
    {
        id: "client-slot-3",
        name: "Client Partner 03",
        sector: "Mobile & Fitness",
        isPlaceholder: true,
    },
    {
        id: "client-slot-4",
        name: "Client Partner 04",
        sector: "D2C Lifestyle",
        isPlaceholder: true,
    },
];

// ---------- Marquee ----------
export const marqueeItems = [
    "Website Development",
    "Mobile Apps",
    "Social Media Management",
    "Customer Support",
    "Video Editing",
    "Photo Editing",
    "Graphic Design",
    "Digital Strategy",
];

// ---------- Services ----------
export const services = [
    {
        id: "website-development",
        title: "Website Development",
        icon: "Code2",
        tag: "Architecture",
        timeline: "2 – 5 weeks",
        startingAt: "Starting at ₹25,000",
        description:
            "High-performance business websites, landing pages, portfolio sites and e-commerce stores that look premium and convert visitors.",
        deliverables: [
            "Business & portfolio websites",
            "High-converting landing pages",
            "E-commerce storefronts",
            "SEO-ready & fully responsive builds",
        ],
        deepDiveDeliverables: [
            "Discovery workshop & sitemap architecture",
            "Custom responsive UI in dark or light brand themes",
            "Next.js / ASP.NET Core / Laravel backend & CMS integration",
            "Technical SEO, Open Graph tags, sitemap & Core Web Vitals tuning",
            "Analytics setup, form integrations & post-launch handover docs",
        ],
        techStack: [
            "Next.js",
            "React",
            "Tailwind CSS",
            "ASP.NET Core",
            "FastAPI",
            "Laravel",
            "PostgreSQL",
        ],
        relatedProjectId: "proj-1",
    },
    {
        id: "mobile-app-development",
        title: "Mobile App Development",
        icon: "Smartphone",
        tag: "Ecosystems",
        timeline: "4 – 10 weeks",
        startingAt: "Starting at ₹55,000",
        description:
            "Android and iOS applications built end-to-end — from concept and design to store submission and ongoing updates.",
        deliverables: [
            "Android & iOS applications",
            "UI/UX-first app design",
            "Play Store & App Store submission",
            "Performance & security checks",
        ],
        deepDiveDeliverables: [
            "Interactive wireframes & mobile UI design system",
            "Cross-platform Flutter codebase for Android & iOS",
            "REST API / Firebase integration, auth & push notifications",
            "Biometric security, offline caching & GPS/device integrations",
            "Google Play & Apple App Store submission + release checklist",
        ],
        techStack: [
            "Flutter",
            "Dart",
            "Firebase",
            "REST APIs",
            "SQL Server",
            "FastAPI",
        ],
        relatedProjectId: "proj-3",
    },
    {
        id: "social-media-management",
        title: "Social Media Management",
        icon: "Share2",
        tag: "Attention",
        timeline: "Monthly Retainer",
        startingAt: "Starting at ₹15,000/mo",
        description:
            "Instagram, Facebook and LinkedIn managed for you — content planning, posting and account growth handled end to end.",
        deliverables: [
            "Content planning & calendars",
            "Designing & posting creatives",
            "Account growth strategy",
            "Monthly performance reporting",
        ],
        deepDiveDeliverables: [
            "Monthly content pillars & editorial calendar",
            "Custom carousels, static posts & reel cover graphics",
            "Copywriting, hashtag research & scheduled publishing",
            "Community engagement & DM/comment escalation playbook",
            "End-of-month reach, engagement & growth insights report",
        ],
        techStack: [
            "Meta Business Suite",
            "LinkedIn Pages",
            "Figma",
            "Canva",
            "CapCut",
            "GA4",
        ],
        relatedProjectId: "proj-4",
    },
    {
        id: "customer-support",
        title: "Customer Support",
        icon: "Headphones",
        tag: "Retention",
        timeline: "Ongoing / 1-week setup",
        startingAt: "Starting at ₹18,000/mo",
        description:
            "Your customers in good hands — query handling, chat and email support, and communication management that protects your reputation.",
        deliverables: [
            "Chat & email support",
            "Customer query handling",
            "Communication playbooks",
            "Satisfaction follow-ups",
        ],
        deepDiveDeliverables: [
            "Dedicated inbox, live chat & WhatsApp Business workflows",
            "Standardized tone-of-voice & escalation SOP playbooks",
            "Order, booking & technical triage ticket resolution",
            "Weekly customer feedback themes & bottleneck summary",
            "Post-resolution satisfaction follow-ups",
        ],
        techStack: [
            "WhatsApp Business",
            "Freshdesk",
            "Zendesk",
            "Intercom",
            "Notion SOPs",
        ],
        relatedProjectId: "proj-2",
    },
    {
        id: "video-editing",
        title: "Video Editing",
        icon: "Video",
        tag: "Cinematic",
        timeline: "3 – 7 days per batch",
        startingAt: "Starting at ₹12,000",
        description:
            "Scroll-stopping reels, promotional videos, advertisements and YouTube content — edited to professional standards.",
        deliverables: [
            "Reels & short-form edits",
            "Promotional & ad videos",
            "YouTube post-production",
            "Captions, sound & colour grading",
        ],
        deepDiveDeliverables: [
            "Hook-first pacing for Reels, Shorts & performance ads",
            "Motion titles, dynamic subtitles & kinetic callouts",
            "Sound design, SFX layering & audio mastering",
            "Cinematic colour grading & aspect-ratio exports (9:16, 16:9, 1:1)",
            "Two structured revision rounds per deliverable",
        ],
        techStack: [
            "Premiere Pro",
            "After Effects",
            "DaVinci Resolve",
            "Audition",
        ],
        relatedProjectId: "proj-5",
    },
    {
        id: "photo-editing-graphic-design",
        title: "Photo Editing & Graphic Design",
        icon: "Palette",
        tag: "Visual Craft",
        timeline: "3 – 10 days",
        startingAt: "Starting at ₹10,000",
        description:
            "Product photography editing, social media creatives, banners, posters and branding materials that make your business stand out.",
        deliverables: [
            "Product photo editing",
            "Social media creatives",
            "Banners, posters & flyers",
            "Branding materials",
        ],
        deepDiveDeliverables: [
            "E-commerce product retouching, background cleanup & colour matching",
            "Logo marks, typography pairing & brand style guidelines",
            "Ad creatives, launch banners, pitch decks & print-ready flyers",
            "Reusable Figma / Canva social templates for your internal team",
            "Full source files + web-optimized PNG/SVG/WebP exports",
        ],
        techStack: ["Figma", "Photoshop", "Illustrator", "Lightroom"],
        relatedProjectId: "proj-6",
    },
];

export const serviceOptions = [
    ...services.map((s) => s.title),
    "Multiple Services / Other",
];

export const budgetOptions = [
    "Under ₹25,000 (< $300)",
    "₹25,000 – ₹75,000 ($300 – $900)",
    "₹75,000 – ₹2,00,000 ($900 – $2,400)",
    "₹2,00,000+ ($2,400+)",
    "Monthly Retainer",
];

// ---------- About ----------
export const about = {
    p1: "We are three friends with complementary skills and one shared vision: helping businesses succeed digitally. What started as late-night ideas between friends became an agency where technology, creativity and strategy work as one.",
    p2: "We keep things personal — you always talk directly to the people doing the work. Quality, creativity, clear communication and long-term client relationships are the four things we refuse to compromise on.",
    stats: [
        { value: "3", label: "Founding Partners" },
        { value: "6", label: "Core Services" },
        { value: "1", label: "Unified Team" },
        { value: "100%", label: "Founder-Led" },
    ],
    values: [
        {
            title: "Quality First",
            icon: Gem,
            text: "Every deliverable is checked, polished and something we're proud to sign.",
        },
        {
            title: "Creativity With Purpose",
            icon: Sparkles,
            text: "Design that looks great and works hard — every pixel earns its place.",
        },
        {
            title: "Clear Communication",
            icon: MessagesSquare,
            text: "Plain language, honest timelines and updates you never have to chase.",
        },
        {
            title: "Long-Term Relationships",
            icon: HeartHandshake,
            text: "We build for the long run — most of our work is making clients stay.",
        },
    ],
};

// ---------- Founders ----------
// PLACEHOLDER: Update each founder's linkedin & github URLs with their exact profile links.
export const founders = [
    {
        badge: "Co-Founder",
        name: "Keshav Jha",
        role: "Flutter Developer | Mobile App Developer | Dart Developer",
        bio: "A Flutter Developer with hands-on experience building, maintaining and publishing cross-platform Android & iOS apps using Flutter and Dart — from REST API integration, state management and Firebase services to GPS tracking, biometric authentication and Play Store / App Store releases. He has shipped production apps including an HRMS application with 1K+ downloads and a 4.8-star rating, and focuses on clean, scalable code that solves real business problems.",
        photo: "https://customer-assets-lxgj4vgw.emergentagent.net/job_vividcraft--5d4cmrtv/artifacts/8c3d42469c87011f_Confident%20Professional%20in%20Black%20Blazer%20%281%29.png",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com",
        linksArePlaceholder: true,
    },
    {
        badge: "Co-Founder",
        name: "Bhushan Kumar Yadav",
        role: "ASP.NET Core Developer | .NET Developer | SQL Server",
        bio: "A .NET Developer with hands-on experience building and maintaining web applications using C#, ASP.NET Core MVC, .NET 9, SQL Server and JavaScript — from REST APIs and database operations to dynamic, responsive frontends. He focuses on writing clean, understandable code and delivering practical, reliable solutions that meet real business requirements.",
        photo: "https://customer-assets-lxgj4vgw.emergentagent.net/job_vividcraft--5d4cmrtv/artifacts/29d54a89fc63aeff_Professional%20Portrait%20of%20a%20Young%20Man.png",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com",
        linksArePlaceholder: true,
    },
    {
        badge: "Co-Founder",
        name: "Tejesh Sahu",
        role: "Python Developer | FastAPI | PHP | Laravel",
        bio: "Builds REST APIs and database-driven web applications using FastAPI and Laravel, working with MySQL and PostgreSQL to manage data and JavaScript to connect forms and tables to backend APIs. Hands-on experience includes CRUD operations, form validation, API testing with Postman, and debugging — with a focus on writing clean, readable code that's easy to maintain.",
        photo: "/images/founder-3.jpg",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com",
        linksArePlaceholder: true,
    },
];

// ---------- Process ----------
export const processSteps = [
    {
        step: "01",
        title: "Discovery",
        detail: "We take time to understand your business, audience and goals — what you do, who you serve and what growth means for you.",
    },
    {
        step: "02",
        title: "Strategy",
        detail: "We plan the right digital solution — the right mix of services, platform and timeline for your goals and budget.",
    },
    {
        step: "03",
        title: "Design",
        detail: "We create the visual experience — layouts, creatives and brand-consistent designs that you review and approve.",
    },
    {
        step: "04",
        title: "Development & Execution",
        detail: "We build, edit and produce everything — clean code, polished edits and ready-to-publish deliverables.",
    },
    {
        step: "05",
        title: "Launch & Support",
        detail: "We launch, optimize and stay with you — ongoing support, improvements and honest advice as you grow.",
    },
];

// ---------- Portfolio ----------
// Note: Projects without a public liveUrl display an "NDA" badge.
// Update liveUrl & outcome metrics with verified client data when cleared for disclosure.
export const projects = [
    {
        id: "proj-1",
        title: "E-Commerce Fashion Storefront",
        category: "Websites",
        serviceTitle: "Website Development",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "A conversion-focused online storefront with a dark, editorial product showcase and streamlined checkout.",
        problem:
            "An emerging apparel label needed to replace slow, cluttered catalog pages with a mobile-first storefront that showcased editorial lookbooks.",
        built: "Custom responsive storefront with category filtering, high-resolution lookbook galleries, cart state persistence, and streamlined checkout architecture.",
        outcome:
            "Delivered a fast, mobile-first buying flow with clear product hierarchy and reduced checkout friction (concept case study — ready for verified client metrics).",
        techStack: ["Next.js", "Tailwind CSS", "REST APIs", "Stripe-ready"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/5c2717850a99d3d856eb1b109c9c2263919134da2c07ca9a4c67b2ea2b8ac1a4.jpeg",
    },
    {
        id: "proj-2",
        title: "Corporate Advisory Platform",
        category: "Websites",
        serviceTitle: "Website Development",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "A clean, responsive business website built to establish authority and capture qualified B2B leads.",
        problem:
            "A B2B consulting firm lacked a credible digital presence to explain service lines and route enterprise inquiries to partners.",
        built: "Editorial multi-section web platform with structured service pages, SEO metadata, lead qualification intake form, and backend inquiry routing.",
        outcome:
            "Unified positioning and direct founder inquiry capture in one responsive hub (concept case study — ready for verified client metrics).",
        techStack: ["React", "ASP.NET Core", "SQL Server", "Technical SEO"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/61f223b86e36cc1dea3174b14a4602eaf859515204d7381c8a99f8034d4287a1.jpeg",
    },
    {
        id: "proj-3",
        title: "PulseFit Activity Tracker",
        category: "Mobile Apps",
        serviceTitle: "Mobile App Development",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "Cross-platform Android & iOS fitness app with dark-mode UI, workout telemetry and progress insights.",
        problem:
            "Users struggled with fragmented workout logs across devices and needed a single cross-platform tracker with reliable offline sync.",
        built: "Flutter Android & iOS application featuring dark-mode telemetry cards, Firebase authentication, workout logging, and cloud progress sync.",
        outcome:
            "Single codebase shipped for both Android and iOS with smooth 60fps transitions and persistent user progress (concept case study — ready for store links).",
        techStack: ["Flutter", "Dart", "Firebase", "REST APIs"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/111c2e9be5262d1dd19394d0feb66f7257e49f054fd7ddf78511bc11a3a03d26.jpeg",
    },
    {
        id: "proj-4",
        title: "Multi-Channel Social Engine",
        category: "Social Media",
        serviceTitle: "Social Media Management",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "Full-funnel content calendar, motion reels and visual identity rollout across Instagram and LinkedIn.",
        problem:
            "Inconsistent posting and mismatched visuals prevented a growing brand from building repeatable weekly audience engagement.",
        built: "30-day content calendar system, reusable carousel and reel cover templates, copy frameworks, and monthly reporting cadence.",
        outcome:
            "Established a consistent multi-platform publishing rhythm and unified visual voice (concept case study — ready for verified reach metrics).",
        techStack: ["Instagram", "LinkedIn", "Figma", "Content Strategy"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/ccdf2b3265866f317361fe9e130e29704daf3cd5bea85688ac6df16f6dea1894.jpeg",
    },
    {
        id: "proj-5",
        title: "Product Launch Film",
        category: "Video Editing",
        serviceTitle: "Video Editing",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "High-impact promotional film edit with custom pacing, sound design and cinematic colour grading.",
        problem:
            "Raw product footage lacked narrative pacing and multi-aspect formats needed for launch day across web, YouTube, and Reels.",
        built: "Hero launch cut plus 9:16 social cutdowns with kinetic typography, layered SFX, audio mastering, and cohesive colour grading.",
        outcome:
            "Delivered ready-to-publish campaign assets tailored to every placement format (concept case study — ready for campaign link).",
        techStack: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/fbc38a9d8e09f105aa642e0677492d4bc78a876616e65785160845170743025b.jpeg",
    },
    {
        id: "proj-6",
        title: "Modern Brand Identity System",
        category: "Creative Design",
        serviceTitle: "Photo Editing & Graphic Design",
        nda: true,
        liveUrl: null,
        isPlaceholderCaseStudy: true,
        description:
            "Logo suite, packaging guidelines and cohesive social templates crafted for a D2C lifestyle brand.",
        problem:
            "A D2C brand preparing for launch had no cohesive visual guidelines, packaging typography, or standardized product imagery.",
        built: "Complete brand kit including primary/secondary logo marks, colour & type system, retouched product visuals, and print/social templates.",
        outcome:
            "Equipped the launch team with production-ready vector assets and repeatable brand templates (concept case study — ready for live brand link).",
        techStack: ["Figma", "Illustrator", "Photoshop", "Brand Guidelines"],
        image_url:
            "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/9041dbadade66eaadfba4fc7c7c05d31405879bb675d371f76a8867329d899c5.jpeg",
    },
];

// ---------- Pricing (Indicative Guidance) ----------
// PLACEHOLDER: Confirm final INR/USD rates with all 3 founders.
export const pricingTiers = [
    {
        name: "Starter",
        badge: "Launch Fast",
        price: "Starting at ₹15,000",
        usdHint: "~$180+ · One-time or batch",
        description:
            "Ideal for early-stage businesses needing a high-converting landing page, brand kit, or initial creative sprint.",
        ctaLabel: "Start With Starter",
        serviceDefault: "Website Development",
        budgetDefault: "Under ₹25,000 (< $300)",
        highlighted: false,
        features: {
            "Best For": "MVPs, solo founders & local businesses",
            "Core Scope": "Landing page, creative pack, or reel bundle",
            "Timeline": "1 – 2 weeks",
            "Founder Access": "Direct WhatsApp & weekly sync",
            "Revisions": "2 structured rounds",
            "Post-Launch Support": "14 days bug-fix warranty",
            "Source Code & IP": "100% client ownership",
        },
    },
    {
        name: "Growth",
        badge: "Most Popular",
        price: "Starting at ₹45,000",
        usdHint: "~$540+ · Project or retainer",
        description:
            "Built for scaling teams that need a full multi-page web platform, cross-platform MVP app, or ongoing social + video engine.",
        ctaLabel: "Choose Growth",
        serviceDefault: "Multiple Services / Other",
        budgetDefault: "₹25,000 – ₹75,000 ($300 – $900)",
        highlighted: true,
        features: {
            "Best For": "Growing brands & funded startups",
            "Core Scope": "Full website, mobile app MVP, or multi-channel retainer",
            "Timeline": "3 – 6 weeks",
            "Founder Access": "Direct founder Slack/WhatsApp + twice-weekly demos",
            "Revisions": "3 structured rounds",
            "Post-Launch Support": "30 days priority support",
            "Source Code & IP": "100% client ownership",
        },
    },
    {
        name: "Custom",
        badge: "Full Partnership",
        price: "Custom Quote",
        usdHint: "Scoped after discovery call",
        description:
            "End-to-end engineering + creative execution combining web, mobile apps, customer support, and monthly content production.",
        ctaLabel: "Request Custom Scope",
        serviceDefault: "Multiple Services / Other",
        budgetDefault: "₹75,000 – ₹2,00,000 ($900 – $2,400)",
        highlighted: false,
        features: {
            "Best For": "Multi-channel launches & long-term partners",
            "Core Scope": "Custom web/app architecture + dedicated creative & support",
            "Timeline": "Custom roadmap & milestones",
            "Founder Access": "Dedicated founder pod & priority SLA",
            "Revisions": "Milestone-based iterative reviews",
            "Post-Launch Support": "Ongoing retainer & SLA options",
            "Source Code & IP": "100% client ownership",
        },
    },
];

export const pricingFeatureRows = [
    "Best For",
    "Core Scope",
    "Timeline",
    "Founder Access",
    "Revisions",
    "Post-Launch Support",
    "Source Code & IP",
];

// ---------- Why Choose Us ----------
export const whyChooseUs = [
    {
        title: "One Team, Every Service",
        icon: Layers,
        text: "Websites, apps, social media, customer support, video and design — all handled by one dedicated team.",
    },
    {
        title: "Personalized Solutions",
        icon: SlidersHorizontal,
        text: "Every business is different. We shape each solution around your goals, audience and budget.",
    },
    {
        title: "Creative + Technical Expertise",
        icon: Sparkles,
        text: "A rare mix of design craft and engineering depth working together on every project.",
    },
    {
        title: "Transparent Communication",
        icon: MessagesSquare,
        text: "Clear updates, honest timelines and direct access to the founders — no middlemen.",
    },
    {
        title: "On-Time Delivery",
        icon: Timer,
        text: "Realistic schedules, disciplined execution and delivery dates we actually keep.",
    },
    {
        title: "Long-Term Support",
        icon: LifeBuoy,
        text: "We stay after launch with maintenance, optimization and growth support.",
    },
];

// ---------- Testimonials ----------
// No verified client testimonials are currently available in the repository.
// Add real client entries in the format below to automatically enable the Testimonials section:
// {
//   author: "Client Name",
//   role: "Title",
//   company: "Company Name",
//   photo: "/images/clients/client.jpg", // optional
//   rating: 5,
//   quote: "Verified client quote...",
// }
export const testimonials = [];

// ---------- FAQ ----------
export const faqs = [
    {
        question: "What are your typical project timelines?",
        answer: "Landing pages and brand creative packs usually ship in 1–2 weeks. Full business websites take 2–5 weeks, and cross-platform Android/iOS mobile apps take 4–10 weeks depending on integrations. Before we start, you receive a milestone schedule with concrete review dates.",
    },
    {
        question: "Do you work with international clients outside India?",
        answer: "Yes. While our founding team is based in New Delhi, India (IST), we work with clients across the US, UK, Europe, UAE, and APAC. We schedule overlap windows for live calls, communicate asynchronously over Slack/WhatsApp/email, and invoice in INR, USD, EUR, or GBP.",
    },
    {
        question: "How does your payment structure work?",
        answer: "Fixed-scope projects follow a transparent milestone split — typically 40% upfront to reserve sprint capacity, 30% on design/staging approval, and 30% upon final launch handover. Monthly retainers (social media, customer support, or maintenance) are billed at the start of each month.",
    },
    {
        question: "Who owns the source code, designs, and brand assets?",
        answer: "You do — 100%. Once final milestone payment is settled, all custom source code, Git repositories, Figma/design source files, edited video masters, and store accounts belong exclusively to your business with zero lock-in.",
    },
    {
        question: "Do you offer ongoing maintenance plans after launch?",
        answer: "Yes. Every build includes a post-launch warranty window (14–30 days depending on tier) for bug fixes at no extra cost. After that, you can opt into a flexible monthly care plan covering dependency updates, uptime monitoring, content edits, and feature iterations.",
    },
    {
        question: "What is your revision policy?",
        answer: "Each project includes 2 to 3 structured revision rounds per phase (design mockups, staging build, or video cut) so feedback stays consolidated and fast. Requests outside the agreed scope are quoted transparently before any extra work begins.",
    },
    {
        question: "What is your communication cadence during a project?",
        answer: "You talk directly to the three founders doing the work — no account managers or middlemen. Expect a dedicated WhatsApp/Slack channel, written progress updates at least twice a week, staging links to test live work, and scheduled weekly check-ins.",
    },
    {
        question: "What are your refund and cancellation terms?",
        answer: "If you need to pause or cancel mid-project, you are only billed for completed and delivered milestones. Any unstarted milestone work or unused retainer balance is refunded pro-rata, and you still receive all assets already paid for.",
    },
];

// ---------- Blog / Insights Scaffold ----------
// PLACEHOLDER: Replace drafts with full published articles when ready.
export const insightPosts = [
    {
        slug: "how-to-scope-a-mvp-without-burning-budget",
        category: "Engineering · Placeholder",
        readTime: "4 min read · Draft",
        dateLabel: "Coming Soon",
        title: "How to Scope a Web or Mobile MVP Without Burning Your Launch Budget",
        excerpt:
            "A practical framework our founders use to separate must-have release features from nice-to-have distractions before writing a single line of code.",
        outline: [
            "Defining the single core user journey before choosing a tech stack",
            "When cross-platform Flutter beats separate native builds for v1",
            "Structuring milestones so you test with real users in weeks, not quarters",
        ],
        isPlaceholder: true,
    },
    {
        slug: "website-conversion-checklist-for-service-brands",
        category: "Growth & UX · Placeholder",
        readTime: "5 min read · Draft",
        dateLabel: "Coming Soon",
        title: "Why Most Agency & B2B Websites Leak Leads (And 6 Fixes That Work)",
        excerpt:
            "From unclear hero positioning to slow mobile LCP and friction-heavy contact forms — what we audit first on client redesigns.",
        outline: [
            "Above-the-fold clarity: answering what you do and for whom in 5 seconds",
            "Replacing generic 'Learn More' buttons with outcome-driven CTAs",
            "Speed, image sizing, and trust signals that lift form completion",
        ],
        isPlaceholder: true,
    },
    {
        slug: "connecting-video-social-and-customer-support",
        category: "Creative & Ops · Placeholder",
        readTime: "3 min read · Draft",
        dateLabel: "Coming Soon",
        title: "Aligning Short-Form Video, Social Design, and Customer Support Under One Roof",
        excerpt:
            "Why handing creative production and customer communication to one integrated team keeps brand voice consistent as you scale.",
        outline: [
            "Turning common customer support questions into high-performing Reels",
            "Maintaining one visual system across ads, landing pages, and DMs",
            "Closing the feedback loop between inbox sentiment and product updates",
        ],
        isPlaceholder: true,
    },
];
