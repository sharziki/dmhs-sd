import type { ReactNode } from "react"
import AffExample from "./examples/AffExample"
import NegExample from "./examples/NegExample"
import Weighing from "../components/WeighingVisualizer"
import Weighing3D from "../components/Weighing3D"
import FlowTimeline3D from "../components/FlowTimeline3D"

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
    slug: "foundations-and-speech-order",
    title: "Foundations: What LD Is + Speech Order",
    summary: "LD in plain terms and exactly what each speech does, with a simple round map.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">What is LD?</h3>
        <p className="text-neutral-200 leading-relaxed">Lincoln–Douglas is a 1-on-1 debate focused on ethics and philosophy. The Affirmative argues the resolution is morally justified/obligatory; the Negative argues it is not or is impermissible. Most cases use a value + criterion (how to weigh) followed by contentions (reasons to affirm/negate).</p>

        <h3 className="mt-6 font-semibold tracking-tight">Speech Order & Timings</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr className="text-left text-white/80">
                <th className="px-3 py-2 rounded-l-md bg-white/5">Speech</th>
                <th className="px-3 py-2 bg-white/5">Who</th>
                <th className="px-3 py-2 bg-white/5">Time</th>
                <th className="px-3 py-2 rounded-r-md bg-white/5">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Affirmative Constructive (1AC)</td>
                <td className="px-3 py-2 bg-white/[0.03]">Aff</td>
                <td className="px-3 py-2 bg-white/[0.03]">6 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Define terms, set framework (Value + Criterion), present 2–3 contentions</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Cross-Examination</td>
                <td className="px-3 py-2 bg-white/[0.03]">Neg → Aff</td>
                <td className="px-3 py-2 bg-white/[0.03]">3 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Clarify and set traps for later speeches</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Negative Constructive (1NC)</td>
                <td className="px-3 py-2 bg-white/[0.03]">Neg</td>
                <td className="px-3 py-2 bg-white/[0.03]">7 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Present Neg case, answer 1AC; may include off-case (Ks/CPs/DAs)</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Cross-Examination</td>
                <td className="px-3 py-2 bg-white/[0.03]">Aff → Neg</td>
                <td className="px-3 py-2 bg-white/[0.03]">3 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Pressure weak links and force concessions</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">First Affirmative Rebuttal (1AR)</td>
                <td className="px-3 py-2 bg-white/[0.03]">Aff</td>
                <td className="px-3 py-2 bg-white/[0.03]">4 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Rebuild Aff, answer Neg’s offense, extend clear voters</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Second Negative Rebuttal (2NR)</td>
                <td className="px-3 py-2 bg-white/[0.03]">Neg</td>
                <td className="px-3 py-2 bg-white/[0.03]">6 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Collapse to the cleanest path to the ballot and weigh</td>
              </tr>
              <tr className="align-top">
                <td className="px-3 py-2 rounded-l-md bg-white/[0.03]">Second Affirmative Rebuttal (2AR)</td>
                <td className="px-3 py-2 bg-white/[0.03]">Aff</td>
                <td className="px-3 py-2 bg-white/[0.03]">3 min</td>
                <td className="px-3 py-2 rounded-r-md bg-white/[0.03]">Final crystallization: 2–3 decisive voting issues</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-neutral-300">Prep time: most tournaments give 3–5 minutes per debater to spend between speeches.</p>

        <h3 className="mt-8 font-semibold tracking-tight">Offtime Roadmap</h3>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-neutral-200 leading-relaxed">Start each speech with a roadmap so judges can follow your structure. Example: “Order is T, then the Kritik, then back to case.” Keep it 5–10 seconds and do not argue during the roadmap.</p>
        </div>

        <h3 className="mt-8 font-semibold tracking-tight">Beginner Tips</h3>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Keep taglines short and clean; underline your key warrants.</li>
          <li>Aim for 1–2 simple win conditions and repeat them throughout the round.</li>
          <li>Use CX to set up your next speech, not to win the round immediately.</li>
        </ul>

        <h3 className="mt-8 font-semibold tracking-tight">Watch a Demo</h3>
        <div className="relative mt-3 overflow-hidden rounded-xl border border-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute top-0 left-0 h-full w-full"
            src="https://www.youtube.com/embed/dgFWTgoT_wQ"
            title="LD Demo Debate"
            frameBorder={0}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <h4 className="mt-8 font-semibold">Example ballot story</h4>
        <p className="text-neutral-300 leading-relaxed">“Under Justice → Protect Rights, if I win that freedom of movement is a fundamental right and the Neg’s harms are speculative, you prioritize rights first—so you sign Aff.”</p>
      </>
    ),
  },
  {
    id: "20",
    slug: "disclosure-and-cx-samples",
    title: "Disclosure & CX Samples",
    summary: "How to disclose well, what to include, and CX question sets that set traps.",
    content: (
      <>
        <h4 className="font-semibold">What to disclose (circuit)</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Aff/Neg case name and brief summary (1–2 sentences each).</li>
          <li>Framework tag (V/C or ROB/ROJ) and key standards.</li>
          <li>Contention tags and author-year cites for main cards.</li>
          <li>Off-case positions you commonly read (shell names, K names, CP names).</li>
        </ul>
        <h4 className="mt-3 font-semibold">Sample disclosure doc (structure)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Aff: Open Borders — V/C Justice → Protect Rights; C1 Autonomy (Carens '87); C2 Preventable Deaths (UNHCR '21). Spikes: rights outweigh utility.
Neg: Managed Migration PIC; Welfare DA (Borjas '17); Security K.
`}</pre>
        <h4 className="mt-3 font-semibold">CX scripts (by purpose)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Burden trap: "If I win that rights weigh first even if wellbeing is slightly worse, do I win?"
Link wall: "What specific mechanism in our plan causes your DA's link?"
Perm setup: "Can your alternative coexist with a policy action if the method changes evaluation only?"
Framework reveal: "Under your ROB, what kind of offense decides the round?"`}</pre>
      </>
    ),
  },
  {
    id: "21",
    slug: "cap-k-mini-file",
    title: "Cap K Mini-File (Tags + Cards + 2NR Skeleton)",
    summary: "Ready blocks: overview, two link cards, one impact card, alt text, and a 2NR map.",
    content: (
      <>
        <h4 className="font-semibold">K overview (short)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Link: Aff uses market-style calculus that prices rights/outcomes.
Impact: Commodification produces structural exploitation/ecological collapse.
Alt: Reject market calculus as the method of evaluation in-round.
FW: Method first—prevents replicating harm in debate; fairness/education prefer stable rules for engagement.`}</pre>
        <h4 className="mt-3 font-semibold">Links (tags + warrants + cites)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Tag: Cost-benefit frames commodify human worth.
Warrant: Reducing rights to tradeoffs treats persons as means, enabling exploitation.
Card: Author A 2015 — Ethics & Society.

Tag: Growth-first policy erases non-market value.
Warrant: Market metrics crowd out dignity-based constraints; harms vulnerable.
Card: Author B 2011 — Political Theory Review.`}</pre>
        <h4 className="mt-3 font-semibold">Impact (tag + warrant + cite)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Tag: Commodification accelerates ecological breakdown.
Warrant: Treating nature as input externalizes costs → overshoot.
Card: Author C 2019 — Environmental Politics.`}</pre>
        <h4 className="mt-3 font-semibold">Alt text (readable)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Text: Reject market calculus as the decision method; adopt a decommodified ethical lens for evaluation.`}</pre>
        <h4 className="mt-3 font-semibold">2NR skeleton (Cap K)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`1) FW: Method first—fairness/education; topic still discussed through ethical lens.
2) Links: Extend both; apply to their V/C weighing phrases and plan text.
3) Impact: Extend commodification → structural/ecological collapse (magnitude/duration).
4) Alt solvency: Rejecting calculus flips links; education benefit.
5) Perm answers: Do both incoherent—alt rejects policy calculus.
Ballot: Under method-first, we win links + alt; even under their weighing, commodification harms are larger and longer.`}</pre>
      </>
    ),
  },
  {
    id: "22",
    slug: "security-da-mini-file",
    title: "Security DA Mini-File (U/L/IL/Impact + Answers)",
    summary: "A generic security DA with uniqueness, link, internal link, impact, and answer blocks.",
    content: (
      <>
        <h4 className="font-semibold">DA text</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Uniqueness: Status quo de-escalation holds; no major conflict.
Card: Analyst D 2023 — International Security Monitor.
Link: Aff signals reduced resolve/control → adversaries test boundaries.
Card: Analyst E 2022 — Strategic Studies Quarterly.
Internal Link: Testing leads to spiral dynamics/miscalculation.
Card: Analyst F 2018 — Journal of Conflict.
Impact: Regional war risks great-power entanglement.
Card: Analyst G 2020 — Foreign Policy Quarterly.`}</pre>
        <h4 className="mt-3 font-semibold">Answer blocks (Aff)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`No Link: Our policy increases predictability and legal pathways—no resolve loss.
Link Turn: Stability improves as black markets disappear → fewer confrontations.
Uniqueness press: Trend toward restraint is fragile—DA uniqueness is weak.
Impact Defense: Containment mechanisms/alliances prevent escalation.
Weighing: Rights/lives now are irreversible; DA is low probability and reversible.`}</pre>
      </>
    ),
  },
  {
    id: "23",
    slug: "full-round-walkthrough-autonomous-weapons",
    title: "Full Round Walkthrough: Ban Autonomous Lethal Weapons",
    summary: "Second full simulation: 1AC→2AR with CP+DA+K interactions and weighing.",
    content: (
      <>
        <p className="text-neutral-300"><strong>Resolved:</strong> The United States ought to ban autonomous lethal weapons.</p>
        <h4 className="mt-3 font-semibold">1AC</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`V/C: Morality → Maximize Wellbeing (Killing by algorithm increases catastrophic risk).
C1 — Accidental war risk: Autonomy errors escalate conflict.
C2 — Accountability: No responsible agent → moral hazard.
Spikes: No new in 2NR/2AR; rights to life outweigh tech advantages.`}</pre>
        <h4 className="mt-3 font-semibold">1NC</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`CP — Moratorium + Verification Regime (PIC): Delay deployment pending international verification framework; research transparency.
Net benefit: Avoids adversary advantage and preserves deterrence while solving errors.
DA — Deterrence Gap: Immediate ban signals weakness → adversary races ahead → coercive leverage shifts.
K — Security: Aff constructs threat in a way that legitimizes exceptional measures.
`}</pre>
        <h4 className="mt-3 font-semibold">1AR</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`CP: Perm do both—ban deployment now and initiate verification; CP doesn’t solve moral hazard (solvency deficit: accountability).
DA: No link—ban narrows accident pathways and stabilizes; even if some deterrence loss, timeframe/prob favors preventing near-term accidents.
K: No link—our story is anti-exceptionalism; perm under care-centered security.
Weighing: Probability/timeframe—accident risk is near-term and irreversible; deterrence shifts are speculative and reversible.`}</pre>
        <h4 className="mt-3 font-semibold">NR</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Collapse CP+DA: 
Competition: Perm fails—ban forecloses verification regime’s testing steps; cannot do both fully.
Net benefit: Deterrence preserved with reduced accident risk via controlled moratorium; aff fail-safes are untested.
Comparative: Even if some moral hazard persists, CP world minimizes both accident and adversary exploitation risks.`}</pre>
        <h4 className="mt-3 font-semibold">2AR</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Judge instruction: Our perm is logically coherent—policy ban + international verification startup; CP doesn’t solve accountability. On weighing, near-term accident deaths outweigh speculative deterrence shifts (timeframe/reversibility). Vote Aff.`}</pre>
      </>
    ),
  },
  {
    id: "02",
    slug: "styles-traditional-vs-progressive",
    title: "Styles: Traditional vs Progressive",
    summary: "Trad is moral philosophy at conversational speed; Progressive is faster with theory/K/CP.",
    content: (
      <>
        <p><strong>Traditional</strong>: values, V/C, moral reasoning, slower. <strong>Progressive</strong>: spreading, theory, Topicality, Kritiks, Counterplans, Disads.</p>
        <ul className="mt-2 list-disc list-inside text-neutral-300">
          <li>Know both. Many tournaments mix judge types.</li>
          <li>Adapt: slow + explain for lay; technical + efficient for circuit.</li>
        </ul>
      </>
    ),
  },
  {
    id: "03",
    slug: "case-building-traditional-vc",
    title: "Case Building (Traditional V/C) with Real Examples",
    summary: "How to pick a Value and Criterion, then write contentions that actually win.",
    content: (
      <>
        <p><strong>Value (V)</strong> = goal; <strong>Criterion (C)</strong> = the test to reach that goal.</p>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Common pairs: Justice → Protect Rights; Morality → Maximize Wellbeing; Legitimacy → Democratic Accountability.</li>
          <li>Contention = Claim → Warrant → Impact → Evidence (CWIPE adds Preempt).</li>
        </ul>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="font-semibold">Aff Example</h4>
            <AffExample />
          </div>
          <div>
            <h4 className="font-semibold">Neg Example</h4>
            <NegExample />
          </div>
        </div>
        <h4 className="mt-6 font-semibold">When to use which V/C</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Use <strong>Justice → Protect Rights</strong> when your offense is rights-based (speech, movement, due process).</li>
          <li>Use <strong>Morality → Maximize Wellbeing</strong> when your offense is empirical and outcome-focused.</li>
          <li>Against util Negs, pick rights; against rights-heavy Affs, pick wellbeing to weigh scope/probability.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Skeletons</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong>1AC</strong>: Intro → V/C → C1 (tag/card/warrant/impact) → C2 → Spikes → Voters.</li>
          <li><strong>1NC (trad)</strong>: V/C → Case turns/defense → One clean contention → Voters.</li>
        </ul>
      </>
    ),
  },
  {
    id: "04",
    slug: "frameworks-rob-roj-progressive",
    title: "Frameworks (Progressive): ROB/ROJ made simple",
    summary: "Define what the ballot should do (ROB) and the judge’s job (ROJ), then justify it.",
    content: (
      <>
        <p><strong>ROB</strong>: what a ballot endorses. <strong>ROJ</strong>: judge’s role.</p>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Example ROB: Vote for the debater who best reduces structural oppression.</li>
          <li>Example ROJ: Judge as moral educator.</li>
          <li>Justify with fairness/education: your model makes debates better to learn from.</li>
        </ul>
        <h4 className="mt-4 font-semibold">When to use</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Use ROB/ROJ when the debate is about assumptions/method (K, K-Aff) or fairness/education (theory/T).</li>
          <li>Against strict trad judges, prefer V/C and translate ROB into “how to evaluate” language.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Example phrasing</h4>
        <p className="text-neutral-300">“Role of the ballot is to endorse the debater whose advocacy most reduces structural oppression—this improves fairness and education because it checks exclusionary methods.”</p>
      </>
    ),
  },
  {
    id: "05",
    slug: "cutting-cards-101",
    title: "Cutting Cards 101: Tags, Warrants, Citations",
    summary: "Find credible sources, extract the warrant, and tag properly.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Sources: PhilPapers, JSTOR, law reviews, UN/NGO reports.</li>
          <li>Copy the paragraph with the warrant; include author, year, publication.</li>
          <li>Tag the warrant (mechanism), not just the conclusion.</li>
          <li>Underline internal warrants; keep cites consistent.</li>
        </ul>
        <p className="mt-2 text-neutral-300">Checklist: expertise, recency (for empirics), clear mechanism, and offense relevance.</p>
        <h4 className="mt-3 font-semibold">Example card (tag → cite → warrant)</h4>
        <p className="text-neutral-300"><strong>Tag:</strong> Freedom of movement is a basic right.</p>
        <p className="text-neutral-300"><strong>Carens 1987</strong>, political theorist — Ethics & International Affairs: “If we take rights seriously, then restrictions on movement unjustifiably treat individuals as property of states…”</p>
        <p className="text-neutral-300">Warrant: rights are person-centered and not state-contingent.</p>
      </>
    ),
  },
  {
    id: "06",
    slug: "contentions-spikes-preempts",
    title: "Writing Contentions + Spikes (Preempts)",
    summary: "CWIPE structure and smart preemptions that block common answers.",
    content: (
      <>
        <p><strong>CWIPE</strong>: Claim, Warrant, Impact, Preempt, Evidence.</p>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Preempt examples: Rights outweigh utility; Plan works in all systems; Reject new theory in 2NR/2AR.</li>
          <li>Keep spikes short and placed after contentions.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Example spike text</h4>
        <p className="text-neutral-300">&quot;Theory defaults to reject the argument, not the debater, absent proven abuse.&quot;</p>
      </>
    ),
  },
  {
    id: "07",
    slug: "delivery-spreading-drills",
    title: "Delivery & Spreading: Clarity-first Drills",
    summary: "Speak to persuade; spread only as fast as you’re clear. Drills included.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Slow for tags and analysis; speed up through citations.</li>
          <li>Drills: metronome reads (220→280 wpm), emphasis drill (underline key word), cold-read recovery.</li>
        </ul>
      </>
    ),
  },
  {
    id: "08",
    slug: "flowing-fundamentals",
    title: "Flowing Fundamentals",
    summary: "Columns by speech, short tags, mark drops. Make the judge’s job easy.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Set columns for AC/NC/1AR/NR/2AR. Group similar args to answer together.</li>
          <li>Shorthand: util, FW, KT; star potential voters.</li>
          <li>Drills: shadow-flow at 1.25x; rewrite to one clean page; write a 90s RFD from your flow.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Example flow abbreviations</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`C1: Rights→autonomy (Carens '87)
Ans: N: welfare collapse → harms poor (Borjas '17)
1AR: No link to welfare; rights first under VC; turn: migration grows econ.
`}</pre>
        <div className="mt-6"><FlowTimeline3D /></div>
      </>
    ),
  },
  {
    id: "09",
    slug: "turns-and-perms",
    title: "Turns and Permutations (Safely)",
    summary: "Link turns vs impact turns; avoid double turns. Perm types for CPs/Ks.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong>Link turn</strong>: accept impact, deny you cause it.</li>
          <li><strong>Impact turn</strong>: accept link, flip the impact’s value.</li>
          <li>Never do both on the same argument (double turn).</li>
          <li>Perms: do both; plan then alt; alt then plan; do all non-competitive parts.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Perm scripts (ready-to-read)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Perm do both: Execute the plan and the alternative; the alt is a method of evaluation that can coexist with policy action. No opportunity cost.
Perm plan then alt: Implement the plan immediately; evaluate and continue the alt method to avoid link offense.
Perm alt then plan: Adopt the alt framing first to resolve the link, then implement the plan under that framing.
Perm do the non-competitive parts: Adopt only the non-competitive elements of the alt that do not require rejecting the plan.`}</pre>
      </>
    ),
  },
  {
    id: "10",
    slug: "weighing-with-visualizer",
    title: "Weighing Basics (Interactive)",
    summary: "Magnitude, probability, timeframe, reversibility—with an interactive visualizer.",
    content: (
      <>
        <p className="text-neutral-300">Say it aloud: “Even if they win X, my Y comes first because…”</p>
        <div className="mt-4"><Weighing /></div>
        <div className="mt-6"><Weighing3D /></div>
        <ul className="mt-4 list-disc list-inside text-neutral-300">
          <li>Write weighing stories under both your VC and theirs.</li>
          <li>Reversibility: which harm is harder to undo?</li>
        </ul>
        <h4 className="mt-3 font-semibold">Examples</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong>Link turn vs “open borders cause conflict”</strong>: Managed migration reduces tension by ending black markets.</li>
          <li><strong>Impact turn vs “security prevents war”</strong>: Security logic escalates arms races → increases war risk.</li>
          <li><strong>Perm do both vs Cap K</strong>: Enact the plan while rejecting commodification in policy evaluation.</li>
        </ul>
      </>
    ),
  },
  {
    id: "11",
    slug: "theory-shells-and-answers",
    title: "Theory: TIVS + Common Shells + Answers",
    summary: "Interp → Violation → Standards → Voters. Disclosure, spec, conditionality, new in 2NR/2AR.",
    content: (
      <>
        <p><strong>TIVS</strong>: Interpretation, Violation, Standards (fairness/education), Voters.</p>
        <ul className="list-disc list-inside text-neutral-300">
          <li>We Meet; Counter-Interp; Reasonability; Reject argument not debater; Turn standards.</li>
          <li>Have one clean 20–30s shell and 2–3 prewritten answers.</li>
        </ul>
        <h4 className="mt-3 font-semibold">When to read theory</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Immediate, round-skewing abuse (e.g., multiple conditional advocacies with flips).</li>
          <li>Hidden info (no disclosure on circuit) or time-skew tactics (“new in 2NR”).</li>
        </ul>
        <h4 className="mt-3 font-semibold">Mini example shell (Disclosure Good)</h4>
        <p className="text-neutral-300"><strong>Interp</strong>: Debaters must disclose full case on caselist. <strong>Violation</strong>: They didn’t disclose. <strong>Standards</strong>: Predictability, Prep, Ground. <strong>Voters</strong>: Fairness (pre-req), Education (terminal), Drop debater to deter abuse.</p>
        <h4 className="mt-3 font-semibold">Sample shells (copy/paste)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Paraphrasing Bad
Interp: Evidence must be read verbatim from a cut card with full cite.
Violation: They paraphrased.
Standards: Verifiability, Qualification, Abuse prevention.
Voters: Fairness/Education; drop debater.

New in 2NR/2AR
Interp: No new arguments in final rebuttals beyond extensions.
Violation: They made new args.
Standards: Reciprocity, Time skew.
Voters: Fairness; reject debater to check late-breaking.
`}</pre>
        <h4 className="mt-3 font-semibold">Answers (blocks)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`We Meet: Our doc is on the caselist; their screenshot is outdated.
Counter-Interp: Reasonable disclosure—post after round for novices; preserves education without punishing prep-scarce teams.
Reasonability: Minor deviation isn’t abusive; vote on substance.
Reject Arg Not Debater: Remedy should be drop the shell; in-round education preserved.
Standards Turns: Their interp shrinks ground and discourages novice participation.
`}</pre>
      </>
    ),
  },
  {
    id: "12",
    slug: "topicality-basics",
    title: "Topicality (T): Definitions, Standards, Voters",
    summary: "Prove the Aff isn’t within the resolution; or answer with We Meet, Counter-Interp, Reasonability.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Interp = definition; Violation = how Aff doesn’t meet it.</li>
          <li>Standards: predictability, limits, ground; Voters: fairness/education.</li>
          <li>Answer with We Meet, Counter-Interp, Reasonability, Turn Standards.</li>
        </ul>
        <h4 className="mt-3 font-semibold">When to go for T</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Aff strains topic/core term definitions or dodges predictable ground.</li>
          <li>Judge is procedural-friendly and values limits/ground.</li>
        </ul>
      </>
    ),
  },
  {
    id: "13",
    slug: "kritiks-overview",
    title: "Kritiks: Links, Impacts, Alternatives, Framework",
    summary: "What a K is, common types (Cap, Security, SetCol, Fem, Anthro), and how to answer.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Build link story to Aff assumptions; defend an alternative; justify K framework.</li>
          <li>Answers: no link; impact defense; perm do both; alt flaws; framework pushback.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Examples</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong>Cap K</strong>: Link via commodification of rights; alt = reject market calculus in evaluation.</li>
          <li><strong>Security K</strong>: Link via threat inflation; alt = reframe security discourse.</li>
        </ul>
        <h4 className="mt-3 font-semibold">When to read a K</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Opp uses harmful assumptions/methods or your link story is topic-generic and strong.</li>
          <li>Judge is comfortable with kritikal debate or you can translate clearly for a trad judge.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Cap K overview (copy/paste)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Link: The affirmative treats rights as tradable outcomes in a cost-benefit frame—commodifies human worth.
Impact: Commodification normalizes exploitation and ecological collapse.
Alternative: Reject market calculus as a decision method; evaluate advocacy through a decommodified ethical lens.
Framework: Prefer method: fairness/education—interrogating assumptions prevents replication of harm-producing debate practices.
`}</pre>
        <h4 className="mt-3 font-semibold">Security K overview (copy/paste)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Link: The aff amplifies threat narratives (border insecurity), privileging control and surveillance.
Impact: Threat construction justifies violence and rights erosion.
Alternative: Reject securitizing discourse; adopt care-centered framing over control.
Framework: Method comes first—checking harmful discourse is a precondition to ethical policy deliberation.
`}</pre>
      </>
    ),
  },
  {
    id: "14",
    slug: "k-affs-and-answers",
    title: "K-Affs: Types and How to Respond",
    summary: "Method/performance/policy-leaning K-Affs; answers with FW/T and topical versions of the Aff.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Types: Method K-Aff, Performance K-Aff, Policy-leaning K-Aff.</li>
          <li>Neg answers: FW/T with TVA (topical version), skills/limits ground, SSDI, case defense.</li>
          <li>Aff vs FW: impact turn fairness; offense on education; counter-standards; show method solvency.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Example TVA</h4>
        <p className="text-neutral-300">“A topical version that addresses your method concerns: affirm protecting fundamental rights against state violence via specific legal reforms—preserves limits/ground.”</p>
      </>
    ),
  },
  {
    id: "15",
    slug: "counterplans-and-piks",
    title: "Counterplans and PIKs: Compete and Answer",
    summary: "CP parts: text, solvency, net benefit, competition. PIKs: allow parts of plan but reject the rest.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Types: PICs, process, delay, consult. Competition tests: perm do both/sequence.</li>
          <li>Answers: perm; no net benefit; solvency deficit; theory if abusive.</li>
          <li>PIKs answers: perm do both; no ideological link; PIKs destroy policy education.</li>
        </ul>
        <h4 className="mt-3 font-semibold">When to read a CP</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>When you can capture 80–90% of Aff solvency with a cleaner risk profile (clear net benefit).</li>
          <li>Process/delay/consult CPs only if judge is receptive; otherwise prefer PICs or simple text CPs.</li>
        </ul>
        <h4 className="mt-3 font-semibold">PIC text + net benefit (copy/paste)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Plan-Inclusive Counterplan: Do the plan but exclude [the controversial mechanism] and instead implement [safer mechanism].
Solvency: Empirical evidence shows [safer mechanism] achieves the core benefits.
Net benefit: Avoids [rights violation/DA link] uniquely triggered by the plan's mechanism.
Competition: Perm doesn't solve the net benefit because including the mechanism reintroduces the link.
`}</pre>
      </>
    ),
  },
  {
    id: "16",
    slug: "disadvantages-basics",
    title: "Disadvantages (DAs): Build and Answer",
    summary: "Uniqueness → Link → Internal Link → Impact. Answers: no link, link turn, impact defense/turn.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Write clean DA chains and compare plausibility vs Aff offense.</li>
          <li>Answer with no link, link turns, impact defense, impact turns—avoid double turns.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Example DA (weapons ban)</h4>
        <p className="text-neutral-300"><strong>Uniqueness</strong>: no major war now. <strong>Link</strong>: ban shifts power. <strong>Internal link</strong>: adversary tests boundaries. <strong>Impact</strong>: escalation → conflict.</p>
        <h4 className="mt-3 font-semibold">When to go for a DA</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>When uniqueness is clean and judge will weigh probability/timeframe.</li>
          <li>Pair with a CP to create a comparative world with a clear net benefit.</li>
        </ul>
      </>
    ),
  },
  {
    id: "17",
    slug: "rebuttal-strategy-and-collapsing",
    title: "Rebuttal Strategy (1AR/NR/2AR) and Collapsing",
    summary: "Answer everything in 1AR, collapse cleanly in NR, tell a simple ballot story in 2AR.",
    content: (
      <>
        <ul className="list-disc list-inside text-neutral-300">
          <li>1AR: procedural layers first; extend warranted offense; weigh early.</li>
          <li>NR: pick one layer or the cleanest path; kick explicitly; weigh your layer as decisive.</li>
          <li>2AR: 1–2 voters; start with framing; end with ballot instruction.</li>
        </ul>
        <h4 className="mt-3 font-semibold">Examples</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li><strong>NR collapse</strong>: “K + FW decide the round—perm fails because alt rejects policy calculus; even under their VC we outweigh on reversibility.”</li>
          <li><strong>2AR story</strong>: “Under Justice → Protect Rights, preventing rights violations now outweighs speculative harms—sign Aff.”</li>
        </ul>
      </>
    ),
  },
  {
    id: "18",
    slug: "strategy-judges-flow-drills-cheatsheet",
    title: "Strategy Matrix, Judge Adaptation, Flow/Time, Drills, Cheat Sheet",
    summary: "Matchups, how to read judges, flowing/time tips, practice drills, and a quick-reference.",
    content: (
      <>
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th>Opponent</th><th>You Run</th><th>Win Condition</th></tr></thead>
            <tbody>
              <tr><td>Trad Aff</td><td>Trad Neg</td><td>Outweigh on moral principle & turns</td></tr>
              <tr><td>Trad Neg</td><td>Trad Aff</td><td>Win V/C and moral turns</td></tr>
              <tr><td>Prog Aff</td><td>Prog Neg</td><td>Procedural (T/Theory) or CP+DA</td></tr>
              <tr><td>Prog Neg</td><td>Prog Aff</td><td>Win ROB or K framework</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="mt-4 list-disc list-inside text-neutral-300">
          <li>Judge adaptation: trad = slow + explain; circuit = tech + efficient; lay = story + plain language.</li>
          <li>Flow/time: group low-risk args; spend time on biggest threats.</li>
          <li>Drills: speed, flow, collapse maps, CX trap funnels.</li>
          <li>Cheat sheet: Case = CWIPE; Theory/T = TIVS; Weighing = MPTDR.</li>
        </ul>
      </>
    ),
  },
  {
    id: "19",
    slug: "full-round-walkthrough-open-borders",
    title: "Full Round Walkthrough: Open Borders (Resolved)",
    summary: "Step-by-step 1AC→2AR with concrete tags, CX traps, and back-and-forth responses.",
    content: (
      <>
        <p className="text-neutral-300"><strong>Resolved:</strong> Justice requires open borders for human migration.</p>
        <h4 className="mt-3 font-semibold">1AC (high-level)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`V/C: Justice → Protect Rights (Locke/Carens).
C1 — Autonomy: Freedom of movement is a basic right (Carens '87) → borders treat people as state property.
C2 — Preventable deaths: Border regimes cause avoidable deaths (UNHCR '21) → preserving life outweighs.
Spikes: Rights outweigh utility; reject new theory in 2NR/2AR.
Voters: Rights first; irreversible harms to life/agency.
`}</pre>
        <h4 className="mt-3 font-semibold">1NC (two paths)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Path A (Trad): V/C — Morality → Maximize Wellbeing (Mill).
DA — Welfare collapse: Influx strains safety net (Borjas '17) → harms poorest → moral duty to protect residents first.
Case defense: Carens overgeneralizes; autonomy conditioned by social obligations.

Path B (Prog): CP — Managed Migration PIC: Implement humanitarian visas, labor mobility compacts; exclude unconditional entry.
Net benefit — Avoids welfare/instability DA while solving deaths.
K — Security: Aff securitizes movement; alt = reject control discourse.
`}</pre>
        <h4 className="mt-3 font-semibold">CX (Aff→Neg)</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>“If humanitarian visas solve deaths, does your CP concede freedom of movement as a right?”</li>
          <li>“What is your net benefit uniqueness now? Are safety nets currently collapsing?”</li>
          <li>“Under your K, can the plan coexist with rejecting control discourse?” (sets up perm)</li>
        </ul>
        <h4 className="mt-3 font-semibold">1AR (grouping + weighing)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`On DA: No link—empirical evidence shows net fiscal neutrality; even if some strain, rights outweigh under our V/C; timeframe—our harms are immediate.
On CP: Perm do both—adopt rights-affirming policy frame and allow humanitarian pathways en route to open borders. CP lacks full rights solvency (solvency deficit).
On K: No link—our framing is rights-based, not control; perm do both—plan under care-centered evaluation.
Weighing: Rights are irreversible; DA is speculative and reversible; judge should sign Aff on rights-first weighing.
`}</pre>
        <h4 className="mt-3 font-semibold">NR (collapse example)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Collapse to CP+DA: 
Competition: Perm fails—keeping unconditional entry triggers our net benefit.
Net benefit outweighs: Protecting the poorest residents prevents systemic collapse—duration and scope.
Answer weighing: Even if rights matter, judge evaluates comparative worlds; ours preserves life quality broadly with less risk.
`}</pre>
        <h4 className="mt-3 font-semibold">2AR (ballot story)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Under Justice → Protect Rights, our C1/C2 offense proves rights to movement and life now; the CP concedes these rights and doesn’t fully solve—solvency deficit. On weighing, prefer reversibility and immediacy: rights harms are irreversible and current; their DA is speculative and mitigable. Vote Aff.
`}</pre>
      </>
    ),
  },
]

export const slugToLesson = new Map(lessons.map((l) => [l.slug, l]))

