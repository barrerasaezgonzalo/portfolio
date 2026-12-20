import { technologies } from "@/app/constants";

export default function Technologies() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="rounded border border-white/15 bg-white/10 px-5 py-2 text-sm font-medium text-gray-300 backdrop-blur-md"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
