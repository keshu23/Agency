// ============================================================
// CENTRAL SITE CONFIGURATION — edit everything about the site here.
// Agency name, contact details, services, founders, portfolio,
// process, testimonials and socials all live in this one file.
// ============================================================
import {
    Code2,
    Smartphone,
    Share2,
    Headphones,
    Video,
    Palette,
    Layers,
    SlidersHorizontal,
    Sparkles,
    MessagesSquare,
    Timer,
    LifeBuoy,
    Gem,
    HeartHandshake,
} from "lucide-react";

// ---------- Brand & contact ----------
export const agency = {
    name: "Agency",
    tagline: "Your Partner in Digital Growth.",
    email: "hello@agency.com",
    whatsappDisplay: "+91 90983 56185",
    whatsappLink: "https://wa.me/919098356185",
    whatsappContactName: "Keshav Jha",
    location: "New Delhi, India",
    socials: [{
            label: "Instagram",
            icon: "Instagram",
            url: "https://instagram.com"
        },
        {
            label: "Facebook",
            icon: "Facebook",
            url: "https://facebook.com"
        },
        {
            label: "LinkedIn",
            icon: "Linkedin",
            url: "https://linkedin.com"
        },
        {
            label: "X (Twitter)",
            icon: "Twitter",
            url: "https://x.com"
        },
    ],
};

// ---------- Navigation ----------
export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#team" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
];

// ---------- Hero ----------
export const hero = {
    lines: [{
            text: "We Build"
        },
        {
            text: "Digital Experiences",
            gradient: true
        },
        {
            text: "That Grow Businesses."
        },
    ],
    sub: "We combine technology, creativity and digital strategy to help businesses grow — from websites and mobile apps to social media, customer support, video and design.",
    trustLine: "Your Partner in Digital Growth.",
    image: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/3802f4f97886a76252915615e95af5f7ce0dc0b9ebbb83c5483607a1ce7577d2.jpeg",
};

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
export const services = [{
        title: "Website Development",
        icon: "Code2",
        tag: "Architecture",
        description: "High-performance business websites, landing pages, portfolio sites and e-commerce stores that look premium and convert visitors.",
        deliverables: [
            "Business & portfolio websites",
            "High-converting landing pages",
            "E-commerce storefronts",
            "SEO-ready & fully responsive builds",
        ],
    },
    {
        title: "Mobile App Development",
        icon: "Smartphone",
        tag: "Ecosystems",
        description: "Android and iOS applications built end-to-end — from concept and design to store submission and ongoing updates.",
        deliverables: [
            "Android & iOS applications",
            "UI/UX-first app design",
            "Play Store & App Store submission",
            "Performance & security checks",
        ],
    },
    {
        title: "Social Media Management",
        icon: "Share2",
        tag: "Attention",
        description: "Instagram, Facebook and LinkedIn managed for you — content planning, posting and account growth handled end to end.",
        deliverables: [
            "Content planning & calendars",
            "Designing & posting creatives",
            "Account growth strategy",
            "Monthly performance reporting",
        ],
    },
    {
        title: "Customer Support",
        icon: "Headphones",
        tag: "Retention",
        description: "Your customers in good hands — query handling, chat and email support, and communication management that protects your reputation.",
        deliverables: [
            "Chat & email support",
            "Customer query handling",
            "Communication playbooks",
            "Satisfaction follow-ups",
        ],
    },
    {
        title: "Video Editing",
        icon: "Video",
        tag: "Cinematic",
        description: "Scroll-stopping reels, promotional videos, advertisements and YouTube content — edited to professional standards.",
        deliverables: [
            "Reels & short-form edits",
            "Promotional & ad videos",
            "YouTube post-production",
            "Captions, sound & colour grading",
        ],
    },
    {
        title: "Photo Editing & Graphic Design",
        icon: "Palette",
        tag: "Visual Craft",
        description: "Product photography editing, social media creatives, banners, posters and branding materials that make your business stand out.",
        deliverables: [
            "Product photo editing",
            "Social media creatives",
            "Banners, posters & flyers",
            "Branding materials",
        ],
    },
];

export const serviceOptions = [
    ...services.map((s) => s.title),
    "Multiple Services / Other",
];

export const budgetOptions = [
    "Under $1,000",
    "$1,000 – $5,000",
    "$5,000 – $10,000",
    "$10,000+",
    "Monthly Retainer",
];

