export const siteConfig = {
  title: "Hein Lin Aung",
  description:
    "Team lead with expertise in backend engineering, DevOps, and cloud infrastructure. Notes on APIs, infrastructure, and the boring middle of shipping software.",
  author: "Hein Lin Aung",
  authorInitial: "H",
  handle: "heinlinaung",
  role: "Backend Team Lead · DevOps · Cloud Infrastructure",
  bio: "Experienced team lead specializing in scalable backend systems, CI/CD, and cloud infrastructure. [ Certified - AWS SAA, CKAD, Terraform ]",
  location: "Bangkok, Thailand",
  timezone: "Asia/Bangkok",
  now: "Leading backend @ Amdon",
  quote: "Seize the day.",
  email: "heinlinaung.dev@gmail.com",
  social: {
    github: "https://github.com/heinlinaung",
    linkedin: "https://www.linkedin.com/in/hein-lin-aung",
  },
  // Configure these after running https://giscus.app on your repo.
  // Repo must have GitHub Discussions enabled.
  giscus: {
    repo: "heinlinaung/heinlinaung.github.io",
    repoId: "R_kgDOIuUkAQ", // fill in from giscus.app
    category: "Comments",
    categoryId: "DIC_kwDOIuUkAc4C8LQV", // fill in from giscus.app
    mapping: "pathname",
    strict: "0",
    reactionsEnabled: "1",
    inputPosition: "top",
    themeLight: "light",
    themeDark: "noborder_dark",
    lang: "en",
  },
  certs: ["AWS Solutions Architect – Associate", "CKAD", "Terraform"],
  work: [
    {
      name: "LearningFlow.ai",
      href: "https://www.learningflow.ai/",
      when: "2024 — now",
      role: "Backend & architecture",
      blurb:
        "The next-generation platform for building, delivering, and managing truly interactive, AI-powered learning experiences — no coding required.",
    },
    {
      name: "STEMWerkz",
      href: "https://www.stemwerkz.org/",
      when: "2022 — 2024",
      role: "Backend & architecture",
      blurb: "Inquiry-based learning portal for young learners.",
    },
    {
      name: "ClassWerkz",
      href: "https://www.classwerkz.com/",
      when: "2021 — 2022",
      role: "Backend",
      blurb:
        "Class management software: attendance, scheduling, parent comms.",
    },
    {
      name: "Aloha / beescm",
      href: "https://beescm.com/",
      when: "2020 — 2021",
      role: "Full stack",
      blurb: "Hotel procurement web app for a chain in Asia.",
    },
  ],
  stackGroups: [
    {
      name: "Languages & runtimes",
      key: "lang",
      items: ["Node.js", "NestJS", "TypeScript", "Python"],
    },
    {
      name: "Data",
      key: "data",
      items: ["MongoDB", "DynamoDB", "PostgreSQL", "Redis"],
    },
    {
      name: "Cloud & IaC",
      key: "cloud",
      items: ["AWS", "Terraform", "Azure DevOps"],
    },
    {
      name: "Containers & delivery",
      key: "ship",
      items: ["Docker", "Kubernetes", "Helm", "ArgoCD/FluxCD"],
    },
  ],
};

export const stack = siteConfig.stackGroups.flatMap((g) => g.items);

export type SiteConfig = typeof siteConfig;
