import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { trackBySlug, type Track } from "@/data/tracks";
import { Card } from "@/components/ui/card";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useProgress } from "@/hooks/use-progress";
import { useWishlist } from "@/hooks/use-wishlist";
import {
  ExternalLinkIcon, ArrowLeftIcon, VideoIcon, BookOpenIcon, FileTextIcon,
  CodeIcon, GraduationCapIcon, LibraryIcon, MessageCircleIcon, PlayIcon,
  NotebookIcon, ClipboardListIcon, ArrowRightIcon,
  BookmarkPlusIcon, BookmarkFilledIcon,
  LeetCodeIcon, GeeksForGeeksIcon, CodeforcesIcon,
} from "@/components/icons";
import type { Resource } from "@/data/tracks";

export const Route = createFileRoute("/track/$slug")({
  loader: ({ params }) => {
    const t = trackBySlug(params.slug);
    if (!t) throw notFound();
    return { slug: params.slug, title: t.title, tagline: t.tagline, topics: t.topics };
  },
  head: ({ loaderData }) => {
    const d = loaderData;
    if (!d) return { meta: [{ title: "Track" }] };
    return {
      meta: [
        { title: `${d.title} — MAANG Learn X` },
        { name: "description", content: d.tagline },
        { property: "og:title", content: `${d.title} — MAANG Learn X` },
        { property: "og:description", content: d.tagline },
      ],
    };
  },
  component: TrackPage,
  notFoundComponent: () => (
    <div className="p-12 text-center">
      <h1 className="text-2xl font-bold">Track not found</h1>
      <Button asChild className="mt-4"><Link to="/">Go home</Link></Button>
    </div>
  ),
});

/* ─── DSA section definitions ─── */
const dsaSections = [
  {
    id: "video-courses",
    title: "DSA Video Full Course",
    description: "Complete video lectures for DSA in Python, Java & C++. From beginner to advanced — curated playlists from top educators.",
    image: "/tracks/dsa-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/dsa/videos",
  },
  {
    id: "full-notes",
    title: "DSA Full Notes",
    description: "Comprehensive notes, roadmaps, PDFs and theory resources. Python-specific guides, pattern sheets and structured learning paths.",
    image: "/tracks/dsa-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/dsa/notes",
  },
  {
    id: "practice-questions",
    title: "Coding Practice Questions",
    description: "Curated coding sheets, interview questions, bootcamps and AI-powered courses. Practice 400+ problems across all DSA topics.",
    image: "/tracks/dsa-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/dsa/practice",
  },
];

/* ─── Aptitude section definitions ─── */
const aptitudeSections = [
  {
    id: "apt-video-courses",
    title: "Aptitude Video Full Course",
    description: "Complete video lectures for aptitude — quantitative, logical reasoning and verbal ability. Curated playlists from top educators and structured guided paths.",
    image: "/tracks/aptitude-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/aptitude/videos",
  },
  {
    id: "apt-full-notes",
    title: "Aptitude Full Notes",
    description: "Comprehensive notes, cheat sheets, formulas and theory resources. 18-topic cheat sheet, GfG placement notes and topic-wise Q&A.",
    image: "/tracks/aptitude-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/aptitude/notes",
  },
  {
    id: "apt-practice-questions",
    title: "Aptitude Interview Prep",
    description: "Topic-wise mock tests, practice questions and cheat sheets. Practice 500+ aptitude problems across quantitative, logical reasoning and verbal ability.",
    image: "/tracks/aptitude-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/aptitude/practice",
  },
];

/* ─── Full Stack section definitions ─── */
const fullstackSections = [
  {
    id: "fs-video-courses",
    title: "Full Stack Video Full Course",
    description: "Complete video lectures for Full Stack Development — HTML/CSS, JavaScript, React, Node.js, MongoDB, MySQL, Django, Spring Boot and more with projects.",
    image: "/tracks/fullstack-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/fullstack/videos",
  },
  {
    id: "fs-full-notes",
    title: "Full Stack Full Notes",
    description: "Comprehensive notes, roadmaps, documentation and guides. Frontend, backend, databases and free certifications for complete full stack mastery.",
    image: "/tracks/fullstack-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/fullstack/notes",
  },
  {
    id: "fs-practice-questions",
    title: "Full Stack Interview Prep",
    description: "Full stack project ideas, interview questions and free certifications. Practice 50+ projects across frontend, backend and databases.",
    image: "/tracks/fullstack-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/fullstack/practice",
  },
];

/* ─── AI & ML section definitions ─── */
const aiMlSections = [
  {
    id: "ai-ml-video-courses",
    title: "AI & ML Video Full Course",
    description: "Complete video lectures for AI & ML — Machine Learning, Deep Learning, NLP, LLMs, Generative AI, LangChain, RAG and MLOps with hands-on projects.",
    image: "/tracks/ai-ml-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/ai-ml/videos",
  },
  {
    id: "ai-ml-full-notes",
    title: "AI & ML Full Notes",
    description: "Comprehensive notes for AI & ML — ML, DL, NLP, LLMs, RAG, LangChain, Computer Vision and MLOps guides and documentation.",
    image: "/tracks/ai-ml-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/ai-ml/notes",
  },
  {
    id: "ai-ml-practice-questions",
    title: "AI & ML Interview Prep",
    description: "Interview questions, hands-on projects and LLM agent frameworks. Practice ML interview prep, build 100+ projects and master LangChain, RAG and multi-agent systems.",
    image: "/tracks/ai-ml-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/ai-ml/practice",
  },
];

