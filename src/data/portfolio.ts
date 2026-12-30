import githubActivity from "./github-activity.json";

export type ProjectCategory =
  | "AI/ML"
  | "Full-Stack"
  | "Backend"
  | "Developer Tool"
  | "Frontend"
  | "DSA";

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  oneLiner: string;
  description: string;
  year: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
  previewType: "honeypot" | "khataverse" | "chandra" | "vanaspati" | "terminal" | "metrics";
  accent: string;
  accentBg: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  tint: string;
  bg: string;
  icon: "award" | "git" | "campus" | "code" | "trophy" | "spark";
  url?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  badge: string;
  points: string[];
  stack: string[];
}

export interface NoteItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  category: "Languages" | "Web" | "Databases & Tools" | "AI/ML & GenAI";
  accent: string;
}

export const profile = {
  displayName: "Aditya Raj",
  firstName: "aditya",
  handle: "@techaadi1234",
  githubUsername: "techaadi1234",
  initials: "AR",
  avatar: "/avatar.jpg",
  city: "bhagalpur, india",
  college: "IIIT Bhagalpur",
  collegeLower: "iiit bhagalpur",
  collegeFull: "Indian Institute of Information Technology Bhagalpur",
  degree: "b.tech cse",
  coursework:
    "Bachelor of Technology in Computer Science Engineering (CGPA: 7.14) · Coursework: DSA, OS, DBMS, OOP, CN",
  batch: "Aug 2024 — May 2028",
  availability: "Open to internships & SDE roles",
  bioIntro: "building secure backends & exploring AI architectures.",
  currentFocus: "full-stack PWAs, AI agents, and computer vision systems.",
  sideFocus: "i also build APIs, real-time apps, and clean interfaces.",
  deskBio:
    "B.Tech CSE at IIIT Bhagalpur (2024–2028). Building secure backends, real-time MERN apps, and AI/vision architectures.",
  contributionsCount: String(githubActivity.total.lastYear),
  contributionsUpdatedAt:
    githubActivity.contributions[githubActivity.contributions.length - 1]?.date ??
    "2026-12-27",
  taglines: [
    "secure backends",
    "AI architectures",
    "real-time web apps",
    "vision pipelines",
  ],
  deskStats: [
    { label: "Projects", value: "9" },
    { label: "Contributions", value: String(githubActivity.total.lastYear) },
    { label: "Codolio DSA", value: "600+" },
    { label: "Buildathon", value: "Top 2%" },
  ],
  stats: [
    { label: "projects", value: "9" },
    { label: "commits", value: String(githubActivity.total.lastYear) },
    { label: "problems", value: "600+" },
  ],
  links: {
    github: "https://github.com/techaadi1234",
    linkedin: "https://www.linkedin.com/in/aditya-raj-317509336/",
    leetcode: "https://leetcode.com/u/aadi_iiitbh/",
    codechef: "https://www.codechef.com/users/aadi1026",
    codolio: "https://codolio.com/",
    codeforces: "https://leetcode.com/u/aadi_iiitbh/",
    x: "https://github.com/techaadi1234",
    phone: "+91 9608173811",
    emailAddress: "rajaditya45790@gmail.com",
    email: "mailto:rajaditya45790@gmail.com",
    resume: "/resume.pdf",
  },
};

