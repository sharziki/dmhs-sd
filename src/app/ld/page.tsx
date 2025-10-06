import Link from "next/link";
import Image from "next/image";

export default function LDPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 right-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 left-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Lincoln–Douglas Debate</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">
          One-on-one values debate. Build rigorous frameworks, craft elegant cases, and defend your philosophy under fire.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/join" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
            <span className="relative text-white">Join LD</span>
          </Link>
          <Link href="/resources" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/90 hover:bg-white/10 transition">Resources</Link>
        </div>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">What is LD Debate?</h2>
            <p className="mt-2 text-neutral-300">
              Lincoln–Douglas is a rigorous one-on-one event centered on ethics and philosophy. Learn to reason clearly, write compelling cases, and deliver under time pressure.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">LD Resources</h2>
            <ol className="mt-3 list-decimal list-inside space-y-2 text-neutral-300">
              <li><strong className="text-white">Master Frameworks:</strong> Value/criterion patterns tailored to each resolution.</li>
              <li><strong className="text-white">Research Deep Dives:</strong> Use JSTOR and Google Scholar for premium evidence.</li>
              <li><strong className="text-white">Draft Your Case:</strong> Build aff and neg; iterate with captain feedback.</li>
              <li><strong className="text-white">Drill CX & Rebuttals:</strong> Focused cross-ex and 1AR/NR redos to sharpen clash.</li>
              <li><strong className="text-white">Mock Rounds:</strong> Weekly alumni-judged scrimmages to simulate TOC pressure.</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Topic Archive</h2>
            <p className="mt-2 text-neutral-300">Browse past resolutions, briefs, and exemplar cases.</p>
          </div>

          {/* LD Lessons CTA */}
          <div id="lessons" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">LD Lessons</h2>
            <p className="mt-2 text-neutral-300">Work through the curriculum step-by-step: foundations, case building, theory, Ks/CPs/DAs, drills, and TOC strategy.</p>
            <div className="mt-4 flex gap-3">
              <Link href="/ld/lessons" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">
                All Lessons →
              </Link>
              <Link href="/ld/lessons/foundations-and-speech-order" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">
                Start with Lesson 01
              </Link>
            </div>
          </div>

          {/* Remove per-lesson notes in favor of the single manual */}
        </div>

        <aside className="space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <h2 className="text-2xl font-bold">Meet the LD Captains</h2>
            <div className="mt-5 grid gap-6">
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15 bg-white/10 flex items-center justify-center">
                  <svg className="size-16 text-white/60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="mt-3 font-semibold text-white">Sharvil</h3>
                <p className="text-sm text-neutral-300">LD Captain</p>
              </div>
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15 bg-white/10 flex items-center justify-center">
                  <svg className="size-16 text-white/60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="mt-3 font-semibold text-white">Joel</h3>
                <p className="text-sm text-neutral-300">LD Captain</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">Meeting Schedule</h2>
            <p className="mt-2 text-sm text-neutral-300">Mondays, 2:30 PM – 3:30 PM during all-team practice.</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
