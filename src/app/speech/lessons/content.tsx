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
    slug: "prepared-speech-basics",
    title: "Prepared Speech Basics",
    summary: "Topic selection, structure (hook–body–impact), writing drills, and delivery practice.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Pick, plan, and perform</h3>
        <p className="text-neutral-200 leading-relaxed">Choose a topic you genuinely care about and that teaches the audience something meaningful. Outline an attention-grabbing intro, a clear thesis, and 2–3 body points with vivid examples. Close by returning to the hook and stating the impact.</p>
        <h4 className="mt-4 font-semibold">Structure template</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Hook: Story/statistic/question.
Thesis: In one sentence, what should the audience learn/feel/do?
Roadmap: Point 1 → Point 2 → Point 3.
Body Point 1: Claim → Example → Why it matters.
Body Point 2: Claim → Example → Why it matters.
Body Point 3 (optional): Claim → Example → Why it matters.
Conclusion: Circle back to hook + call to action/insight.`}</pre>
        <h4 className="mt-4 font-semibold">Drills</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>30-second hook sprints: write 3 different hooks for the same topic.</li>
          <li>Example bank: collect 10 short stories or facts you can deploy quickly.</li>
          <li>Camera reps: record 2 minutes; watch for pacing, gestures, and clarity.</li>
        </ul>
      </>
    ),
  },
  {
    id: "02",
    slug: "limited-prep-setup",
    title: "Limited Prep Setup (Extemp/Impromptu)",
    summary: "Prep workflow, carding, time management, and a repeatable speaking outline.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Repeatable workflow</h3>
        <p className="text-neutral-200">Use a consistent outline so your brain can focus on content, not structure. Build a small card file with author-year tags you trust.</p>
        <h4 className="mt-3 font-semibold">Speaking outline (extemp)</h4>
        <pre className="mt-2 whitespace-pre-wrap rounded-md border border-white/10 bg-white/[0.03] p-3 text-sm text-neutral-200">{`Intro: Hook + answer the question + roadmap.
Point 1: Claim → Evidence → Analysis.
Point 2: Claim → Evidence → Analysis.
Point 3: Claim → Evidence → Analysis.
Conclusion: Restate answer + forward-looking takeaway.`}</pre>
        <h4 className="mt-4 font-semibold">Timed practice</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>2–3 prompts per week with strict prep and speaking timers.</li>
          <li>Send one recording to a captain for quick rubric feedback.</li>
        </ul>
      </>
    ),
  },
  {
    id: "03",
    slug: "interp-fundamentals",
    title: "Interp Fundamentals",
    summary: "Cutting your piece, blocking, character differentiation, and transitions.",
    content: (
      <>
        <h3 className="font-semibold tracking-tight">Bring the story to life</h3>
        <p className="text-neutral-200">Mark beats, vary voice and body posture, and practice transitions to keep the story vivid. Use a triangle for character placement and keep eye focus consistent for each persona.</p>
        <h4 className="mt-3 font-semibold">Blocking checklist</h4>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Three fixed points for three main characters; turn your torso to switch.</li>
          <li>Gesture vocabulary: assign 1–2 signature gestures per character.</li>
          <li>Transition cues: one breath + one step to signal perspective change.</li>
        </ul>
      </>
    ),
  },
]

