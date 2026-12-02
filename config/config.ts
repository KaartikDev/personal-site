export const config = {
  name: "Kaartik Tejwani",
  bio: [
    "I'm a CS student at UCLA interested in LLM systems, inference optimization, and distributed systems. I also love spending time in the outdoors and building communities.",
    "Currently, I'm an incoming MTS intern at Abridge, founder of Bruin Software Engineers, and winner of two first-place awards at LA Hacks 2026 (1,000+ hackers).",
  ],
  cta: "Feel free to reach out if you'd like to work together!",
  social: {
    email: "mailto:ktejwani81@ucla.edu",
    twitter: "",
    github: "https://github.com/KaartikDev",
    resume: "/Kaartik_Tejwani_Resume.pdf",
    discord: "",
    linkedin: "https://www.linkedin.com/in/kaartik-tejwani/",
  },
  experience: [
    {
      company: "Abridge",
      website: "",
      links: [],
      photo: "",
      roles: [{
        title: "Member of Technical Staff, Intern (Incoming)",
        type: "Upcoming internship",
        location: "San Francisco, CA",
        startDate: "Jan 2027",
        endDate: "Mar 2027",
        bullets: ["Selected to work on production LLM systems for clinical workflows."],
        tech: [],
      }],
    },
    {
      company: "Bruin Software Engineers",
      website: "",
      impactReportUrl: "https://drive.google.com/file/d/1soANLZ5IHQ46Sx1Og5H5oTQErv9WpRSm/view",
      links: [
        { label: "BSE GitHub", url: "https://github.com/bse-at-ucla" },
        { label: "Terminal Trails", url: "https://termtrails.vercel.app/" },
      ],
      photo: "",
      roles: [{
        title: "Founder & President",
        type: "Student organization",
        location: "Los Angeles, CA",
        startDate: "Sep 2025",
        endDate: "Present",
        bullets: [
          "Grew BSE to 200+ members, raised $13K from Google, Jane Street, and others, and hosted a hackathon at Google.",
        ],
        tech: [],
      }],
    },
    {
      company: "Arive",
      website: "",
      links: [],
      photo: "",
      roles: [{
        title: "Software Engineering Intern",
        type: "Internship",
        location: "San Ramon, CA",
        startDate: "Jun 2025",
        endDate: "Sep 2025",
        bullets: [
          "Built an internal RAG assistant over documents so developers could quickly find policy answers.",
        ],
        tech: ["RAG", "Vector databases", "Cloud"],
      }],
    },
    {
      company: "Tanius Technology",
      website: "",
      links: [],
      photo: "",
      roles: [{
        title: "Quantitative Developer Intern",
        type: "Internship",
        location: "Danville, CA",
        startDate: "Jun 2023",
        endDate: "Aug 2023",
        bullets: [
          "Built a futures backtesting system for 1B+ data points and cut parameter-search runtime 10x with JIT compilation.",
        ],
        tech: ["Python", "JIT compilation", "Time-series data"],
      }],
    },
  ],
  projects: [
    {
      title: "Accent",
      tagline: "Accent is a macOS assistant that turns voice commands into on-screen actions for elderly users and non-English speakers. My team and I built it at LA Hacks 2026, where we won two tracks among 1,000+ hackers.",
      tech: ["Swift", "Python", "PyTorch", "ElevenLabs", "Gemini"],
      links: [
        { label: "Demo video", url: "https://www.youtube.com/watch?v=XmlBhFCtorw" },
        { label: "Award coverage", url: "https://americas.aramco.com/en/news-media/news/2026/la-hacks" },
        { label: "Devpost", url: "https://devpost.com/software/accent-cdw2qi" },
      ],
    },
    {
      title: "JAX Transformer Training",
      tagline: "Implemented and trained a roughly 10-million-parameter Transformer on synthetic addition data, using a free Colab TPU to study model size and training tradeoffs.",
      tech: ["JAX", "Python", "TPU"],
      links: [],
    },
    {
      title: "BudgetSight",
      tagline: "Built a local-first workspace for tracking Codex threads, token usage, estimated API spend, and outcomes, with SQLite event storage and optional local model analysis.",
      tech: ["React", "Node.js", "Express", "SQLite", "Ollama"],
      links: [
        { label: "GitHub", url: "https://github.com/KaartikDev/budget-sight" },
      ],
    },
  ],
};
