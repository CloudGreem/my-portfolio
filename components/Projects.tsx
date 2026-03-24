import { FolderGit2 } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Projects() {
  return (
    <FadeInSection
      className="rounded-2xl border border-zinc-800 bg-surface p-6 md:p-10"
      delay={0.2}
    >
      <div className="flex items-center gap-2 text-accent">
        <FolderGit2 size={18} />
        <h2 id="projects" className="text-xl font-semibold">
          Projects
        </h2>
      </div>

      <div className="mt-6 grid gap-4">
        {portfolioData.projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-textMuted">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={`${project.title}-${item}`}
                  className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </FadeInSection>
  );
}
