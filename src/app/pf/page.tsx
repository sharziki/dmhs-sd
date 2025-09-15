import Link from "next/link";
import Image from "next/image";

export default function PFPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 right-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Public Forum Debate</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Fast-paced, partner-based debate on current events. Think fast, collaborate, and control the narrative.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/join" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
            <span className="relative text-white">Join PF</span>
          </Link>
          <Link href="/resources" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/90 hover:bg-white/10 transition">Resources</Link>
        </div>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">What is PF?</h2>
            <p className="mt-2 text-neutral-300">Public Forum is a dynamic two-on-two format. Research deeply, build airtight cases, and master crossfire.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">PF Resources</h2>
            <ol className="mt-3 list-decimal list-inside space-y-2 text-neutral-300">
              <li><strong className="text-white">Topic Analysis:</strong> Briefs and contention mapping.</li>
              <li><strong className="text-white">Case + Blocks:</strong> Openers and a robust block file.</li>
              <li><strong className="text-white">Evidence Drill:</strong> Cut, tag, and internalize cards.</li>
              <li><strong className="text-white">Frontlines:</strong> Instant, precise responses under time.</li>
              <li><strong className="text-white">Crossfire Mastery:</strong> Ask sharp questions; control flow.</li>
            </ol>
          </div>
          {/* Lessons CTA */}
          <div id="lessons" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">PF Lessons</h2>
            <p className="mt-2 text-neutral-300">Start with format and speech order, then move into case writing and crossfire strategy.</p>
            <div className="mt-4 flex gap-3">
              <Link href="/pf/lessons" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">All Lessons →</Link>
              <Link href="/pf/lessons/pf-format-and-speech-order" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">Start Lesson 01</Link>
            </div>
          </div>
        </div>
        <aside className="space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <h2 className="text-2xl font-bold">Meet the PF Captains</h2>
            <div className="mt-5 grid gap-6">
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15">
                  <Image src="/pf_captain.jpg" alt="PF Captain" width={112} height={112} className="size-full object-cover" />
                </div>
                <h3 className="mt-3 font-semibold text-white">Emily White</h3>
                <p className="text-sm text-neutral-300">Strategist and senior leader.</p>
              </div>
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15">
                  <Image src="/pf_captain_2.jpg" alt="PF Captain" width={112} height={112} className="size-full object-cover" />
                </div>
                <h3 className="mt-3 font-semibold text-white">Michael Brown</h3>
                <p className="text-sm text-neutral-300">Research-driven and collaborative.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">Meeting Schedule</h2>
            <p className="mt-2 text-sm text-neutral-300">Mondays, 2:20 PM – 3:30 PM.</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