/* ─── Core CS section definitions ─── */
const coreCsSections = [
  {
    id: "cs-video-courses",
    title: "Core CS Video Full Course",
    description: "Complete video lectures for OS, DBMS, Computer Networks and OOPs. Curated playlists covering scheduling, SQL, OSI model, normalization and OOP principles.",
    image: "/tracks/core-cs-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/core-cs/videos",
  },
  {
    id: "cs-full-notes",
    title: "Core CS Full Notes",
    description: "Comprehensive notes for OS, DBMS, CN and OOPs. Free textbooks, GfG tutorials, SQL guides, SOLID principles and Kurose & Ross.",
    image: "/tracks/core-cs-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/core-cs/notes",
  },
  {
    id: "cs-practice-questions",
    title: "Core CS Interview Prep",
    description: "Curated interview questions for OS, DBMS, CN and OOPs. Practice 200+ questions — scheduling, SQL, TCP/IP, OOPs and more.",
    image: "/tracks/core-cs-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/core-cs/practice",
  },
];

/* ─── System Design section definitions ─── */
const sdSections = [
  {
    id: "sd-video-courses",
    title: "System Design Video Full Course",
    description: "Complete video lectures for System Design — HLD fundamentals, scaling, caching, load balancing, distributed systems and real-world case studies.",
    image: "/tracks/system-design-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/system-design/videos",
  },
  {
    id: "sd-full-notes",
    title: "System Design Full Notes",
    description: "Comprehensive notes, PDF books, LLD guides and theory resources. Alex Xu's insider guide, HelloInterview LLD series and curated interview Q&A.",
    image: "/tracks/system-design-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/system-design/notes",
  },
  {
    id: "sd-practice-questions",
    title: "System Design Interview Prep",
    description: "Curated system design interview questions, LLD practice problems and real-world case studies. Practice designing scalable systems for MAANG.",
    image: "/tracks/system-design-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/system-design/practice",
  },
];

/* ─── Git & Linux section definitions ─── */
const gitLinuxSections = [
  {
    id: "gl-video-courses",
    title: "Git, GitHub & Linux Video Full Course",
    description: "Complete video lectures for Git, GitHub & Linux — version control, branching, rebasing, shell commands, file permissions and system administration.",
    image: "/tracks/git-linux-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/git-linux/videos",
  },
  {
    id: "gl-full-notes",
    title: "Git, GitHub & Linux Full Notes",
    description: "Comprehensive notes, cheat sheets, tutorials and documentation for Git, GitHub & Linux — commands, workflows, branching strategies and shell scripting.",
    image: "/tracks/git-linux-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/git-linux/notes",
  },
  {
    id: "gl-practice-questions",
    title: "Git, GitHub & Linux Interview Prep",
    description: "Interview questions, hands-on practice and Q&A for Git, GitHub & Linux. Master version control workflows, shell commands and system administration concepts.",
    image: "/tracks/git-linux-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/git-linux/practice",
  },
];

/* ─── Maths for Engineering section definitions ─── */
const mathSections = [
  {
    id: "math-video-courses",
    title: "Maths for Engineering Video Full Course",
    description: "Complete video lectures for Engineering Mathematics — Statistics, Linear Algebra, Calculus, Discrete Math and Probability with curated playlists.",
    image: "/tracks/math-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/math/videos",
  },
  {
    id: "math-full-notes",
    title: "Maths for Engineering Full Notes",
    description: "Comprehensive notes, cheat sheets, PDFs and theory resources. MIT, Stanford and top educator notes for all engineering math topics.",
    image: "/tracks/math-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/math/notes",
  },
  {
    id: "math-practice-questions",
    title: "Maths for Engineering Interview Prep Q&A",
    description: "Curated practice questions, interview Q&A and problem sets. Statistics, Linear Algebra, Calculus, Discrete Math and Probability from top platforms.",
    image: "/tracks/math-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/math/practice",
  },
];

/* ─── Data Science & Analytics section definitions ─── */
const dataScienceSections = [
  {
    id: "ds-video-courses",
    title: "Data Science & Analytics Video Full Course",
    description: "Complete video lectures for Data Science & Analytics — Python, SQL, EDA, Visualization, ML, Power BI & Tableau with curated playlists.",
    image: "/tracks/data-science-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/data-science/videos",
  },
  {
    id: "ds-full-notes",
    title: "Data Science & Analytics Full Notes",
    description: "Comprehensive notes, cheat sheets, documentation and theory resources. Python, SQL, EDA, ML and BI tools from official sources.",
    image: "/tracks/data-science-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/data-science/notes",
  },
  {
    id: "ds-practice-questions",
    title: "Data Science & Analytics Interview Prep Q&A",
    description: "Curated interview questions, practice problems, case studies and competitions. Python, SQL, Statistics, ML and real-world data science.",
    image: "/tracks/data-science-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/data-science/practice",
  },
];

/* ─── Cloud & DevOps section definitions ─── */
const cloudDevopsSections = [
  {
    id: "cd-video-courses",
    title: "Cloud & DevOps Video Full Course",
    description: "Complete video lectures for Cloud & DevOps — AWS, Docker, CI/CD, Kubernetes, Terraform, Vercel and deployment strategies.",
    image: "/tracks/cloud-devops-sections/video-courses.png",
    badge: "VIDEO COURSES",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-blue-500/40",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
    icon: PlayIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_230/0.35)]",
    link: "/track/cloud-devops/videos",
  },
  {
    id: "cd-full-notes",
    title: "Cloud & DevOps Full Notes",
    description: "Comprehensive notes, tutorials and docs for Cloud & DevOps — AWS, Docker, Kubernetes, CI/CD, Terraform and deployment guides.",
    image: "/tracks/cloud-devops-sections/full-notes.png",
    badge: "NOTES & GUIDES",
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: NotebookIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.65_0.18_155/0.35)]",
    link: "/track/cloud-devops/notes",
  },
  {
    id: "cd-practice-questions",
    title: "Cloud & DevOps Interview Prep",
    description: "Interview questions, hands-on practice and Q&A for Cloud & DevOps. Master AWS, Docker, CI/CD pipelines and deployment strategies.",
    image: "/tracks/cloud-devops-sections/interview-prep.png",
    badge: "PRACTICE & INTERVIEW",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderHover: "hover:border-violet-500/40",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: ClipboardListIcon,
    glowColor: "shadow-[0_10px_40px_-10px_oklch(0.6_0.22_290/0.35)]",
    link: "/track/cloud-devops/practice",
  },
];

