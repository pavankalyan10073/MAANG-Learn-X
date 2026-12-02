import { Roadmap3D } from "@/components/roadmap-3d";

type Step = { label: string; desc: string; from: string; to: string; glow: string };
type Project = { title: string; desc: string; tag: string; grad: string };

export const aiEngineerSteps: Step[] = [
  { label: "Python", desc: "Syntax, OOP, scripting & environments", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Git & GitHub", desc: "Version control, PRs & collaboration", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "SQL & Data", desc: "SQL, NumPy, Pandas & data handling", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Maths for AI", desc: "Linear algebra, calculus, probability & stats", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "Machine Learning", desc: "Supervised/unsupervised & evaluation", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "Deep Learning", desc: "Neural nets, backprop & training", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "NLP & CV", desc: "Transformers, embeddings & vision", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "APIs & FastAPI", desc: "Model serving & production APIs", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Docker & Cloud", desc: "Containers, deployment & scaling", from: "from-blue-400", to: "to-indigo-600", glow: "oklch(0.64 0.18 250 / 0.45)" },
  { label: "LLMs", desc: "Pretraining, fine-tuning & prompting", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
  { label: "Prompt Engineering", desc: "Few-shot, tools & structured outputs", from: "from-amber-500", to: "to-yellow-500", glow: "oklch(0.8 0.17 85 / 0.45)" },
  { label: "Vector DBs & RAG", desc: "Embeddings, retrieval & grounding", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "LangChain", desc: "Chains, tools, memory & retrievers", from: "from-emerald-500", to: "to-green-600", glow: "oklch(0.7 0.18 150 / 0.45)" },
  { label: "LangGraph & Agents", desc: "Agent graphs & multi-agent workflows", from: "from-violet-500", to: "to-fuchsia-600", glow: "oklch(0.63 0.24 310 / 0.45)" },
  { label: "Evals & Production", desc: "Observability, guardrails & GenAI systems", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const sdeSteps: Step[] = [
  { label: "Programming", desc: "Python/Java/C++ fundamentals & OOP", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Git & GitHub", desc: "Version control & collaboration", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "DSA Basics", desc: "Arrays, strings, hashing & recursion", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "DSA Advanced", desc: "Trees, graphs, DP & patterns", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "SQL & Databases", desc: "SQL, schema design & indexing", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Core CS", desc: "OS, DBMS, CN & OOP principles", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "Frontend", desc: "HTML, CSS, JS & React", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
  { label: "Backend & APIs", desc: "Node/Express, REST & auth", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Full Stack", desc: "MERN, state & integrations", from: "from-emerald-500", to: "to-green-600", glow: "oklch(0.7 0.18 150 / 0.45)" },
  { label: "System Design", desc: "LLD, HLD, scaling & caching", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
  { label: "Testing & CI/CD", desc: "Tests, pipelines & quality", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "Projects & Prep", desc: "Portfolio, mocks & interviews", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const cloudDevopsSteps: Step[] = [
  { label: "Linux & CLI", desc: "Shell, permissions & scripting", from: "from-emerald-400", to: "to-teal-600", glow: "oklch(0.7 0.17 160 / 0.45)" },
  { label: "Networking", desc: "DNS, HTTP, TCP/IP, ports & SSH", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "Git & GitHub", desc: "Workflows, PRs & collaboration", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "Cloud Basics", desc: "AWS core: EC2, S3, IAM, VPC", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Docker", desc: "Containers, images & compose", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "CI/CD", desc: "GitHub Actions, pipelines & automation", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Kubernetes", desc: "Pods, deployments & services", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "IaC (Terraform)", desc: "Infrastructure as code & automation", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "Monitoring", desc: "Prometheus, Grafana & logging", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "Security & DevSecOps", desc: "IAM, secrets & secure pipelines", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "Cloud Architecture", desc: "Scaling, HA & multi-cloud basics", from: "from-blue-500", to: "to-violet-600", glow: "oklch(0.58 0.23 275 / 0.45)" },
];

export const dataScientistSteps: Step[] = [
  { label: "Python", desc: "Programming, functions & libraries", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "SQL", desc: "Queries, joins, CTEs & optimization", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Excel & BI", desc: "Dashboards, Power BI/Tableau basics", from: "from-emerald-400", to: "to-teal-600", glow: "oklch(0.7 0.17 160 / 0.45)" },
  { label: "Statistics", desc: "Probability, distributions & testing", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "Data Analysis", desc: "NumPy, Pandas, EDA & cleaning", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Visualization", desc: "Matplotlib, Seaborn & storytelling", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
  { label: "Machine Learning", desc: "Regression, classification & clustering", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "Feature Engineering", desc: "Features, pipelines & experiments", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "Advanced ML", desc: "XGBoost, time series & NLP basics", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
  { label: "Deployment", desc: "Streamlit/Flask apps & dashboards", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "Portfolio & Career", desc: "Projects, storytelling & interviews", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const fullstackSteps: Step[] = [
  { label: "HTML & CSS", desc: "Layouts, responsive design & UI basics", from: "from-orange-400", to: "to-red-500", glow: "oklch(0.7 0.2 40 / 0.45)" },
  { label: "JavaScript", desc: "ES6+, DOM, async & APIs", from: "from-amber-400", to: "to-yellow-500", glow: "oklch(0.8 0.17 85 / 0.45)" },
  { label: "Git & GitHub", desc: "Version control & workflows", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "React", desc: "Components, hooks, routing & state", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "UI & Styling", desc: "Tailwind, design systems & UX", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
  { label: "Node & Express", desc: "Backend, middleware & REST APIs", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Databases", desc: "MongoDB/SQL, schema & queries", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Auth & Security", desc: "JWT, sessions & secure APIs", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "Deployment", desc: "Vercel/Render, CI/CD & hosting", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "System Design", desc: "Scaling, caching & architecture", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
  { label: "Projects & Portfolio", desc: "Production apps & career prep", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const cyberSecuritySteps: Step[] = [
  { label: "Networking", desc: "TCP/IP, DNS, HTTP/S & protocols", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "Linux", desc: "Commands, permissions & hardening", from: "from-emerald-400", to: "to-teal-600", glow: "oklch(0.7 0.17 160 / 0.45)" },
  { label: "Security Basics", desc: "CIA triad, crypto & threat models", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Web Security", desc: "OWASP Top 10, XSS, SQLi & CSRF", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "Ethical Hacking", desc: "Recon, scanning & exploitation labs", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "Security Tools", desc: "Nmap, Burp, Wireshark & Metasploit", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "SOC & SIEM", desc: "Logs, detection & incident response", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Cloud Security", desc: "IAM, cloud configs & DevSecOps", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Python for Security", desc: "Automation & scripting", from: "from-amber-500", to: "to-yellow-500", glow: "oklch(0.8 0.17 85 / 0.45)" },
  { label: "Pentesting & Certs", desc: "Reports, bug bounty & certifications", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const mlEngineerSteps: Step[] = [
  { label: "Python", desc: "Programming, OOP & libraries", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Math & Stats", desc: "Linear algebra, calculus & probability", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "SQL & Data", desc: "Data handling, EDA & pipelines", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "Machine Learning", desc: "Algorithms, features & evaluation", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "Deep Learning", desc: "Neural nets, CNNs, RNNs & training", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "NLP & Vision", desc: "Transformers, embeddings & CV tasks", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "Frameworks", desc: "PyTorch/TensorFlow & experimentation", from: "from-pink-400", to: "to-rose-600", glow: "oklch(0.68 0.22 350 / 0.45)" },
  { label: "APIs & FastAPI", desc: "Model serving & inference APIs", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Docker & MLOps", desc: "Containers, tracking & CI/CD for ML", from: "from-emerald-500", to: "to-green-600", glow: "oklch(0.7 0.18 150 / 0.45)" },
  { label: "Cloud & Deployment", desc: "AWS/GCP, scaling & monitoring", from: "from-blue-500", to: "to-violet-600", glow: "oklch(0.58 0.23 275 / 0.45)" },
  { label: "Production ML", desc: "Pipelines, reliability & systems", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const systemDesignSteps: Step[] = [
  { label: "Programming", desc: "Backend language & clean code", from: "from-amber-400", to: "to-orange-500", glow: "oklch(0.75 0.18 70 / 0.45)" },
  { label: "Git & Linux", desc: "Tooling, environments & workflows", from: "from-slate-500", to: "to-zinc-700", glow: "oklch(0.55 0.03 260 / 0.45)" },
  { label: "Databases", desc: "SQL/NoSQL, indexing & modeling", from: "from-cyan-400", to: "to-sky-600", glow: "oklch(0.72 0.14 210 / 0.45)" },
  { label: "APIs & Backend", desc: "REST, auth, middleware & services", from: "from-lime-400", to: "to-green-600", glow: "oklch(0.74 0.18 130 / 0.45)" },
  { label: "Caching", desc: "Redis, CDNs & performance", from: "from-emerald-400", to: "to-teal-600", glow: "oklch(0.7 0.17 160 / 0.45)" },
  { label: "Messaging", desc: "Queues, streams & async processing", from: "from-sky-400", to: "to-blue-600", glow: "oklch(0.68 0.17 240 / 0.45)" },
  { label: "System Design", desc: "HLD/LLD, trade-offs & patterns", from: "from-indigo-400", to: "to-blue-700", glow: "oklch(0.58 0.22 265 / 0.45)" },
  { label: "Distributed Systems", desc: "Consistency, sharding & replication", from: "from-violet-400", to: "to-indigo-600", glow: "oklch(0.62 0.22 285 / 0.45)" },
  { label: "Microservices", desc: "Service boundaries & communication", from: "from-fuchsia-400", to: "to-purple-600", glow: "oklch(0.65 0.25 320 / 0.45)" },
  { label: "Docker & Cloud", desc: "Containers, deployment & scaling", from: "from-teal-400", to: "to-cyan-600", glow: "oklch(0.7 0.15 185 / 0.45)" },
  { label: "Observability", desc: "Monitoring, logging & reliability", from: "from-rose-400", to: "to-red-500", glow: "oklch(0.66 0.22 20 / 0.45)" },
  { label: "Case Studies", desc: "Design Twitter, Uber, Netflix & more", from: "from-purple-400", to: "to-violet-700", glow: "oklch(0.6 0.24 300 / 0.45)" },
];

export const roleRoadmap3D = {
  "ai-engineer": { title: "AI/GenAI Engineer Roadmap", subtitle: "From Python & ML foundations to LLMs, RAG, LangChain, LangGraph and production Agentic AI.", steps: aiEngineerSteps },
  sde: { title: "SDE Roadmap", subtitle: "End-to-end path from programming and DSA to full stack, system design and interview readiness.", steps: sdeSteps },
  "cloud-devops-engineer": { title: "Cloud & DevOps Roadmap", subtitle: "Linux, networking, cloud, containers, CI/CD, Kubernetes and production infrastructure.", steps: cloudDevopsSteps },
  "data-scientist": { title: "Data Scientist/Analyst Roadmap", subtitle: "Python, SQL, statistics, analytics, visualization and machine learning for data roles.", steps: dataScientistSteps },
  "fullstack-developer": { title: "Full Stack Developer Roadmap", subtitle: "Frontend to backend, databases, auth, deployment and scalable product development.", steps: fullstackSteps },
  "cyber-security-engineer": { title: "Cyber Security Roadmap", subtitle: "Networking, Linux, web security, ethical hacking, SOC and cloud security engineering.", steps: cyberSecuritySteps },
  "ml-engineer": { title: "ML Engineer Roadmap", subtitle: "ML/DL foundations to MLOps, deployment and production-grade machine learning systems.", steps: mlEngineerSteps },
  "system-design-engineer": { title: "Backend/System Design Roadmap", subtitle: "APIs, databases, distributed systems, scalability and architecture for backend roles.", steps: systemDesignSteps },
} as const;

export function RoleRoadmap3D({ slug, compact = false }: { slug: keyof typeof roleRoadmap3D; compact?: boolean }) {
  const data = roleRoadmap3D[slug];
  return <Roadmap3D title={compact ? undefined : data.title} subtitle={compact ? undefined : data.subtitle} steps={data.steps} compact={compact} />;
}
