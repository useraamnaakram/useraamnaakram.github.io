/**
 * Portfolio Configuration Data
 * 
 * Update this file to customize all personal details, bio, skills,
 * projects, work experience, services, and social links across the template!
 */

const PORTFOLIO_DATA = {
  // Personal Info & Hero Section
  profile: {
    name: "Alex Morgan",
    roleTitles: [
      "Senior Full-Stack Developer",
      "UI/UX Designer",
      "Creative Technologist",
      "Open Source Contributor"
    ],
    status: "Available for Remote & Freelance Roles",
    location: "San Francisco, CA (UTC-7)",
    email: "alex.morgan@example.com",
    bio: "Passionate engineer and visual designer with over 6+ years of experience building modern web applications, scalable backend services, and pixel-perfect user interfaces that delight millions of users.",
    resumeUrl: "#", // Add link to your PDF resume here
    avatarUrl: "assets/project-1.jpg", // Or replace with your profile picture
  },

  // Key Stats Counter
  stats: [
    { value: "6+", label: "Years Experience" },
    { value: "45+", label: "Projects Delivered" },
    { value: "99%", label: "Client Satisfaction" },
    { value: "15+", label: "Open Source Repos" }
  ],

  // About Me Section Tabs
  about: {
    story: "I started coding when I was 15, building small interactive web tools and customizing game UI interfaces. Fast forward to today, I've had the privilege of building software for venture-backed startups, digital agencies, and high-impact open source communities. My philosophy centers on writing clean, accessible, and performant code while creating memorable digital experiences.",
    education: [
      {
        degree: "B.S. in Computer Science & Interactive Media",
        school: "University of California, Berkeley",
        year: "2016 – 2020",
        details: "Focus on Human-Computer Interaction (HCI), Distributed Systems, and Web Technologies."
      }
    ],
    certifications: [
      { name: "AWS Certified Solutions Architect", year: "2023" },
      { name: "Google Professional Cloud Developer", year: "2022" },
      { name: "Meta Front-End Developer Specialization", year: "2021" }
    ]
  },

  // Skills Categories & Proficiency
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "JavaScript / ES6+", level: 95, icon: "⚡" },
        { name: "TypeScript", level: 90, icon: "📘" },
        { name: "React.js / Next.js", level: 92, icon: "⚛️" },
        { name: "HTML5 / CSS3 / Modern Layouts", level: 98, icon: "🎨" },
        { name: "Tailwind / CSS Architecture", level: 90, icon: "💅" },
        { name: "Vue.js", level: 80, icon: "🟢" }
      ]
    },
    {
      category: "Backend & Database",
      items: [
        { name: "Node.js / Express", level: 88, icon: "🟢" },
        { name: "Python / FastAPI", level: 85, icon: "🐍" },
        { name: "REST & GraphQL APIs", level: 92, icon: "🔌" },
        { name: "PostgreSQL / Prisma", level: 85, icon: "🐘" },
        { name: "MongoDB / Redis", level: 82, icon: "🍃" }
      ]
    },
    {
      category: "UI/UX & Tools",
      items: [
        { name: "Figma & Wireframing", level: 88, icon: "🎨" },
        { name: "Design Systems & Tokens", level: 90, icon: "🧱" },
        { name: "Git / GitHub / CI-CD", level: 92, icon: "🐙" },
        { name: "Docker & Cloud Services", level: 78, icon: "🐳" },
        { name: "Web Vitals & Performance", level: 90, icon: "🚀" }
      ]
    }
  ],

  // Services / What I Do
  services: [
    {
      icon: "💻",
      title: "Full-Stack Web Development",
      description: "Building fast, reactive, and responsive web applications engineered for scalability and clean maintainability."
    },
    {
      icon: "🎨",
      title: "UI/UX Design & Prototyping",
      description: "Crafting intuitive user interfaces, interactive component systems, and visually captivating brand experiences."
    },
    {
      icon: "⚡",
      title: "Performance & SEO Optimization",
      description: "Optimizing Web Vitals, reducing bundle sizes, and elevating search engine visibility for seamless user UX."
    },
    {
      icon: "📱",
      title: "Mobile-First Web Apps",
      description: "Designing touch-friendly, cross-device progressive web applications with offline capabilities."
    }
  ],

  // Projects Showcase
  projects: [
    {
      id: "nexus-analytics",
      title: "Nexus SaaS Analytics Platform",
      category: "Web Apps",
      tags: ["React", "TypeScript", "Node.js", "Chart.js", "Tailwind"],
      shortDesc: "Real-time enterprise data analytics dashboard featuring customizable drag-and-drop widgets and live streaming metric charts.",
      fullDesc: "Nexus Analytics provides teams with high-resolution insights into system health, user metrics, and revenue trends. Built with modern glassmorphic UI design, real-time WebSocket data feeds, and dark mode by default.",
      image: "assets/project-1.jpg",
      demoUrl: "https://example.com/demo/nexus",
      githubUrl: "https://github.com/example/nexus-analytics",
      featured: true,
      highlights: [
        "Sub-100ms real-time metric stream latency",
        "Responsive drag-and-drop widget grid system",
        "Custom SVG chart visualizer with export capabilities",
        "Comprehensive dark/light palette theme switcher"
      ]
    },
    {
      id: "crypto-vault",
      title: "Apex Crypto Wallet & Mobile App",
      category: "Mobile Apps",
      tags: ["React Native", "TypeScript", "Ethers.js", "Web3"],
      shortDesc: "Next-gen multi-chain cryptocurrency wallet app with instant token swaps, real-time portfolio tracking, and biological auth.",
      fullDesc: "Apex Crypto Wallet brings high security and simplicity to Decentralized Finance (DeFi). Features instant swap integrations, cross-chain portfolio management, and a sleek neon cybernetic interface.",
      image: "assets/project-2.jpg",
      demoUrl: "https://example.com/demo/crypto",
      githubUrl: "https://github.com/example/crypto-vault",
      featured: true,
      highlights: [
        "Multi-chain Web3 wallet provider support",
        "Real-time token exchange rate calculation engine",
        "Biometric security authentication setup",
        "Zero-friction onboarding workflow"
      ]
    },
    {
      id: "prism-design-system",
      title: "Prism UI Component Library",
      category: "UI/UX",
      tags: ["CSS Architecture", "Design Tokens", "Figma", "Accessibility"],
      shortDesc: "An accessible, themeable UI design system with 50+ reusable components, tokens, and comprehensive documentation.",
      fullDesc: "Prism is a complete open-source design system built for scale. Designed with WCAG AA accessibility compliance, automated CSS variables, and Storybook integration.",
      image: "assets/project-1.jpg",
      demoUrl: "https://example.com/demo/prism",
      githubUrl: "https://github.com/example/prism-ui",
      featured: true,
      highlights: [
        "WCAG AA accessible color contrast standards",
        "Automated CSS variable theme generator",
        "50+ production-tested components",
        "Zero external CSS runtime overhead"
      ]
    },
    {
      id: "ai-prompt-studio",
      title: "OmniAI Prompt & Workflow Studio",
      category: "Web Apps",
      tags: ["Next.js", "OpenAI API", "Python", "PostgreSQL"],
      shortDesc: "AI workflow orchestrator that allows users to chain LLM prompts, run batch queries, and export fine-tuned dataset pipelines.",
      fullDesc: "OmniAI Studio allows developers and creators to design, test, and deploy intelligent multi-step AI agents. Features automated prompt testing, latency monitoring, and custom template sharing.",
      image: "assets/project-2.jpg",
      demoUrl: "https://example.com/demo/omniai",
      githubUrl: "https://github.com/example/omniai-studio",
      featured: false,
      highlights: [
        "Visual node graph editor for AI workflows",
        "Support for OpenAI, Anthropic & local LLM endpoints",
        "Exportable Python SDK integration",
        "Real-time token cost estimation tracker"
      ]
    }
  ],

  // Career Experience & Education Timeline
  timeline: [
    {
      type: "work",
      title: "Senior Full-Stack Engineer",
      company: "Vanguard Digital Labs",
      period: "2022 – Present",
      location: "San Francisco, CA",
      description: "Leading frontend architecture for enterprise SaaS products. Mentored 5 junior engineers, improved Core Web Vitals score by 35%, and spearheaded micro-frontend migrations."
    },
    {
      type: "work",
      title: "UI/UX Developer",
      company: "Aetheria Interactive Agency",
      period: "2020 – 2022",
      location: "Remote",
      description: "Designed and developed bespoke web applications for Fortune 500 clients. Created custom animation engines and modular design systems."
    },
    {
      type: "work",
      title: "Frontend Engineering Intern",
      company: "Pulse Media Tech",
      period: "2019 – 2020",
      location: "Oakland, CA",
      description: "Built interactive web dashboards and landing pages using React, Sass, and REST APIs. Optimized image loading speeds by 40%."
    }
  ],

  // Testimonials
  testimonials: [
    {
      name: "Sarah Jenkins",
      title: "VP of Product at Vanguard Labs",
      avatar: "SJ",
      quote: "Alex is an extraordinary developer who seamlessly bridges the gap between complex software architecture and stunning user design. Delivered our project ahead of schedule with flawless code!"
    },
    {
      name: "Marcus Vance",
      title: "Founder & CEO, Apex Fintech",
      avatar: "MV",
      quote: "Working with Alex was a game-changer for our launch. The attention to performance, smooth UI micro-animations, and clean execution was world-class."
    },
    {
      name: "Elena Rostova",
      title: "Lead Design Director, Aetheria",
      avatar: "ER",
      quote: "Rarely do you find a developer with such a keen eye for aesthetics and design systems. Alex turned our Figma concepts into vibrant, interactive reality."
    }
  ],

  // Contact Info & Socials
  contact: {
    address: "San Francisco, Bay Area, California",
    phone: "+1 (555) 234-5678",
    email: "alex.morgan@example.com",
    socials: [
      { name: "GitHub", url: "https://github.com", icon: "github" },
      { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
      { name: "Twitter/X", url: "https://twitter.com", icon: "twitter" },
      { name: "Dribbble", url: "https://dribbble.com", icon: "dribbble" },
      { name: "CodePen", url: "https://codepen.io", icon: "codepen" }
    ]
  }
};