function AiMlRoadmap() {
  const steps = [
    { label: "Python", desc: "Syntax, data structures, OOP, scripting & virtual environments", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
    { label: "Git & GitHub", desc: "Version control, branching, PRs, code review & collaboration", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
    { label: "Linux & CLI", desc: "Shell, processes, permissions, networking & dev tooling", from: "from-emerald-400", to: "to-teal-600", glow: "oklch(0.7 0.17 160 / 0.45)" },
    { label: "SQL & Databases", desc: "SQL queries, joins, indexes, relational & NoSQL basics", from: "from-blue-400", to: "to-indigo-600", glow: "oklch(0.64 0.18 250 / 0.45)" },
    { label: "Maths & Statistics", desc: "Linear algebra, calculus, probability & statistics for AI", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
    { label: "Data Analysis", desc: "NumPy, Pandas, EDA, visualization & data cleaning", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
    { label: "Data Engineering", desc: "ETL, pipelines, data quality & feature stores basics", from: "from-teal-400", to: "to-emerald-600", glow: "oklch(0.7 0.15 175 / 0.45)" },
    { label: "Machine Learning", desc: "Supervised/unsupervised learning, metrics & model selection", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
    { label: "Feature Engineering", desc: "Feature creation, selection, leakage prevention & experiments", from: "from-purple-400", to: "to-fuchsia-600", glow: "oklch(0.64 0.23 310 / 0.45)" },
    { label: "Deep Learning", desc: "Neural nets, backprop, optimizers & regularization", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
    { label: "Neural Networks", desc: "CNNs, RNNs, Transformers & attention mechanisms", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
    { label: "NLP", desc: "Tokenization, embeddings, transformers & NLP tasks", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
    { label: "Computer Vision", desc: "Classification, detection, segmentation & vision systems", from: "from-orange-400", to: "to-red-500", glow: "oklch(0.7 0.2 40 / 0.45)" },
    { label: "Docker & Containers", desc: "Images, containers, Dockerfiles, Compose & reproducibility", from: "from-sky-500", to: "to-blue-600", glow: "oklch(0.66 0.16 235 / 0.45)" },
    { label: "APIs & FastAPI", desc: "REST APIs, FastAPI, validation & model serving", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
    { label: "MLOps & CI/CD", desc: "Pipelines, experiment tracking, CI/CD & model registry", from: "from-green-500", to: "to-emerald-700", glow: "oklch(0.66 0.17 150 / 0.45)" },
    { label: "Cloud Platforms", desc: "AWS/GCP/Azure basics, storage, compute & managed ML", from: "from-indigo-500", to: "to-violet-700", glow: "oklch(0.58 0.22 275 / 0.45)" },
    { label: "LLMs", desc: "Pretraining, fine-tuning, tokenization & inference", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
    { label: "Prompt Engineering", desc: "Prompt design, few-shot, tool use & structured outputs", from: "from-amber-500", to: "to-yellow-500", glow: "oklch(0.8 0.17 85 / 0.45)" },
    { label: "Hugging Face & PEFT", desc: "Transformers, datasets, LoRA/PEFT & fine-tuning", from: "from-yellow-400", to: "to-amber-600", glow: "oklch(0.82 0.16 90 / 0.45)" },
    { label: "Vector DBs", desc: "Embeddings, FAISS/Pinecone/Chroma & semantic search", from: "from-cyan-500", to: "to-blue-600", glow: "oklch(0.7 0.16 220 / 0.45)" },
    { label: "RAG Systems", desc: "Chunking, retrieval, reranking & grounded generation", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
    { label: "LangChain", desc: "Chains, retrievers, tools, memory & orchestration", from: "from-emerald-500", to: "to-green-600", glow: "oklch(0.7 0.18 150 / 0.45)" },
    { label: "LangGraph", desc: "Stateful agent graphs, workflows & orchestration", from: "from-violet-500", to: "to-fuchsia-600", glow: "oklch(0.63 0.24 310 / 0.45)" },
    { label: "Generative AI", desc: "Multimodal GenAI apps, diffusion & production systems", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
    { label: "Agentic AI", desc: "Autonomous agents, tool use, planning & multi-agent systems", from: "from-blue-500", to: "to-violet-600", glow: "oklch(0.58 0.23 275 / 0.45)" },
    { label: "LLM Evals & Observability", desc: "Evals, tracing, monitoring, guardrails & responsible AI", from: "from-rose-500", to: "to-pink-600", glow: "oklch(0.66 0.22 355 / 0.45)" },
  ];

  const projects = [
    { title: "ML Prediction System", desc: "End-to-end supervised ML pipeline with SQL data, feature engineering & evaluation.", tag: "ML", grad: "from-violet-500 to-indigo-600" },
    { title: "Deep Learning Vision/NLP App", desc: "Train and serve a CNN or transformer model for a real-world task.", tag: "DL", grad: "from-fuchsia-500 to-purple-600" },
    { title: "Dockerized FastAPI MLOps Service", desc: "Containerized model API with CI/CD, monitoring & cloud deployment basics.", tag: "MLOps", grad: "from-lime-500 to-green-600" },
    { title: "LangChain RAG Assistant", desc: "RAG app with vector DB, prompt engineering, citations & grounded answers.", tag: "RAG", grad: "from-teal-500 to-cyan-600" },
    { title: "LangGraph Agentic Workflow", desc: "Stateful multi-tool agent with evals, observability & guardrails.", tag: "Agents", grad: "from-blue-500 to-violet-600" },
  ];

  const path = "M 70 90 C 240 30, 420 30, 600 90 C 780 150, 960 150, 1130 90 C 1090 220, 920 250, 600 250 C 280 250, 110 280, 70 360 C 110 440, 280 470, 600 470 C 920 470, 1090 440, 1130 360 C 1080 500, 860 540, 600 540 C 340 540, 140 520, 70 560";

  return (
    <section className="mb-14">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">AI/ML & GenAI Engineer Roadmap</h2>
        <p className="text-muted-foreground max-w-3xl">
          Complete industry-standard roadmap covering Python, Git, Linux, SQL, Maths, Data, ML, DL, NLP, CV, Docker, MLOps, Cloud, LLMs, Prompt Engineering, Hugging Face/PEFT, Vector DBs, RAG, LangChain, LangGraph, GenAI, Agentic AI and LLM Evals. Topic names are shown on the path; hover a node for details.
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl" style={{ perspective: "1800px" }}>
        <div
          className="relative rounded-3xl border border-white/60 bg-gradient-to-br from-white/85 via-violet-50/50 to-sky-50/60 backdrop-blur-xl px-4 py-8 sm:px-8 sm:py-12 overflow-visible"
          style={{
            transform: "rotateX(6deg) rotateZ(-0.3deg)",
            transformStyle: "preserve-3d",
            boxShadow:
              "0 60px 120px -40px oklch(0.5 0.22 265 / 0.35), 0 25px 50px -25px oklch(0.62 0.19 55 / 0.25), inset 0 1px 0 oklch(1 0 0 / 0.85)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_12%_18%,oklch(0.72_0.18_55/0.2),transparent_38%),radial-gradient(ellipse_at_88%_22%,oklch(0.62_0.22_265/0.2),transparent_40%),radial-gradient(ellipse_at_50%_95%,oklch(0.7_0.16_160/0.16),transparent_45%)]" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 640" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="roadMain" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.72 0.18 55)" />
                <stop offset="30%" stopColor="oklch(0.62 0.22 265)" />
                <stop offset="60%" stopColor="oklch(0.68 0.18 160)" />
                <stop offset="100%" stopColor="oklch(0.65 0.23 300)" />
              </linearGradient>
              <filter id="roadGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d={path} fill="none" stroke="oklch(0.25 0.04 260 / 0.1)" strokeWidth="56" strokeLinecap="round" />
            <path d={path} fill="none" stroke="url(#roadMain)" strokeWidth="32" strokeLinecap="round" opacity="0.4" filter="url(#roadGlow)" />
            <path d={path} fill="none" stroke="white" strokeWidth="5" strokeDasharray="22 18" strokeLinecap="round" opacity="0.95" />
          </svg>

          <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-3 sm:gap-x-4 gap-y-10 sm:gap-y-14 py-4 sm:py-6">
            {steps.map((step, i) => {
              const row = Math.floor(i / 7);
              const offset = row % 2 === 0 ? "sm:translate-y-0" : "sm:translate-y-8";
              return (
                <div key={step.label} className={`relative flex justify-center ${offset}`}>
                  <div className="group relative flex flex-col items-center text-center w-full max-w-[9.5rem]">
                    <button
                      type="button"
                      className={`relative z-20 flex h-13 w-13 sm:h-14 sm:w-14 md:h-15 md:w-15 items-center justify-center rounded-full bg-gradient-to-br ${step.from} ${step.to} text-white text-base sm:text-lg font-extrabold transition-all duration-300 hover:scale-110 hover:-translate-y-1.5 focus:outline-none`}
                      style={{
                        transform: "translateZ(50px)",
                        boxShadow: `0 18px 32px -12px ${step.glow}, 0 8px 0 oklch(0 0 0 / 0.12), inset 0 2px 8px oklch(1 0 0 / 0.4), inset 0 -4px 8px oklch(0 0 0 / 0.12)`,
                        height: "3.5rem",
                        width: "3.5rem",
                      }}
                      aria-label={`${step.label}: ${step.desc}`}
                    >
                      <span className="drop-shadow">{i + 1}</span>
                    </button>

                    <div className={`mt-2 h-1.5 w-9 rounded-full bg-gradient-to-r ${step.from} ${step.to} opacity-80`} />
                    <div className="mt-1.5 text-[10px] sm:text-[11px] font-extrabold leading-tight text-slate-800 px-0.5">
                      {step.label}
                    </div>

                    <div className="pointer-events-none absolute left-1/2 bottom-[calc(100%+6px)] z-50 w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-white/70 bg-white/96 backdrop-blur-xl px-4 py-3 text-center opacity-0 scale-95 shadow-[0_25px_50px_-20px_oklch(0.2_0.05_260/0.45)] transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0">
                      <div className={`mx-auto mb-2 h-1.5 w-12 rounded-full bg-gradient-to-r ${step.from} ${step.to}`} />
                      <div className="text-sm font-extrabold leading-tight text-slate-800">{step.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-600">{step.desc}</div>
                      <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-white/70 bg-white/96" />
                    </div>

                    {i < steps.length - 1 && (
                      <div
                        className="pointer-events-none absolute top-7 left-[calc(50%+1.9rem)] hidden xl:block h-[4px] rounded-full"
                        style={{
                          width: "calc(100% - 1.5rem)",
                          maxWidth: "3.5rem",
                          background: "linear-gradient(90deg, oklch(0.62 0.22 265 / 0.75), oklch(0.7 0.18 160 / 0.55))",
                          boxShadow: "0 2px 8px oklch(0.6 0.2 260 / 0.25)",
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-xl md:text-2xl font-bold mb-2">Capstone Projects</h3>
        <p className="text-muted-foreground mb-5 max-w-3xl">Build 5+ industry-grade projects to complete the AI/ML, GenAI & Agentic AI journey.</p>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {projects.map((p, idx) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/75 backdrop-blur p-4 shadow-[0_10px_30px_-15px_oklch(0.3_0.05_260/0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_oklch(0.5_0.2_265/0.35)]"
            >
              <div className={`absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r ${p.grad}`} />
              <div className="mt-2 mb-2 flex items-center justify-between">
                <span className={`inline-flex items-center rounded-full bg-gradient-to-r ${p.grad} px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm`}>{p.tag}</span>
                <span className="text-xs font-bold text-muted-foreground">#{idx + 1}</span>
              </div>
              <div className="text-sm font-extrabold leading-tight mb-1 text-slate-800">{p.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FullstackRoadmap() {
  const steps = [
    { label: "HTML", desc: "Semantic HTML, forms, tables, SEO basics & accessibility", from: "from-orange-400", to: "to-red-500", glow: "oklch(0.7 0.2 40 / 0.45)" },
    { label: "CSS", desc: "Selectors, box model, flexbox, grid, responsive design, animations & Tailwind CSS", from: "from-blue-400", to: "to-indigo-600", glow: "oklch(0.64 0.18 250 / 0.45)" },
    { label: "JavaScript", desc: "Fundamentals, ES6+, DOM, events, closures, promises, async/await, event loop, fetch & error handling", from: "from-yellow-400", to: "to-amber-600", glow: "oklch(0.82 0.16 90 / 0.45)" },
    { label: "React.js", desc: "JSX, components, props, state, hooks, React Router, Context API, Redux Toolkit, API integration & TypeScript", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
    { label: "Node.js & Express", desc: "Node fundamentals, NPM, REST APIs, routing, middleware, error handling, MVC architecture & file handling", from: "from-emerald-500", to: "to-green-700", glow: "oklch(0.66 0.17 150 / 0.45)" },
    { label: "SQL & MongoDB", desc: "PostgreSQL, joins, subqueries, indexing, transactions & design plus MongoDB, Mongoose, aggregation & schema design", from: "from-green-400", to: "to-emerald-600", glow: "oklch(0.7 0.17 155 / 0.45)" },
    { label: "Auth & Security", desc: "REST API design, JWT, OAuth 2.0, cookies, sessions, bcrypt, RBAC, validation, rate limiting & API security", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
    { label: "DevOps & CI/CD", desc: "Git, GitHub, Linux, terminal, Docker, Compose, CI/CD pipelines, GitHub Actions & testing with Jest/Supertest", from: "from-sky-500", to: "to-blue-600", glow: "oklch(0.66 0.16 235 / 0.45)" },
    { label: "System & Web", desc: "How the internet works, client-server, HTTP/HTTPS, DNS, TCP/IP, SSL/TLS, WebSockets, caching, load balancing, proxy, CDN & system design", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
    { label: "Cloud & Deployment", desc: "AWS (EC2, S3, RDS, IAM, CloudFront), Vercel, Render, Nginx, domains, HTTPS, env vars, prod deployment, monitoring & logging", from: "from-indigo-500", to: "to-violet-700", glow: "oklch(0.58 0.22 275 / 0.45)" },
    { label: "Industry Projects", desc: "Build 5+ AI-integrated full-stack applications that prove real engineering skills beyond basic CRUD", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
  ];

  const projects = [
    { title: "AI Project Management SaaS", desc: "Teams, projects, tasks & roles with AI task generation, summaries, realtime collaboration, notifications & subscription payments.", tag: "SaaS", grad: "from-violet-500 to-indigo-600" },
    { title: "AI Document Intelligence & RAG", desc: "Upload PDF/DOCX, chat with documents via RAG, vector DB semantic search, source citations & conversation history.", tag: "RAG", grad: "from-fuchsia-500 to-purple-600" },
    { title: "AI-Powered E-commerce", desc: "Catalogue, cart & checkout, payment gateway, AI product recommendations, shopping assistant, admin dashboard & order management.", tag: "Commerce", grad: "from-lime-500 to-green-600" },
    { title: "AI Customer Support & CRM", desc: "Customer & ticket management, AI chatbot, ticket classification & prioritization, email integration, analytics & role-based access.", tag: "CRM", grad: "from-teal-500 to-cyan-600" },
    { title: "AI Developer Productivity", desc: "Repo integration, AI code review & bug explanations, automated PR summaries, developer activity analytics & GitHub API integration.", tag: "DevTools", grad: "from-blue-500 to-violet-600" },
    { title: "AI Agent & Workflow Automation", desc: "Visual workflow builder, AI agents with tool calling, multi-step automation, API integrations, execution history & human approval.", tag: "Agents", grad: "from-amber-500 to-orange-600" },
  ];

  const path = "M 70 90 C 240 30, 420 30, 600 90 C 780 150, 960 150, 1130 90 C 1090 220, 920 250, 600 250 C 280 250, 110 280, 70 360 C 110 440, 280 470, 600 470 C 920 470, 1090 440, 1130 360 C 1080 500, 860 540, 600 540 C 340 540, 140 520, 70 560";

  return (
    <section className="mb-14">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Full Stack Developer Roadmap</h2>
        <p className="text-muted-foreground max-w-3xl">
          Complete job-ready full-stack roadmap in 11 steps — HTML, CSS, JavaScript, React.js, Node.js & Express, SQL & MongoDB, authentication & security, DevOps & CI/CD, system & web fundamentals, cloud & deployment, and industry-level AI-integrated projects. Topic names are shown on the path; hover a node for details.
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl" style={{ perspective: "1800px" }}>
        <div
          className="relative rounded-3xl border border-white/60 bg-gradient-to-br from-white/85 via-violet-50/50 to-sky-50/60 backdrop-blur-xl px-4 py-8 sm:px-8 sm:py-12 overflow-visible"
          style={{
            transform: "rotateX(6deg) rotateZ(-0.3deg)",
            transformStyle: "preserve-3d",
            boxShadow:
              "0 60px 120px -40px oklch(0.5 0.22 265 / 0.35), 0 25px 50px -25px oklch(0.62 0.19 55 / 0.25), inset 0 1px 0 oklch(1 0 0 / 0.85)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_12%_18%,oklch(0.72_0.18_55/0.2),transparent_38%),radial-gradient(ellipse_at_88%_22%,oklch(0.62_0.22_265/0.2),transparent_40%),radial-gradient(ellipse_at_50%_95%,oklch(0.7_0.16_160/0.16),transparent_45%)]" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 640" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="roadMainFs" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.72 0.18 55)" />
                <stop offset="30%" stopColor="oklch(0.62 0.22 265)" />
                <stop offset="60%" stopColor="oklch(0.68 0.18 160)" />
                <stop offset="100%" stopColor="oklch(0.65 0.23 300)" />
              </linearGradient>
              <filter id="roadGlowFs" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d={path} fill="none" stroke="oklch(0.25 0.04 260 / 0.1)" strokeWidth="56" strokeLinecap="round" />
            <path d={path} fill="none" stroke="url(#roadMainFs)" strokeWidth="32" strokeLinecap="round" opacity="0.4" filter="url(#roadGlowFs)" />
            <path d={path} fill="none" stroke="white" strokeWidth="5" strokeDasharray="22 18" strokeLinecap="round" opacity="0.95" />
          </svg>

          <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-3 sm:gap-x-4 gap-y-10 sm:gap-y-14 py-4 sm:py-6">
            {steps.map((step, i) => {
              const row = Math.floor(i / 7);
              const offset = row % 2 === 0 ? "sm:translate-y-0" : "sm:translate-y-8";
              return (
                <div key={step.label} className={`relative flex justify-center ${offset}`}>
                  <div className="group relative flex flex-col items-center text-center w-full max-w-[9.5rem]">
                    <button
                      type="button"
                      className={`relative z-20 flex h-13 w-13 sm:h-14 sm:w-14 md:h-15 md:w-15 items-center justify-center rounded-full bg-gradient-to-br ${step.from} ${step.to} text-white text-base sm:text-lg font-extrabold transition-all duration-300 hover:scale-110 hover:-translate-y-1.5 focus:outline-none`}
                      style={{
                        transform: "translateZ(50px)",
                        boxShadow: `0 18px 32px -12px ${step.glow}, 0 8px 0 oklch(0 0 0 / 0.12), inset 0 2px 8px oklch(1 0 0 / 0.4), inset 0 -4px 8px oklch(0 0 0 / 0.12)`,
                        height: "3.5rem",
                        width: "3.5rem",
                      }}
                      aria-label={`${step.label}: ${step.desc}`}
                    >
                      <span className="drop-shadow">{i + 1}</span>
                    </button>

                    <div className={`mt-2 h-1.5 w-9 rounded-full bg-gradient-to-r ${step.from} ${step.to} opacity-80`} />
                    <div className="mt-1.5 text-[10px] sm:text-[11px] font-extrabold leading-tight text-slate-800 px-0.5">
                      {step.label}
                    </div>

                    <div className="pointer-events-none absolute left-1/2 bottom-[calc(100%+6px)] z-50 w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-white/70 bg-white/96 backdrop-blur-xl px-4 py-3 text-center opacity-0 scale-95 shadow-[0_25px_50px_-20px_oklch(0.2_0.05_260/0.45)] transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0">
                      <div className={`mx-auto mb-2 h-1.5 w-12 rounded-full bg-gradient-to-r ${step.from} ${step.to}`} />
                      <div className="text-sm font-extrabold leading-tight text-slate-800">{step.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-600">{step.desc}</div>
                      <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-white/70 bg-white/96" />
                    </div>

                    {i < steps.length - 1 && (
                      <div
                        className="pointer-events-none absolute top-7 left-[calc(50%+1.9rem)] hidden xl:block h-[4px] rounded-full"
                        style={{
                          width: "calc(100% - 1.5rem)",
                          maxWidth: "3.5rem",
                          background: "linear-gradient(90deg, oklch(0.62 0.22 265 / 0.75), oklch(0.7 0.18 160 / 0.55))",
                          boxShadow: "0 2px 8px oklch(0.6 0.2 260 / 0.25)",
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-xl md:text-2xl font-bold mb-2">Capstone Projects</h3>
        <p className="text-muted-foreground mb-5 max-w-3xl">Build 5+ AI-integrated full-stack applications that demonstrate real engineering skills, not just basic CRUD operations.</p>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/75 backdrop-blur p-4 shadow-[0_10px_30px_-15px_oklch(0.3_0.05_260/0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_oklch(0.5_0.2_265/0.35)]"
            >
              <div className={`absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r ${p.grad}`} />
              <div className="mt-2 mb-2 flex items-center justify-between">
                <span className={`inline-flex items-center rounded-full bg-gradient-to-r ${p.grad} px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm`}>{p.tag}</span>
                <span className="text-xs font-bold text-muted-foreground">#{idx + 1}</span>
              </div>
              <div className="text-sm font-extrabold leading-tight mb-1 text-slate-800">{p.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackPage() {
  const typeIcon: Record<Resource["type"], React.ComponentType<{ className?: string }>> = {
    video: VideoIcon,
    article: FileTextIcon,
    practice: CodeIcon,
    docs: BookOpenIcon,
    course: GraduationCapIcon,
    book: LibraryIcon,
  };

  const data = Route.useLoaderData();
  const trackFull = trackBySlug(data.slug);
  if (!trackFull) return null;
  const Icon = trackFull.icon;
  const { doneIds, toggle, isLoggedIn } = useProgress();
  const { wishlistIds, addToWishlist, removeFromWishlist } = useWishlist();

  const totalResources = data.topics.reduce((a, t) => a + t.resources.length, 0);
  const doneCount = data.topics.reduce(
    (a, t) => a + t.resources.filter((r) => doneIds.has(r.id)).length,
    0
  );
  const pct = totalResources ? Math.round((doneCount / totalResources) * 100) : 0;
  const pctStyle = { width: pct + "%" };

  const isDsa = data.slug === "dsa";
  const isSystemDesign = data.slug === "system-design";
  const isAptitude = data.slug === "aptitude";
  const isCoreCs = data.slug === "core-cs";
  const isFullstack = data.slug === "fullstack";
  const isAiMl = data.slug === "ai-ml";
  const isGitLinux = data.slug === "git-linux";
  const isCloudDevops = data.slug === "cloud-devops";
  const isMath = data.slug === "math";
  const isDataScience = data.slug === "data-science";
  const activeSections = isDsa ? dsaSections : isSystemDesign ? sdSections : isAptitude ? aptitudeSections : isCoreCs ? coreCsSections : isFullstack ? fullstackSections : isAiMl ? aiMlSections : isGitLinux ? gitLinuxSections : isCloudDevops ? cloudDevopsSections : isMath ? mathSections : isDataScience ? dataScienceSections : [];
  const sectionTitle = isDsa ? "DSA Learning Paths" : isSystemDesign ? "System Design Learning Paths" : isAptitude ? "Aptitude Learning Paths" : isCoreCs ? "Core CS Learning Paths" : isFullstack ? "Full Stack Learning Paths" : isAiMl ? "AI & ML Learning Paths" : isGitLinux ? "Git, GitHub & Linux Learning Paths" : isCloudDevops ? "Cloud & DevOps Learning Paths" : isMath ? "Maths for Engineering Learning Paths" : isDataScience ? "Data Science & Analytics Learning Paths" : "";
  const sectionSubtitle = isDsa
    ? "Choose your learning style — watch video courses, read structured notes, or dive into coding practice."
    : isSystemDesign
      ? "Choose your learning style — watch video courses, read structured notes, or practice interview questions."
      : isAptitude
        ? "Choose your learning style — watch video courses, read structured notes, or practice mock tests."
        : isCoreCs
          ? "Choose your learning style — watch video courses, read structured notes, or practice interview questions."
          : isFullstack
            ? "Choose your learning style — watch video courses, read structured notes, or build projects."
            : isAiMl
              ? "Choose your learning style — watch video courses, read structured notes, or practice with projects."
              : isGitLinux
                ? "Choose your learning style — watch video courses, read structured notes, or practice interview questions."
                : isCloudDevops
                  ? "Choose your learning style — watch video courses, read structured notes, or practice with hands-on labs."
                  : isMath
                    ? "Choose your learning style — watch video courses, read structured notes, or practice with problem sets."
                    : isDataScience
                      ? "Choose your learning style — watch video courses, read structured notes, or practice with real datasets."
                      : "";

  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 max-w-7xl mx-auto">
      <Button asChild variant="ghost" size="sm" className="mb-6">
        <Link to="/"><ArrowLeftIcon className="h-4 w-4 mr-1" /> All tracks</Link>
      </Button>

      {/* Track Header */}
      <div className="flex items-start gap-5 mb-8">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl md:text-4xl font-bold">{data.title}</h1>
          <p className="text-muted-foreground mt-1">{data.tagline}</p>
          {isLoggedIn && (
            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 max-w-xs rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-primary transition-all" style={pctStyle} />
              </div>
              <span className="text-xs text-muted-foreground">{doneCount}/{totalResources} · {pct}%</span>
            </div>
          )}
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/tutor" search={{ topic: data.title }}>
            <MessageCircleIcon className="h-4 w-4 mr-1" /> Ask AI
          </Link>
        </Button>
      </div>

      {/* ─── Coding Practice Platforms (only for dsa slug) ─── */}
      {isDsa && (
        <div className="flex items-center gap-2 mb-6 -mt-2">
          <span className="text-xs text-muted-foreground mr-1">Practice on:</span>
          <a href="https://leetcode.com" target="_blank" rel="noopener noreferrer" className="group/platform inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs font-medium hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-200">
            <LeetCodeIcon className="h-4 w-4 text-[#FFA116] group-hover/platform:scale-110 transition-transform" />
            <span>LeetCode</span>
          </a>
          <a href="https://www.geeksforgeeks.org" target="_blank" rel="noopener noreferrer" className="group/platform inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs font-medium hover:border-green-500/50 hover:bg-green-500/10 transition-all duration-200">
            <GeeksForGeeksIcon className="h-4 w-4 text-[#2F8D46] group-hover/platform:scale-110 transition-transform" />
            <span>GeeksForGeeks</span>
          </a>
          <a href="https://codeforces.com" target="_blank" rel="noopener noreferrer" className="group/platform inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs font-medium hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-200">
            <CodeforcesIcon className="h-4 w-4 text-[#1F8ACB] group-hover/platform:scale-110 transition-transform" />
            <span>Codeforces</span>
          </a>
        </div>
      )}

      {!isLoggedIn && (
        <Card className="mb-6 p-4 bg-card/60 backdrop-blur border-primary/30">
          <p className="text-sm text-muted-foreground">
            <Link to="/auth" className="text-primary hover:underline font-medium">Sign in</Link> to track your progress and check off resources.
          </p>
        </Card>
      )}

      {/* ─── Section Cards (for tracks with learning paths) ─── */}
      {(isDsa || isSystemDesign || isAptitude || isCoreCs || isFullstack || isAiMl || isGitLinux || isCloudDevops || isMath || isDataScience) && (
        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{sectionTitle}</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            {sectionSubtitle}
          </p>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {activeSections.map((section) => {
              const SectionIcon = section.icon;
              return (
                <Card
                  key={section.id}
                  className={`group relative overflow-hidden bg-card/60 backdrop-blur border-border ${section.borderHover} transition-all duration-300 hover:${section.glowColor}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0`} />

                  <div className="relative z-10">
                    {/* Image */}
                    <div className="relative overflow-hidden rounded-t-xl">
                    <OptimizedImage
                      src={section.image}
                      alt={section.title}
                      width={125}
                      height={100}
                      className="w-full h-44 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-background/80 backdrop-blur-sm text-foreground border-border/50 text-[10px] font-semibold tracking-wider">
                          {section.badge}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${section.iconBg} shadow-lg`}>
                          <SectionIcon className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5">
                      <h3 className="font-bold text-base sm:text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                        {section.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                        {section.description}
                      </p>

                      <div className="border-t border-border/40 pt-4">
                        <Link to={section.link}>
                          <Button
                            size="sm"
                            className="w-full bg-gradient-primary shadow-glow border-0 text-xs sm:text-sm font-semibold px-4 h-9"
                          >
                            Explore Now <ArrowRightIcon className="ml-2 h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {isAiMl && <AiMlRoadmap />}
      {isFullstack && <FullstackRoadmap />}

      {/* ─── Existing Topic Resources (preserved) ─── */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Topic-wise Resources</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl">
          {isSystemDesign
            ? "Detailed resources organized by system design topic — fundamentals, scaling, case studies and LLD."
            : isAptitude
              ? "Detailed resources organized by aptitude topic — quantitative, logical reasoning and verbal ability."
              : isCoreCs
                ? "Detailed resources organized by Core CS topic — Operating Systems, DBMS, Computer Networks and OOPs."
                : isFullstack
                  ? "Detailed resources organized by full stack topic — Frontend, Backend and Databases."
                  : isAiMl
                    ? "Detailed resources organized by AI & ML topic — ML Foundations, Deep Learning, NLP, LLMs, RAG and Agentic AI."
                    : isGitLinux
                      ? "Detailed resources organized by topic — Git & GitHub, Linux & Shell."
                        : isCloudDevops
                          ? "Detailed resources organized by topic — AWS Essentials, Deployment and CI/CD."
                           : isMath
                             ? "Detailed resources organized by Maths topic — Statistics, Linear Algebra, Calculus and Discrete Math."
                             : isDataScience
                               ? "Detailed resources organized by Data Science topic — EDA, Visualization, SQL and BI Tools."
                               : "Detailed resources organized by DSA topic — arrays, trees, graphs, DP and more."}
        </p>

        <Accordion type="multiple" defaultValue={[data.topics[0]?.id]} className="space-y-3">
          {data.topics.map((topic) => (
            <AccordionItem
              key={topic.id}
              value={topic.id}
              className="border border-border rounded-xl bg-card/60 backdrop-blur px-4 data-[state=open]:shadow-card"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="text-left">
                  <div className="font-semibold">{topic.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{topic.summary}</div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Resources</h4>
                  <div className="space-y-2">
                    {topic.resources.map((res) => {
                      const TypeIcon = typeIcon[res.type];
                      const done = doneIds.has(res.id);
                      const doneClass = done ? "line-through text-muted-foreground" : "";
                      return (
                        <div
                          key={res.id}
                          className="flex items-center gap-3 rounded-lg border border-border bg-background/40 px-3 py-2 hover:border-primary/40 transition-colors"
                        >
                          <Checkbox
                            checked={done}
                            onCheckedChange={() => toggle(res.id)}
                            disabled={!isLoggedIn}
                          />
                          <TypeIcon className="h-4 w-4 text-primary shrink-0" />
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={"flex-1 text-sm hover:text-primary " + doneClass}
                          >
                            {res.title}
                            {res.source && <span className="text-muted-foreground"> · {res.source}</span>}
                          </a>
                          {wishlistIds.has(res.url) ? (
                            <button
                              onClick={(e) => { e.preventDefault(); e.stopPropagation(); removeFromWishlist(res.url); }}
                              className="shrink-0 p-1 rounded-md hover:bg-amber-500/10 transition-colors"
                              title="Remove from Wishlist"
                            >
                              <BookmarkFilledIcon className="h-3.5 w-3.5 text-amber-400" />
                            </button>
                          ) : (
                            <button
                              onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToWishlist(res.url, res.title); }}
                              className="shrink-0 p-1 rounded-md hover:bg-muted/60 transition-colors"
                              title="Add to Wishlist"
                            >
                              <BookmarkPlusIcon className="h-3.5 w-3.5 text-muted-foreground hover:text-amber-400" />
                            </button>
                          )}
                          <Badge variant="secondary" className="text-[10px] uppercase">{res.type}</Badge>
                          <ExternalLinkIcon className="h-3 w-3 text-muted-foreground" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {topic.questions && topic.questions.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">
                      Important Interview Questions
                    </h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {topic.questions.map((q, i) => (
                        <a
                          key={i}
                          href={q.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          <span className="text-primary">›</span>
                          <span className="flex-1">{q.q}</span>
                          <ExternalLinkIcon className="h-3 w-3 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