// ---------- About ----------
export const about = {
    p1: "We are three friends with complementary skills and one shared vision: helping businesses succeed digitally. What started as late-night ideas between friends became an agency where technology, creativity and strategy work as one.",
    p2: "We keep things personal — you always talk directly to the people doing the work. Quality, creativity, clear communication and long-term client relationships are the four things we refuse to compromise on.",
    stats: [{
            value: "3",
            label: "Founding Partners"
        },
        {
            value: "6",
            label: "Core Services"
        },
        {
            value: "1",
            label: "Unified Team"
        },
        {
            value: "100%",
            label: "Founder-Led"
        },
    ],
    values: [{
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
export const founders = [{
        badge: "Co-Founder",
        name: "Keshav Jha",
        role: "Flutter Developer | Mobile App Developer | Dart Developer",
        bio: "A Flutter Developer with hands-on experience building, maintaining and publishing cross-platform Android & iOS apps using Flutter and Dart — from REST API integration, state management and Firebase services to GPS tracking, biometric authentication and Play Store / App Store releases. He has shipped production apps including an HRMS application with 1K+ downloads and a 4.8-star rating, and focuses on clean, scalable code that solves real business problems.",
        photo: "https://customer-assets-lxgj4vgw.emergentagent.net/job_vividcraft--5d4cmrtv/artifacts/8c3d42469c87011f_Confident%20Professional%20in%20Black%20Blazer%20%281%29.png",
    },
    {
        badge: "Co-Founder",
        name: "Bhushan Kumar Yadav",
        role: "ASP.NET Core Developer | .NET Developer | SQL Server",
        bio: "A .NET Developer with hands-on experience building and maintaining web applications using C#, ASP.NET Core MVC, .NET 9, SQL Server and JavaScript — from REST APIs and database operations to dynamic, responsive frontends. He focuses on writing clean, understandable code and delivering practical, reliable solutions that meet real business requirements.",
        photo: "https://customer-assets-lxgj4vgw.emergentagent.net/job_vividcraft--5d4cmrtv/artifacts/29d54a89fc63aeff_Professional%20Portrait%20of%20a%20Young%20Man.png",
    },
    {
        badge: "Co-Founder",
        name: "Tejesh Sahu",
        role: "Python Developer | FastAPI | PHP | Laravel",
        bio: "Builds REST APIs and database-driven web applications using FastAPI and Laravel, working with MySQL and PostgreSQL to manage data and JavaScript to connect forms and tables to backend APIs. Hands-on experience includes CRUD operations, form validation, API testing with Postman, and debugging — with a focus on writing clean, readable code that's easy to maintain.",
        photo: "/images/founder-3.jpg",
    },
];

// ---------- Process ----------
export const processSteps = [{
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
export const projects = [{
        id: "proj-1",
        title: "E-Commerce Fashion Storefront",
        category: "Websites",
        description: "A conversion-focused online storefront with a dark, editorial product showcase and streamlined checkout.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/5c2717850a99d3d856eb1b109c9c2263919134da2c07ca9a4c67b2ea2b8ac1a4.jpeg",
    },
    {
        id: "proj-2",
        title: "Corporate Advisory Platform",
        category: "Websites",
        description: "A clean, responsive business website built to establish authority and capture qualified B2B leads.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/61f223b86e36cc1dea3174b14a4602eaf859515204d7381c8a99f8034d4287a1.jpeg",
    },
    {
        id: "proj-3",
        title: "PulseFit Activity Tracker",
        category: "Mobile Apps",
        description: "Cross-platform Android & iOS fitness app with dark-mode UI, workout telemetry and progress insights.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/111c2e9be5262d1dd19394d0feb66f7257e49f054fd7ddf78511bc11a3a03d26.jpeg",
    },
    {
        id: "proj-4",
        title: "Multi-Channel Social Engine",
        category: "Social Media",
        description: "Full-funnel content calendar, motion reels and visual identity rollout across Instagram and LinkedIn.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/ccdf2b3265866f317361fe9e130e29704daf3cd5bea85688ac6df16f6dea1894.jpeg",
    },
    {
        id: "proj-5",
        title: "Product Launch Film",
        category: "Video Editing",
        description: "High-impact promotional film edit with custom pacing, sound design and cinematic colour grading.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/fbc38a9d8e09f105aa642e0677492d4bc78a876616e65785160845170743025b.jpeg",
    },
    {
        id: "proj-6",
        title: "Modern Brand Identity System",
        category: "Creative Design",
        description: "Logo suite, packaging guidelines and cohesive social templates crafted for a D2C lifestyle brand.",
        image_url: "https://static.prod-images.emergentagent.com/jobs/c849b1f7-b7dc-4d5b-8c69-44ebb8b4cda0/images/9041dbadade66eaadfba4fc7c7c05d31405879bb675d371f76a8867329d899c5.jpeg",
    },
];

// ---------- Why Choose Us ----------
export const whyChooseUs = [{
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
export const testimonials = [{
        author: "Rohan Kapoor",
        role: "Founder · Velora Retail",
        rating: 5,
        quote: "The team took our outdated website and turned it into a modern experience our customers love. Communication was clear at every step.",
    },
    {
        author: "Neha Sharma",
        role: "Marketing Head · Kora Wellness",
        rating: 5,
        quote: "Having our social media, video edits and support handled by one team saved us time and kept everything consistent.",
    },
    {
        author: "Vikram Nair",
        role: "Owner · CraftRoast Supply",
        rating: 5,
        quote: "From the first call to launch, everything was explained simply and delivered on time. We finally feel confident online.",
    },
];