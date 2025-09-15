import Link from "next/link";
import type { ReactNode } from "react";

type CardItem = {
  title: string;
  content?: ReactNode;
  desc?: string;
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 right-1/4 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Resources Hub</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Curated tools, guides, and links to elevate your research, cases, and performance.</p>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {([
          {
            title: "Research Tools",
            content: (
              <ul className="list-disc list-inside text-neutral-300">
                <li><Link href="https://scholar.google.com/" className="text-white/90 underline-offset-4 hover:text-white hover:underline">Google Scholar</Link></li>
                <li><Link href="https://www.jstor.org/" className="text-white/90 underline-offset-4 hover:text-white hover:underline">JSTOR</Link></li>
                <li><Link href="https://library.louisville.edu/" className="text-white/90 underline-offset-4 hover:text-white hover:underline">UofL Libraries</Link></li>
              </ul>
            ),
          },
          { title: "Argumentation Theory", desc: "Fundamentals of logic, clash, and persuasion." },
          { title: "Formatting & Style", desc: "Templates and style guides for polished work." },
          { title: "Google Drive", desc: "Shared team drive access (members only)." },
          { title: "Vocabulary & Philosophy", desc: "Key debate terms and philosophical concepts." },
          { title: "Tournament Tools", desc: "Tabroom, ballots, and tournament logistics." },
        ] as CardItem[]).map((card) => (
          <div key={card.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">{card.title}</h2>
            {card.content ?? (
              <p className="mt-2 text-neutral-300">{card.desc}</p>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
