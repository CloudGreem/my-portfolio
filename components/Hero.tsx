import { ArrowDownRight } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Hero() {
  return (
    <FadeInSection className="rounded-2xl border border-zinc-800 bg-surface p-6 shadow-lg shadow-black/20 md:p-10">
      <p className="text-sm font-medium text-accent">Portfolio</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">
        {portfolioData.headline}
      </h1>
      <p className="mt-4 max-w-2xl text-base text-textMuted md:text-lg">
        {portfolioData.role}
      </p>
      <a
        href="#projects"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent"
      >
        프로젝트 보기 <ArrowDownRight size={16} />
      </a>
    </FadeInSection>
  );
}