export const projects: ProjectItem[] = [
  {
    id: "agentic-honeypot",
    name: "agentic honey-pot api",
    category: "AI/ML",
    oneLiner:
      "AI-powered FastAPI + GPT-4 honeypot detecting scams and extracting threat intelligence.",
    description:
      "Spearheaded development of an AI-powered API using Python, FastAPI, and OpenAI GPT-4 to autonomously detect and engage scam messages, extracting actionable threat intelligence.",
    year: "Jan 2026 — Feb 2026",
    stack: ["Python", "FastAPI", "OpenAI GPT-4", "Redis"],
    highlights: [
      "Spearheaded development of an AI-powered API using Python and OpenAI GPT-4 to autonomously detect and engage scam messages, extracting actionable threat intelligence.",
      "Implemented 24-hour session persistence and asynchronous, retry-enabled reporting via Redis to reliably manage multi-turn conversations and transmit extracted payloads.",
    ],
    repoUrl: "https://github.com/techaadi1234/Agentic-Honey-Pot-API",
    previewType: "honeypot",
    accent: "#f4c79c",
    accentBg: "#3b2d20",
  },
  {
    id: "khata-verse",
    name: "khata-verse",
    category: "Full-Stack",
    oneLiner:
      "MERN Progressive Web App digitizing campus canteen billing, splitting & live inventory.",
    description:
      "Developed a full-stack Progressive Web App (PWA) using the MERN stack to digitize campus canteen operations, enabling seamless peer-to-peer bill splitting and real-time expense tracking for students.",
    year: "Aug 2026 — Oct 2026",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io", "JWT"],
    highlights: [
      "Developed a full-stack Progressive Web App (PWA) using the MERN stack to digitize campus canteen operations, enabling peer-to-peer bill splitting and real-time expense tracking.",
      "Engineered a Node.js/Express backend featuring 12+ REST endpoints protected by JWT auth, paired with Socket.io for real-time inventory updates and instant student–vendor communication.",
    ],
    repoUrl: "https://github.com/techaadi1234/KHATA-VERSE",
    liveUrl: "https://khata-verse.vercel.app",
    previewType: "khataverse",
    accent: "#bde8cc",
    accentBg: "#25372f",
  },
  {
    id: "chandra-align",
    name: "chandraalignn",
    category: "AI/ML",
    oneLiner:
      "Autonomous end-to-end lunar image registration system powered by deep U-Net and landmark fusion.",
    description:
      "Built an autonomous computer vision pipeline combining deep U-Net segmentation with geometric landmark fusion for accurate multi-frame lunar surface image registration.",
    year: "Nov 2026",
    stack: ["Python", "PyTorch", "OpenCV", "U-Net"],
    highlights: [
      "Designed an end-to-end lunar image alignment pipeline combining deep U-Net feature maps with geometric landmark matching.",
      "Handled illumination variance and crater-scale shifts across lunar surface imagery.",
    ],
    repoUrl: "https://github.com/techaadi1234/ChandraAlignn",
    previewType: "chandra",
    accent: "#d6cef8",
    accentBg: "#2d293d",
  },
  {
    id: "vanaspati-ai",
    name: "vanaspati ai",
    category: "AI/ML",
    oneLiner:
      "Virtual herbal garden exploring medicinal plants across AYUSH systems with preparation & precautions.",
    description:
      "Vanaspati AI is an interactive virtual herbal garden helping users explore medicinal plants across AYUSH systems—including uses, parts used, preparation methods, and precautions in one place.",
    year: "Nov 2026",
    stack: ["JavaScript", "React", "Vercel"],
    highlights: [
      "Built a searchable AYUSH botanical catalog covering medicinal properties, preparation guides, and safety precautions.",
      "Deployed live for instant exploration on desktop and mobile.",
    ],
    repoUrl: "https://github.com/techaadi1234/Vanaspati-AI",
    liveUrl: "https://vanaspati-ai-kappa.vercel.app",
    previewType: "vanaspati",
    accent: "#addbc4",
    accentBg: "#1a2822",
  },
  {
    id: "ai-recipe-finder",
    name: "ai recipe finder",
    category: "AI/ML",
    oneLiner:
      "AI-powered recipe discovery app integrated with the Spoonacular API.",
    description:
      "Interactive web app that suggests tailored recipes from available ingredients using the Spoonacular API.",
    year: "Jan 2026",
    stack: ["JavaScript", "Spoonacular API", "CSS"],
    highlights: [
      "Integrated Spoonacular API endpoints for ingredient-based recipe lookup and nutrition metadata.",
    ],
    repoUrl: "https://github.com/techaadi1234/AI-RECIPE-FINDER",
    previewType: "vanaspati",
    accent: "#fac9b8",
    accentBg: "#3c2b26",
  },
  {
    id: "chrome-extension",
    name: "chrome extension",
    category: "Developer Tool",
    oneLiner: "Custom browser extension utility built with JavaScript.",
    description:
      "Browser productivity extension crafted with vanilla JavaScript and Chrome Extension APIs.",
    year: "Jan 2026",
    stack: ["JavaScript", "Chrome APIs", "HTML/CSS"],
    highlights: [
      "Packaged browser extension scripts and popup UI for quick daily workflows.",
    ],
    repoUrl: "https://github.com/techaadi1234/chrome-extension",
    previewType: "terminal",
    accent: "#ededed",
    accentBg: "#292929",
  },
  {
    id: "blackjack-aadi",
    name: "blackjack",
    category: "Frontend",
    oneLiner:
      "Interactive browser Blackjack card game built with HTML, CSS, and JavaScript.",
    description:
      "Classic Blackjack card game implementing deck state, hit/stand logic, and clean responsive styling.",
    year: "Jan 2026",
    stack: ["HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Implemented complete Blackjack game state machine and score calculation in vanilla JS.",
    ],
    repoUrl: "https://github.com/techaadi1234/blackjack-aadi",
    previewType: "khataverse",
    accent: "#f4c79c",
    accentBg: "#3b2d20",
  },
  {
    id: "athlete-hub",
    name: "athletehub",
    category: "Full-Stack",
    oneLiner: "Sports and athlete community web platform.",
    description:
      "Collaborative web platform built around athlete profiles and sports community workflows.",
    year: "Mar 2025",
    stack: ["HTML", "CSS", "Web"],
    highlights: [
      "Collaborated on the AthleteHub web app deployed at athletehub.okayniraj.me.",
    ],
    repoUrl: "https://github.com/techaadi1234/AthleteHub",
    liveUrl: "https://athletehub.okayniraj.me/",
    previewType: "metrics",
    accent: "#bde8cc",
    accentBg: "#25372f",
  },
  {
    id: "leetcode-archive",
    name: "leetcode solutions",
    category: "DSA",
    oneLiner:
      "C++ solutions repository covering 200+ LeetCode problems across core DSA patterns.",
    description:
      "Structured archive of C++ solutions across arrays, trees, graphs, and dynamic programming supporting a 1540 LeetCode rating and 600+ Codolio problems solved.",
    year: "2026",
    stack: ["C++", "Algorithms", "Data Structures"],
    highlights: [
      "200+ LeetCode problems solved (1540 contest rating) and 600+ problems tracked on Codolio.",
    ],
    repoUrl: "https://github.com/techaadi1234/leetcode",
    previewType: "terminal",
    accent: "#d6cef8",
    accentBg: "#2d293d",
  },
];

