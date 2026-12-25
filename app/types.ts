import { LucideIcon } from "lucide-react";

export interface ScrambleTextProps {
  text: string;
  delay?: number;
}

export interface Project {
  name: string;
  description: string;
  category: string;
  icon: LucideIcon;
  colors: {
    background: string;
    border: string;
    shadow: string;
    icon: string;
    category: string;
    arrow: string;
  };
  href: string;
  technologies: string[];
  url: string;
}

export interface ProjectCardProps {
  project: Project;
  index: number;
}

export type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};
