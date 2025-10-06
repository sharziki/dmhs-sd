import Link from "next/link";
import Image from "next/image";

export default function SpeechPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 right-1/3 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 left-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Speech</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Original oratory, interpretation, informative, and more. Craft your story and command the room.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/join" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"><span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" /><span className="relative text-white">Join Speech</span></Link>
          <Link href="/resources" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/90 hover:bg-white/10 transition">Resources</Link>
        </div>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Event Categories Explained</h2>
            <p className="mt-2 text-neutral-300">From original speeches to interpretations, explore the paths to performance excellence.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Speechwriting Help</h2>
            <p className="mt-2 text-neutral-300">Workshops, one-on-ones, and resources to turn ideas into impact.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Showcase Highlights</h2>
            <p className="mt-2 text-neutral-300">Watch standout performances and learn from champions.</p>
          </div>
          {/* Lessons CTA */}
          <div id="lessons" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Speech Lessons</h2>
            <p className="mt-2 text-neutral-300">Start with prepared basics, then try limited prep and interp fundamentals.</p>
            <div className="mt-4 flex gap-3">
              <Link href="/speech/lessons" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">All Lessons →</Link>
              <Link href="/speech/lessons/prepared-speech-basics" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">Start Lesson 01</Link>
            </div>
          </div>
        </div>
        <aside className="space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <h2 className="text-2xl font-bold">Meet the Captains</h2>
            <div className="mt-5 grid gap-6">
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15 bg-white/10 flex items-center justify-center">
                  <svg className="size-16 text-white/60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="mt-3 font-semibold text-white">Mahadev</h3>
                <p className="text-sm text-neutral-300">Speech Captain (Limited Prep)</p>
              </div>
              <div>
                <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15 bg-white/10 flex items-center justify-center">
                  <svg className="size-16 text-white/60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="mt-3 font-semibold text-white">Sree</h3>
                <p className="text-sm text-neutral-300">Speech Captain (Prepared)</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"><h2 className="text-xl font-semibold">Meeting Schedule</h2><p className="mt-2 text-sm text-neutral-300">Mondays, 2:20 PM – 3:30 PM.</p></div>
        </aside>
      </section>
    </div>
  );
}