export const milestones: MilestoneItem[] = [
  {
    id: "ai-buildathon",
    title: "India AI Impact Buildathon",
    subtitle: "Finalist (Top 2%)",
    description:
      "Selected in the Top 2% of participating teams nationwide at the India AI Impact Buildathon.",
    status: "Finalist",
    tint: "#f4c79c",
    bg: "#2b2118",
    icon: "trophy",
  },
  {
    id: "sih-2026",
    title: "SIH Hackathon 2026",
    subtitle: "Top 16 / 50 Teams (Internal)",
    description:
      "Ranked among the top 16 out of 50 teams in the IIIT Bhagalpur internal Smart India Hackathon round.",
    status: "Top 16",
    tint: "#b3d0f5",
    bg: "#182433",
    icon: "award",
  },
  {
    id: "leetcode",
    title: "LeetCode · aadi_iiitbh",
    subtitle: "Rating 1540 · 200+ solved",
    description:
      "Solved 200+ algorithmic problems on LeetCode with a 1540 contest rating.",
    status: "1540",
    tint: "#facc15",
    bg: "#2b2614",
    icon: "code",
    url: "https://leetcode.com/u/aadi_iiitbh/",
  },
  {
    id: "codechef",
    title: "CodeChef · 2-Star",
    subtitle: "Rating 1450 · aadi_iiitbh",
    description:
      "Achieved 2-Star competitive programmer status on CodeChef with a 1450 rating.",
    status: "2-Star",
    tint: "#bde8cc",
    bg: "#182820",
    icon: "spark",
    url: "https://www.codechef.com/users/aadi1026",
  },
  {
    id: "codolio",
    title: "Codolio · aadi@iiitbh",
    subtitle: "600+ DSA Problems",
    description:
      "Consistent problem-solving track record across 600+ DSA problems on Codolio.",
    status: "600+",
    tint: "#d6cef8",
    bg: "#211d30",
    icon: "git",
  },
  {
    id: "sports-board",
    title: "Design Lead · IIIT Bhagalpur",
    subtitle: "Sports Board (2025–2026)",
    description:
      "Delivered promotional design assets and led workshops guiding 100+ students in digital asset creation.",
    status: "Lead",
    tint: "#fac9b8",
    bg: "#2c1e1b",
    icon: "campus",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "design-lead",
    role: "Design Lead — Sports Board",
    org: "IIIT Bhagalpur",
    location: "Bhagalpur, India",
    period: "August 2025 — May 2026",
    badge: "Position of Responsibility",
    points: [
      "Led design initiatives for the Sports Board by delivering high-quality promotional materials across campus events.",
      "Facilitated skill-building workshops guiding 100+ students in digital asset creation.",
    ],
    stack: ["Design Systems", "Digital Assets", "Workshops", "Leadership"],
  },
  {
    id: "buildathon-exp",
    role: "Finalist (Top 2%) — India AI Impact Buildathon",
    org: "National AI Challenge",
    location: "India",
    period: "2026",
    badge: "Top 2%",
    points: [
      "Advanced to the final round in the top 2% of teams with an applied AI system.",
      "Certified finalist recognized for end-to-end engineering and problem framing.",
    ],
    stack: ["Python", "OpenAI API", "FastAPI", "AI Agents"],
  },
  {
    id: "sih-exp",
    role: "Top 16 / 50 Teams — SIH Hackathon 2026",
    org: "IIIT Bhagalpur Internal Round",
    location: "Bhagalpur, India",
    period: "2026",
    badge: "Top 16",
    points: [
      "Ranked among the top 16 out of 50 competing teams during the IIIT Bhagalpur Smart India Hackathon selection.",
    ],
    stack: ["MERN", "FastAPI", "System Design"],
  },
  {
    id: "certs-exp",
    role: "Gemini for Bharat & GDG On Campus Solution Challenge",
    org: "Certifications & Developer Challenges",
    location: "India",
    period: "2025 — 2026",
    badge: "Certified",
    points: [
      "Completed and earned certification in the Gemini for Bharat challenge.",
      "Participated and earned certification in the GDG On Campus Solution Challenge.",
    ],
    stack: ["Gemini API", "GenAI", "Full-Stack Web"],
  },
];

