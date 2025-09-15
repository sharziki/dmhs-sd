import type { ReactNode } from "react"

export type Lesson = {
  id: string
  slug: string
  title: string
  summary: string
  content: ReactNode
}

export const lessons: Lesson[] = [
  {
    id: "01",
    slug: "pf-format-and-speech-order",
    title: "PF Format & Speech Order",
    summary: "Team roles, speaking times, crossfires, and judge expectations.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Round structure (with roles)</h3>
        <p className="text-neutral-200 leading-relaxed">Public Forum is a partnered debate on current events. Teams alternate speeches with shared responsibilities: case building, evidence control, and weighing. The judge pool varies widely, so clarity and organization are paramount.</p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr className="text-left text-white/80"><th className="px-3 py-2 rounded-l-md bg-white/5">Speech</th><th className="px-3 py-2 bg-white/5">Time</th><th className="px-3 py-2 rounded-r-md bg-white/5">Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Constructives (Team A/B)</td><td className="px-3 py-2 bg-white/[0.03]">4 + 4</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Read cases; set weighing</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Crossfire 1</td><td className="px-3 py-2 bg-white/[0.03]">3</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Clarify, trap, set extensions</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Rebuttals</td><td className="px-3 py-2 bg-white/[0.03]">4 + 4</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Frontline, collapse options</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Crossfire 2</td><td className="px-3 py-2 bg-white/[0.03]">3</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Set up summary weighing</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Summaries</td><td className="px-3 py-2 bg-white/[0.03]">3 + 3</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Collapse to 2–3 voters</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Grand Crossfire</td><td className="px-3 py-2 bg-white/[0.03]">3</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Resolve the key clash</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Final Focus</td><td className="px-3 py-2 bg-white/[0.03]">2 + 2</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Last word; clear ballot story</td></tr>
            </tbody>
          </table>
        </div>
        <h4 className="mt-4 font-semibold">Judge-friendly weighing</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Make weighing criteria explicit (magnitude, probability, timeframe, reversibility).</li>
          <li>Frontline in rebuttal; extend exactly once with warrants and impacts.</li>
          <li>Use crossfire to set up your summary/final focus voters, not to win instantly.</li>
        </ul>
      </>
    ),
  },
  {
    id: "02",
    slug: "writing-a-pf-case",
    title: "Writing a PF Case",
    summary: "Evidence selection, contention design, internal links, and read-aloud flow with your partner.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Build a persuasive case</h3>
        <p className="text-neutral-200 leading-relaxed">Aim for 2–3 contentions with tight internal links: uniqueness → link → impact. Each contention should contain a warranted card and a short analytic explanation that a lay judge can follow.</p>
        <h4 className="mt-4 font-semibold">Case outline</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Intro/Weighing: Define the decision metric for the round.
Contention 1: [Tag] — Card (author, year) + warrant → impact.
Contention 2: [Tag] — Card (author, year) + warrant → impact.
Turn/Preempt: Address the most likely refutation in one line.
Summary hook: Re-state the weighing and the clean path to the ballot.`}</pre>
        <h4 className="mt-4 font-semibold">Partner delivery</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Assign roles: one cards and tracks ink; the other focuses on weighing and narrative.</li>
          <li>Practice read-aloud pacing so both partners sound consistent to the judge.</li>
          <li>In crossfires, decide who leads before the round and alternate leadership by segment.</li>
        </ul>
      </>
    ),
  },
  {
    id: "03",
    slug: "crossfire-and-rebuttal",
    title: "Crossfire & Rebuttal (In-Depth)",
    summary: "Targeted question funnels, frontline templates, and collapsing to voters.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Crossfire funnels</h3>
        <p className="text-neutral-200">Write 3-question funnels that force a single concession (mechanism, timeframe, or probability). Keep questions short; save speeches for weighing.</p>
        <h4 className="mt-3 font-semibold">Rebuttal frontlines</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`1) No link: Their evidence doesn't prove X causes Y.
2) Weighing: Even if link, our impact is larger/faster/irreversible.
3) Turn: Their mechanism increases the risk of Z (with card).`}</pre>
        <h4 className="mt-3 font-semibold">Collapsing to voters</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Pick 2 voters max in summary; make final focus identical, only shorter.</li>
          <li>Each voter must contain terminal defense on their offense and a clean warrant extension.</li>
        </ul>
      </>
    ),
  },
]

