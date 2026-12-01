export interface TechItem {
  name: string;
  category: string;
  badge: string;
  color: string;
}

export const TECH_STACK: TechItem[] = [
  { name: 'Next.js 14+', category: 'Fullstack Framework', badge: 'App Router / SSR', color: 'from-slate-200 to-slate-400' },
  { name: 'TypeScript', category: 'Type Safety', badge: 'Strict Enterprise', color: 'from-blue-400 to-cyan-400' },
  { name: 'Python', category: 'AI & Data Engineering', badge: 'FastAPI / LangChain', color: 'from-yellow-400 to-emerald-400' },
  { name: 'n8n', category: 'Workflow Automation', badge: 'Self-Hosted Sovereign', color: 'from-orange-400 to-red-400' },
  { name: 'OpenAI & Claude', category: 'LLMs & Intelligence', badge: 'Enterprise RAG', color: 'from-emerald-300 to-teal-400' },
  { name: 'Supabase', category: 'Database & Auth', badge: 'PostgreSQL Realtime', color: 'from-emerald-400 to-teal-500' },
  { name: 'PostgreSQL', category: 'Relational Database', badge: 'pgvector / ACID', color: 'from-cyan-400 to-blue-500' },
  { name: 'Tailwind CSS', category: 'Design System', badge: 'Modern Glassmorphism', color: 'from-teal-300 to-cyan-400' },
  { name: 'Docker', category: 'Containerization', badge: 'Zero Drift Deploy', color: 'from-blue-400 to-indigo-500' },
  { name: 'Redis', category: 'In-Memory Cache', badge: 'Sub-millisecond latency', color: 'from-red-400 to-orange-400' },
  { name: 'Vercel & AWS', category: 'Cloud Infrastructure', badge: 'Global Edge Network', color: 'from-purple-400 to-pink-400' },
  { name: 'Node.js', category: 'Backend Runtime', badge: 'High Concurrency', color: 'from-green-400 to-emerald-500' },
];