export const detailedSkills: SkillItem[] = [
  { name: "C / C++", category: "Languages", accent: "#818cf8" },
  { name: "Java", category: "Languages", accent: "#fb923c" },
  { name: "Python", category: "Languages", accent: "#facc15" },
  { name: "JavaScript", category: "Languages", accent: "#fde047" },
  { name: "TypeScript", category: "Languages", accent: "#3b82f6" },
  { name: "HTML5 / CSS", category: "Languages", accent: "#f97316" },
  { name: "SQL", category: "Languages", accent: "#c084fc" },

  { name: "React", category: "Web", accent: "#61dafb" },
  { name: "Next.js", category: "Web", accent: "#e4e4e7" },
  { name: "Node.js", category: "Web", accent: "#4ade80" },
  { name: "Express.js", category: "Web", accent: "#a1a1aa" },
  { name: "Socket.io", category: "Web", accent: "#e4e4e7" },
  { name: "REST APIs", category: "Web", accent: "#60a5fa" },
  { name: "JWT Auth", category: "Web", accent: "#f472b6" },

  { name: "MongoDB", category: "Databases & Tools", accent: "#4ade80" },
  { name: "Redis", category: "Databases & Tools", accent: "#f87171" },
  { name: "PostgreSQL", category: "Databases & Tools", accent: "#60a5fa" },
  { name: "Git / GitHub", category: "Databases & Tools", accent: "#fb923c" },
  { name: "Postman", category: "Databases & Tools", accent: "#f97316" },
  { name: "Vercel", category: "Databases & Tools", accent: "#e4e4e7" },
  { name: "Docker (learning)", category: "Databases & Tools", accent: "#38bdf8" },
  { name: "AWS (learning)", category: "Databases & Tools", accent: "#fbbf24" },

  { name: "PyTorch", category: "AI/ML & GenAI", accent: "#f97316" },
  { name: "OpenCV", category: "AI/ML & GenAI", accent: "#38bdf8" },
  { name: "scikit-learn", category: "AI/ML & GenAI", accent: "#fbbf24" },
  { name: "pandas / NumPy", category: "AI/ML & GenAI", accent: "#60a5fa" },
  { name: "OpenAI API", category: "AI/ML & GenAI", accent: "#34d399" },
  { name: "Prompt Engg (CoT)", category: "AI/ML & GenAI", accent: "#c084fc" },
  { name: "LangChain (learning)", category: "AI/ML & GenAI", accent: "#2dd4bf" },
  { name: "RAG / LangGraph", category: "AI/ML & GenAI", accent: "#a78bfa" },
];

export const skillsByCategory: Record<
  "All" | "Web" | "Databases & Tools" | "AI/ML & GenAI" | "Languages",
  string[]
> = {
  All: detailedSkills.map((s) => s.name),
  Languages: detailedSkills
    .filter((s) => s.category === "Languages")
    .map((s) => s.name),
  Web: detailedSkills.filter((s) => s.category === "Web").map((s) => s.name),
  "Databases & Tools": detailedSkills
    .filter((s) => s.category === "Databases & Tools")
    .map((s) => s.name),
  "AI/ML & GenAI": detailedSkills
    .filter((s) => s.category === "AI/ML & GenAI")
    .map((s) => s.name),
};

