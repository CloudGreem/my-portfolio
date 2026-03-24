import { Github, Mail, Rss } from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInSection from "@/components/FadeInSection";

export default function Footer() {
  return (
    <FadeInSection
      className="rounded-2xl border border-zinc-800 bg-surface p-6 md:p-10"
      delay={0.3}
    >
      <h2 className="text-xl font-semibold">Contact</h2>
      <div className="mt-5 grid gap-3 text-sm text-zinc-200">
        <a
          href={`mailto:${portfolioData.contacts.email}`}
          className="inline-flex items-center gap-2 hover:text-accent"
        >
          <Mail size={16} />
          {portfolioData.contacts.email}
        </a>
        <a
          href={portfolioData.contacts.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 hover:text-accent"
        >
          <Github size={16} />
          GitHub
        </a>
        <a
          href={portfolioData.contacts.blogOrLinkedIn}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 hover:text-accent"
        >
          <Rss size={16} />
          Blog / LinkedIn
        </a>
      </div>
      <p className="mt-8 text-xs text-zinc-500">
        © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
      </p>
    </FadeInSection>
  );
}
