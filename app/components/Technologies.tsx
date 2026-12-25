import { technologies } from "@/app/constants";

export default function Technologies() {
  const items: readonly string[] = technologies;

  return (
    <ul
      aria-label="Technologies"
      className="mt-8 flex flex-wrap items-center justify-center gap-3"
    >
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded border border-white/15 bg-white/10 px-3 py-1 text-sm font-medium text-gray-300"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}