export const notes: NoteItem[] = [
  {
    id: "agentic-honeypot-notes",
    title: "designing 24h redis sessions for autonomous scam-detection agents",
    date: "feb 2026",
    readTime: "4 min read",
    summary:
      "How retry-enabled Redis persistence keeps multi-turn GPT-4 honeypot conversations reliable.",
    tags: ["fastapi", "redis", "openai"],
    content: [
      "Autonomous scam-engagement APIs need stateful memory across unpredictable multi-turn delays without blocking incoming FastAPI workers.",
      "Using Redis with 24-hour TTL session keys and asynchronous retry queues ensured extracted threat intelligence payloads were reliably persisted and reported even under transient downstream failures.",
    ],
  },
  {
    id: "khata-verse-notes",
    title: "digitizing campus canteen tabs with mern + socket.io",
    date: "oct 2026",
    readTime: "3 min read",
    summary:
      "Building Khata-Verse as a fast PWA with JWT-protected REST endpoints and live vendor inventory.",
    tags: ["mern", "socket.io", "pwa"],
    content: [
      "Campus canteens run on high-frequency micro-transactions and peer bill splits where waiting on stale state creates real queues.",
      "Pairing 12+ JWT-protected REST endpoints with Socket.io inventory broadcasts let students and vendors stay synced in real time on mobile.",
    ],
  },
];

export interface ActivityCell {
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
  dateLabel: string;
  isMilestone?: boolean;
  isFuture?: boolean;
  repoHint?: string;
}

export interface RawContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface ContributionSnapshot {
  matrix: ActivityCell[][];
  months: { label: string; col: number }[];
  total: number;
  updatedAt: string;
}

export const REPO_MILESTONE_DATES: Record<string, string> = {
  "2026-01-05": "chrome-extension & blackjack-aadi",
  "2026-02-12": "Agentic-Honey-Pot-API",
  "2026-06-02": "techaadi1234",
  "2026-07-05": "KHATA-VERSE",
  "2026-08-08": "leetcode",
  "2026-09-02": "ChandraAlign",
  "2026-11-09": "ChandraAlignn",
  "2026-11-19": "Vanaspati-AI",
};

/**
 * Converts a 1D array of daily GitHub contributions + repo creation dates
 * into a 7-row weekly matrix, month column offsets, and summary metadata.
 */
export function buildContributionSnapshot(
  days: RawContributionDay[],
  repoDates: Record<string, string> = REPO_MILESTONE_DATES,
  totalOverride?: number
): ContributionSnapshot {
  if (!days.length) {
    return {
      matrix: [],
      months: [],
      total: 0,
      updatedAt: "",
    };
  }

  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const rows = 7;

  const months: { label: string; col: number }[] = [];
  days.forEach((day, index) => {
    const date = new Date(`${day.date}T00:00:00Z`);
    if (index === 0 || date.getUTCDate() === 1) {
      const col = Math.floor((index + offset) / 7);
      if (months.length && col - months[months.length - 1].col < 2) {
        months.pop();
      }
      months.push({
        label: date.toLocaleDateString("en-US", {
          month: "short",
          timeZone: "UTC",
        }),
        col,
      });
    }
  });

  const matrix: ActivityCell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: weeks }, () => ({
      level: 0 as const,
      count: 0,
      dateLabel: "",
      isFuture: true,
    }))
  );

  let summedTotal = 0;

  days.forEach((day, index) => {
    summedTotal += day.count;
    const slot = offset + index;
    const row = slot % 7;
    const col = Math.floor(slot / 7);
    const repoHint = repoDates[day.date];
    const level =
      day.count === 0
        ? 0
        : day.count === 1
        ? 1
        : day.count < 4
        ? 2
        : day.count < 8
        ? 3
        : 4;

    const formatted = new Date(`${day.date}T00:00:00Z`).toLocaleDateString(
      "en-US",
      { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }
    );

    matrix[row][col] = {
      level,
      count: day.count,
      dateLabel: formatted,
      isMilestone: Boolean(repoHint),
      isFuture: false,
      repoHint,
    };
  });

  for (let r = 0; r < offset; r++) {
    matrix[r][0] = {
      level: 0,
      count: 0,
      dateLabel: "",
      isFuture: false,
    };
  }

  return {
    matrix,
    months,
    total: totalOverride ?? summedTotal,
    updatedAt: days[days.length - 1]?.date ?? "",
  };
}

export const defaultContributionSnapshot = buildContributionSnapshot(
  githubActivity.contributions,
  REPO_MILESTONE_DATES,
  githubActivity.total.lastYear
);

export const contributionMonths = defaultContributionSnapshot.months;

export function getContributionMatrix(): ActivityCell[][] {
  return defaultContributionSnapshot.matrix;
}
