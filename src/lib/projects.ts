import type { Project } from "@/types/project";

// Display order is array order. CineRoll is pinned first; keep it at the top.
export const projects: Project[] = [
  {
    slug: "cineroll",
    name: "CineRoll",
    description:
      "Full-stack film-discovery app for over 9,000 award-nominated and -winning films and series — browse and filter by every award dimension, 'roll' a random film, and get content-based recommendations learned from your taste.",
    problem:
      "Award data is one row per nomination across the Oscars, Golden Globes, Cannes, and Berlinale — the same film appears many times under different titles, languages, and ceremony years. The hard part is entity resolution: collapsing thousands of messy rows into one canonical catalog by pivoting every record through its TMDB ID, then building a real content-based recommender (taste vectors, MMR diversity, a Thompson-sampling roll bandit) on top of the clean signals.",
    stack: [
      "Next.js 16",
      "React 19",
      "Express 5",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js v5",
      "Tailwind CSS v4",
      "Zod",
      "Gemini",
      "Neon",
      "Vercel",
    ],
    category: "full-stack",
    liveUrl: "https://cineroll.de",
    githubUrl: "https://github.com/HitaBeeDev/cineRoll",
    hasCaseStudy: true,
  },
  {
    slug: "dematelab",
    name: "DEMATELab",
    description:
      "Desktop app for cause-and-effect analysis using DEMATEL and its extensions — interactive matrix entry, four solver types, result visualizations, and AI-generated interpretations.",
    problem:
      "DEMATEL studies usually live in hand-built spreadsheets that break with multiple experts and fuzzy/grey number schemes. DEMATELab turns the whole pipeline — linguistic input, weighting, threshold selection, total-relation matrix, clustering — into one GUI, with classical, Fuzzy, Grey, and Fuzzy Z-DEMATEL solvers behind a single interface.",
    stack: [
      "Python",
      "PySide6",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "openpyxl",
      "LLM APIs",
    ],
    category: "desktop",
    githubUrl: "https://github.com/atorkayesh/DEMATELab",
    paperUrl: "https://doi.org/10.1016/j.softx.2026.103172",
    hasCaseStudy: true,
  },
  {
    slug: "policy-coherence-kit",
    name: "Policy Coherence Kit",
    description:
      "Desktop app for assessing and aggregating policy coherence across multiple decision-makers — n×n interaction matrices, three aggregation methods, and a suite of analytical views.",
    problem:
      "Comparing how dozens of policies reinforce or cancel each other across many experts is hard to do by hand. The kit captures each decision-maker's matrix on a 7-point coherence scale, aggregates them by average, majority, or weighted rule, then surfaces coherence scores, Shannon-entropy influence ranges, PCA, and a centrality-ranked policy network.",
    stack: [
      "Python",
      "Tkinter",
      "NumPy",
      "openpyxl",
      "ReportLab",
      "Pillow",
      "LLM APIs",
    ],
    category: "desktop",
    githubUrl: "https://github.com/atorkayesh/PolicyCoherenceKit",
    paperUrl: "https://doi.org/10.1016/j.softx.2026.103149",
    hasCaseStudy: true,
  },
  {
    slug: "shelfwise",
    name: "Shelfwise",
    description:
      "Bilingual (EN/DE) bookshop whose catalog grows from Open Library on demand — hybrid vector + full-text search, transactional checkout, and a Next.js frontend and NestJS API sharing one typed contract.",
    problem:
      "Search has to understand \"cosy mystery under €15\" in English or German without a hosted search service, and checkout must never charge someone for the last copy another buyer just took. Shelfwise fuses up to ten ranked lists (pgvector, weighted tsvector, trigram) with Reciprocal Rank Fusion inside Postgres, and reserves stock all-or-nothing under ID-ordered row locks between Stripe authorisation and capture.",
    stack: [
      "Next.js 16",
      "React 19",
      "NestJS 12",
      "TypeScript 6",
      "PostgreSQL 17",
      "pgvector",
      "Prisma 7",
      "Redis",
      "BullMQ",
      "Stripe",
      "TanStack Query",
      "Zod 4",
      "Playwright",
    ],
    category: "full-stack",
    liveUrl: "https://shelfwise-project.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/shelfWise",
    hasCaseStudy: true,
  },
  {
    slug: "adminix",
    name: "Adminix",
    description:
      "Admin dashboard for managing users, roles, and activity across 10 mock customer accounts — 100k users, fully client-side.",
    problem:
      "The whole app runs without a real backend. MSW intercepts every fetch from a seed file. Designed mutations, pagination, and search to behave like a real API, despite operating entirely client-side without any server interaction.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui",
      "TanStack Query",
      "Zustand",
      "MSW",
      "React Virtual",
      "Zod",
      "Playwright",
      "Vitest",
    ],
    category: "frontend",
    liveUrl: "https://adminix-dashboard.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/adminix",
    hasCaseStudy: true,
  },
  {
    slug: "flyvio",
    name: "Flyvio",
    description:
      "Flight search and booking app — real airport and airline data from OpenFlights, flights generated on demand for any route, no backend.",
    problem:
      "Without a flight API, search results have to be generated. Flyvio pulls from 5,518 real airports and 80 carriers and builds plausible flights for any route at query time — no hardcoded list, no server.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "React Router v6",
    ],
    category: "frontend",
    liveUrl: "https://flyvio.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/flyvio",
    hasCaseStudy: true,
  },
  {
    slug: "lattice",
    name: "Lattice",
    description:
      "Productivity dashboard combining task management, habit tracking, and a Pomodoro timer — all persisted locally with IndexedDB, no account required.",
    problem:
      "Keeping tasks, habits, and focus sessions in sync across pages without a backend. Dexie wraps IndexedDB so everything survives a refresh, and the dashboard aggregates it all into streaks and weekly progress.",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Dexie / IndexedDB",
      "React Hook Form",
      "Zod",
      "React Router",
      "Vitest",
    ],
    category: "frontend",
    liveUrl: "https://lattice-project.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/lattice",
    hasCaseStudy: true,
  },
  {
    slug: "skin-and-silk",
    name: "Skin & Silk",
    description:
      "Luxury beauty storefront with product browsing, cart, order flows, and an editorial blog — all client-side, cart persisted to localStorage.",
    problem:
      "Cart state needs to survive page refreshes and navigations without a backend. A custom Redux middleware syncs the cart slice to localStorage on every dispatch so it rehydrates on load.",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Router v6",
      "Storybook",
    ],
    category: "frontend",
    liveUrl: "https://skin-and-silk.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/skin-and-silk-beauty-shop",
    hasCaseStudy: true,
  },
  {
    slug: "expense-tracker",
    name: "Expense Tracker",
    description:
      "Minimal expense tracker built with Angular — add, view, and delete daily expenses. A deliberate step outside the React stack.",
    problem:
      "Angular's component model, dependency injection, and CLI workflow are different enough from React that building something small first was the right way to get comfortable with it.",
    stack: ["Angular", "TypeScript", "Tailwind CSS", "Karma"],
    category: "frontend",
    liveUrl: "https://simple-expensetracker-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/simple-expense-tracker-app",
    hasCaseStudy: true,
  },
  {
    slug: "wellnest",
    name: "WellNest",
    description:
      "Wellness platform landing page with animated service cards, a draggable testimonial carousel, and an accessible auth modal.",
    problem:
      "Getting scroll-triggered animations, interactive collapsible cards, and a touch-friendly carousel to all feel cohesive without overloading the page with motion.",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Swiper",
      "Material-UI",
    ],
    category: "frontend",
    liveUrl: "https://well-nest.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/wellNest",
    hasCaseStudy: true,
  },
  {
    slug: "iqonnect",
    name: "IQonnect",
    description:
      "Intelligence quiz — 15 scenario-based questions with a countdown timer. Tracks scores across Logical, Emotional, and Intrapersonal categories and reveals your dominant type.",
    problem:
      "Quiz state has a clear lifecycle: idle → in-progress → complete. Keeping the timer, the current question index, and the running category scores in sync without them drifting apart.",
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS"],
    category: "frontend",
    liveUrl: "https://i-qonnect.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/IQonnect",
    hasCaseStudy: true,
  },
  {
    slug: "globalclock",
    name: "GlobalClock",
    description:
      "World clock dashboard — live analog and digital clocks for timezones worldwide, drag-to-reorder, ambient ticking via Web Audio, and a midnight confetti effect per timezone.",
    problem:
      "Every clock ticks independently on its own timezone. Getting live time, analog hand angles, drag-and-drop order persistence, and per-timezone midnight detection to all work together without state getting out of sync.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "dnd-kit",
      "Framer Motion",
      "Web Audio API",
      "Canvas Confetti",
    ],
    category: "frontend",
    liveUrl: "https://simple-global-clock-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/simple-global-clock-app",
    hasCaseStudy: true,
  },
  {
    slug: "review-app",
    name: "Review App",
    description:
      "Angular product review app with a three-step write flow and localStorage persistence — built with Angular Signals, standalone components, and Zod validation.",
    problem:
      "A chance to go deeper with Angular after the expense tracker — specifically Signals for reactive state, standalone components without NgModule, and wiring Zod into Angular's reactive forms.",
    stack: ["Angular 20", "TypeScript", "Tailwind CSS v4", "Zod"],
    category: "frontend",
    liveUrl: "https://simple-review-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/simple-review-app",
    hasCaseStudy: true,
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    description:
      "Tip calculator — enter a bill, pick a preset or custom tip percentage, split by any number of people, and see the per-person breakdown instantly.",
    problem:
      "Preset and custom tip inputs need to stay in sync — selecting a preset clears the custom field, typing a custom value deselects the preset. All outputs recalculate on every keystroke.",
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS"],
    category: "frontend",
    liveUrl: "https://simple-tipcalculator-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/simple-tip-Calculator-app",
    hasCaseStudy: true,
  },
  {
    slug: "packlist",
    name: "Packlist",
    description:
      "Travel packing checklist — add items with quantities, mark them packed, sort by recent / A-Z / packed status, and track progress. List persists across sessions via Zustand + localStorage.",
    problem:
      "Sorting a list that also tracks checked state means the sort order and the packed state need to stay independent — sorting by packed shouldn't permanently reorder the list for other sort modes.",
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
    ],
    category: "frontend",
    liveUrl: "https://simple-travel-checklist-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/simple-travel-checklist-app",
    hasCaseStudy: true,
  },
  {
    slug: "mealwise",
    name: "MealWise",
    description:
      "Responsive meal delivery landing page built with HTML, CSS, and JavaScript. My second project while learning to code.",
    problem:
      "Getting a multi-section layout to hold together across screen sizes using only CSS — no framework, no utility classes, just media queries and flexbox.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "frontend",
    liveUrl: "https://meal-wise-app.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/MealWise",
    hasCaseStudy: true,
  },
  {
    slug: "alpyn-beauty",
    name: "Alpyn Beauty",
    description:
      "Responsive e-commerce storefront with a light/dark mode toggle. My first project when I learned JavaScript.",
    problem:
      "My first JavaScript project. Everything was new — DOM manipulation, event listeners, localStorage, making CSS respond to JS. The dark mode toggle was the first interactive thing I ever built.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "frontend",
    liveUrl: "https://alpyn-beauty.vercel.app",
    githubUrl: "https://github.com/HitaBeeDev/Alpyn-Beauty",
    hasCaseStudy: true,
  },
  /* TODO: add design system project
  {
    slug: "helios-ui",
    name: "Helios UI",
    description: "Typed, accessible component library with CSS custom-property theming.",
    problem:
      "Teams were shipping inaccessible, inconsistently styled components across products. axe violations were caught in QA, not design.",
    stack: ["React", "TypeScript", "Storybook 8", "Radix UI", "Tailwind CSS", "Vitest", "Chromatic"],
    category: "design-systems",
    liveUrl: "https://helios-ui.example.com",
    githubUrl: "https://github.com/HitaBeeDev/helios-ui",
    hasCaseStudy: true,
  },
  */
  /* TODO: add open source project
  {
    slug: "radix-a11y-fix",
    name: "Radix UI — A11y Fix",
    description: "Merged upstream fix for a missing aria-expanded on the Combobox trigger.",
    problem:
      "Screen readers couldn't communicate the open/closed state of the Combobox to keyboard users. The issue had been open for several months.",
    stack: ["TypeScript", "Radix UI", "Playwright", "axe-core"],
    category: "open-source",
    githubUrl: "https://github.com/radix-ui/primitives/pull/0000",
    hasCaseStudy: true,
  },
  */
  /* TODO: add fullstack project
  {
    slug: "saas-starter",
    name: "SaaS Starter",
    description: "Full-stack SaaS with end-to-end TypeScript, Supabase RLS, and Stripe billing.",
    problem:
      "Wanted a production-grade starting point with type safety from the database schema through to the React component — no any, no implicit trust.",
    stack: ["Next.js", "tRPC", "Clerk", "Supabase", "Stripe", "Zod", "Vercel"],
    category: "full-stack",
    liveUrl: "https://saas-starter.example.com",
    githubUrl: "https://github.com/HitaBeeDev/saas-starter",
    hasCaseStudy: true,
  },
  */
];
