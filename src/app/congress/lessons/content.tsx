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
    slug: "foundations-and-format",
    title: "Foundations: What Is Congress + Format",
    summary: "Session flow, speech order and timings, precedence/recency, and what judges look for.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">What happens in a Congress session</h3>
        <p className="text-neutral-200 leading-relaxed">Congress simulates a legislature. Students (delegates) propose legislation, deliver speeches, ask questions, and vote. A Presiding Officer (PO) manages procedure and keeps time. Judges evaluate speaking quality, clash, and leadership.</p>

        <h4 className="mt-4 font-semibold">Speech order & timing</h4>
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr className="text-left text-white/80">
                <th className="px-3 py-2 rounded-l-md bg-white/5">Type</th>
                <th className="px-3 py-2 bg-white/5">Time</th>
                <th className="px-3 py-2 rounded-r-md bg-white/5">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Authorship / First Pro</td>
                <td className="px-3 py-2 bg-white/[0.03]">3:00 + 2:00 questioning</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Given by the sponsor or first supporter; lays the groundwork</td>
              </tr>
              <tr>
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">First Con</td>
                <td className="px-3 py-2 bg-white/[0.03]">3:00 + 1:00 questioning</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Direct rebuttal to authorship; introduces clash</td>
              </tr>
              <tr>
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Subsequent Pro/Con</td>
                <td className="px-3 py-2 bg-white/[0.03]">3:00 + 1:00 questioning</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">New analysis plus line-by-line refutation</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="mt-4 font-semibold">Precedence & recency (who speaks next)</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong className="text-white">Precedence:</strong> Priority to delegates with the fewest speeches.</li>
          <li><strong className="text-white">Recency:</strong> Tiebreak goes to the delegate who has spoken least recently.</li>
          <li>The PO should alternate pro/con whenever possible to maintain fairness.</li>
        </ul>

        <h4 className="mt-4 font-semibold">What judges reward</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Clear organization: intro roadmap, signposting, and a weighted conclusion.</li>
          <li>Evidence quality: current, credible citations tied to impacts.</li>
          <li>Clash: precise answers to prior arguments; extend and weigh.</li>
          <li>Leadership: respectful questioning, helpful motions, POing effectively.</li>
        </ul>

        <h4 className="mt-4 font-semibold">Authorship template (readable outline)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Hook (why this matters today)
Thesis: This bill should pass because [Mechanism] solves [Problem].
Roadmap: Background → Advantages → Answers to likely Cons → Voting issues.

Background: 1–2 facts to set context; define key terms.
Advantage 1: [Tagline]. Evidence + warrant → impact.
Advantage 2: [Tagline]. Evidence + warrant → impact.
Preempt: Address the most likely criticism (costs, federalism, feasibility).
Weigh: Why these impacts outweigh and are more probable.
Ballot ask: “For these reasons, I urge an affirmative vote.”`}</pre>

        <h4 className="mt-4 font-semibold">Questioning (how to win the cross)</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Ask short, leading questions that force a yes/no or a tight explanation.</li>
          <li>Set up your next speech: expose missing mechanism, cost, or jurisdiction.</li>
          <li>When answering, concede the obvious and defend the decisive.</li>
        </ul>

        <h4 className="mt-4 font-semibold">Practice plan (30–40 minutes)</h4>
        <ol className="list-decimal list-inside text-neutral-300">
          <li>Read a sample bill for 5 minutes. Outline an authorship in 8 minutes.</li>
          <li>Deliver a 3-minute speech; partner asks 2 minutes of questions.</li>
          <li>Swap and repeat with a con speech; end with 5 minutes of weighing drills.</li>
        </ol>
      </>
    ),
  },
  {
    id: "02",
    slug: "procedure-basics",
    title: "Procedure & Chamber Flow (In-Depth)",
    summary: "Motions cheat sheet, PO script, docketing strategy, and common pitfalls.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Core motions you will actually use</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr className="text-left text-white/80"><th className="px-3 py-2 rounded-l-md bg-white/5">Motion</th><th className="px-3 py-2 bg-white/5">When to use</th><th className="px-3 py-2 rounded-r-md bg-white/5">Vote</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Previous Question</td><td className="px-3 py-2 bg-white/[0.03]">End debate and vote</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">2/3</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Extend Questioning</td><td className="px-3 py-2 bg-white/[0.03]">If clash is high and the chamber wants more CX</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Simple majority</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Recess</td><td className="px-3 py-2 bg-white/[0.03]">Short break</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Simple majority</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Suspend the Rules</td><td className="px-3 py-2 bg-white/[0.03]">For special circumstances (e.g., reorder docket)</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">2/3</td></tr>
              <tr><td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Point of Order</td><td className="px-3 py-2 bg-white/[0.03]">Call out a procedure error</td><td className="px-3 py-2 rounded-r-md bg-white/[0.03]">PO decides</td></tr>
            </tbody>
          </table>
        </div>

        <h4 className="mt-4 font-semibold">PO opening script (quick template)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`“The chamber will come to order. We will follow precedence/recency and alternate pro and con.
Time for authorship is three minutes with two minutes of questioning; all subsequent speeches are three minutes with one minute of questioning. Are there any questions?”`}</pre>

        <h4 className="mt-4 font-semibold">Docket strategy</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Open with a high-clash, widely understood bill to help everyone warm up.</li>
          <li>Alternate difficulty and topic area to keep judges engaged.</li>
          <li>Place your strongest bill early if you need speaker precedence.</li>
        </ul>

        <h4 className="mt-4 font-semibold">Common pitfalls (and fixes)</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Reading cards without analysis → <span className="text-white">Translate</span> evidence into mechanisms and quantified impacts.</li>
          <li>No line-by-line → <span className="text-white">Signpost</span> and answer the last two speakers directly.</li>
          <li>Weak weighing → Use magnitude, probability, timeframe, and reversibility.</li>
        </ul>

        <h4 className="mt-4 font-semibold">Five quick drills</h4>
        <ol className="list-decimal list-inside text-neutral-300">
          <li>One-minute taglines: write 5 unique advantage tags for a bill.</li>
          <li>Cross-ex funnels: 5 short questions that corner a single contradiction.</li>
          <li>PO lightning: run timing and recognition for 6 minutes without error.</li>
          <li>Weighing sprints: 30 seconds to weigh your best argument vs. theirs.</li>
          <li>Recency math: simulate recognition with random speaker lists.</li>
        </ol>
      </>
    ),
  },
]

