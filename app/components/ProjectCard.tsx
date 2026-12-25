import { ExternalLink, Merge } from "lucide-react";
import { ProjectCardProps } from "@/app/types";

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = project.icon;

  return (
    <div
      className={`group relative flex min-h-65 flex-col overflow-hidden rounded-2xl border border-white/15 bg-linear-to-br ${project.colors.background} ${project.colors.border} bg-black/45 px-6 pt-4 pb-2 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-black/65 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-sky-300 ${project.colors.shadow}`}
    >
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 text-sm font-medium text-white/20"
      >
        0{index + 1}
      </span>

      <div
        aria-hidden="true"
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-110 ${project.colors.icon}`}
      >
        <Icon size={23} strokeWidth={1.6} />
      </div>

      <div className="space-y-3">
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${project.colors.category}`}
        >
          {project.category}
        </span>

        <h3 className="text-2xl font-semibold tracking-tight">
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div aria-hidden="true" className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-gray-400 transition-colors">
              Explore project
            </span>

            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name}: ${project.description}. Opens in a new tab.`}
              className={`ml-auto relative flex cursor-pointer flex-col overflow-hidden ${project.colors.border}  transition-all duration-500 `}
            >
              <Merge
                size={18}
                className={`text-gray-400 transition-all duration-300 ${project.colors.arrow}`}
              />
            </a>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name}: ${project.description}. Opens in a new tab.`}
              className={`relative flex cursor-pointer flex-col overflow-hidden ${project.colors.border}  transition-all duration-500 `}
            >
              <ExternalLink size={18}
                className={`text-gray-400 transition-all duration-300 ${project.colors.arrow}`} />
            </a>

          </div>
          <div className="flex flex-wrap gap-2 pt-4 ">
            {project.technologies.map((tech) => (
              <span key={tech} className="text-xs text-gray-500">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
