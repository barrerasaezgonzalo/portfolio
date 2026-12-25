import type { Project } from "@/app/types";
import { TrendingUp, BrainCircuit, Sparkles, ShieldCheck } from "lucide-react";

export const projects: Project[] = [
  {
    name: "Rise",
    description:
      "A personal wellness application that turns how you feel into small, concrete, and realistic actions.",
    category: "AI-personal Wellness ",
    icon: TrendingUp,
    url: "https://rise-inky-rho.vercel.app/login",
    colors: {
      background: "from-orange-500/25 to-amber-500/5",
      border: "hover:border-orange-500/70",
      shadow: "hover:shadow-orange-500/15",
      icon: "text-orange-400 border-orange-500/30 bg-orange-500/10 group-hover:bg-orange-500/20 group-hover:border-orange-400/60",
      category: "text-orange-400/90",
      arrow: "group-hover:text-orange-400",
    },
    href: "https://github.com/barrerasaezgonzalo/rise",
    technologies: ["Artificial Intelligence", "TypeScript", "Lucide", "React"],
  },
  {
    name: "Talo",
    description:
      "Transforms any learning goal into a structured, personalized course using artificial intelligence.",
    category: "AI-powered learning platform.",
    icon: BrainCircuit,
    url: "https://talo-plum.vercel.app/login",
    colors: {
      background: "from-emerald-500/20 to-lime-500/5",
      border: "hover:border-emerald-400/60",
      shadow: "hover:shadow-emerald-500/10",
      icon: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/50",
      category: "text-emerald-300/80",
      arrow: "group-hover:text-emerald-300",
    },
    href: "https://github.com/barrerasaezgonzalo/talo",
    technologies: ["Next", "REST APIs", "Vercel", "Tailwind CSS"],
  },
  {
    name: "Refine",
    description:
      "Refinement tool designed to help users transform incomplete ideas into clear and actionable prompts.",
    category: "Turn rough ideas into better prompts",
    icon: Sparkles,
    url: "https://refine-steel.vercel.app/",
    colors: {
      background: "from-indigo-500/20 to-purple-500/5",
      border: "hover:border-indigo-400/60",
      shadow: "hover:shadow-indigo-500/10",
      icon: "text-indigo-300 border-indigo-400/30 bg-indigo-500/10 group-hover:bg-indigo-500/20 group-hover:border-indigo-400/50",
      category: "text-indigo-300/80",
      arrow: "group-hover:text-indigo-300",
    },
    href: "https://github.com/barrerasaezgonzalo/refine",
    technologies: ["Local Storage", "Optimistic UI", "React Context API"],
  },
  {
    name: "Password Security API",
    description:
      "A REST API that generates cryptographically secure passwords and evaluates password strength.",
    category: "Backend & Security",
    icon: ShieldCheck,
    url: "https://password-security-api-r0y8.onrender.com/",
    colors: {
      background: "from-blue-500/25 to-cyan-500/5",
      border: "hover:border-blue-500/70",
      shadow: "hover:shadow-blue-500/15",
      icon: "text-blue-400 border-blue-500/30 bg-blue-500/10 group-hover:bg-blue-500/20 group-hover:border-blue-400/60",
      category: "text-blue-400/90",
      arrow: "group-hover:text-blue-400",
    },
    href: "https://github.com/barrerasaezgonzalo/password-security-api",
    technologies: ["Python", "FastAPI", "Pydantic", "uvicorn"],
  },
];

export const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Lucide",
  "Supabase",
  "Vercel",
  "GitHub",
  "REST APIs",
  "Artificial Intelligence",
  "Local Storage",
  "Optimistic UI",
  "React Context API",
  "Python",
  "FastAPI",
  "Pydantic",
  "Uvicorn",
];
