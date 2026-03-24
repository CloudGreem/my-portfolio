import { Code2 } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function About() {
  return (
    <FadeInSection
      className="rounded-2xl border border-zinc-800 bg-surface p-6 md:p-10"
      delay={0.1}
    >
      <div className="flex items-center gap-2 text-accent">
        <Code2 size={18} />
        <h2 className="text-xl font-semibold">About Me</h2>
      </div>
      <p className="mt-4 text-textMuted">{portfolioData.name}</p>
      <p className="mt-2 text-textMuted">
        사용자 중심 인터페이스와 안정적인 프론트엔드 아키텍처를 고민하며 개발합니다.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {portfolioData.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-zinc-700 px-3 py-1 text-sm text-zinc-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </FadeInSection>
  );
}
