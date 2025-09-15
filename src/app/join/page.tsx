import Link from "next/link";

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 left-1/3 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 right-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Join the Team</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">No experience required. Just curiosity, commitment, and a voice ready to grow.</p>
        <div className="mt-6 flex gap-3">
          <Link href="#form" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"><span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" /><span className="relative text-white">Open Interest Form</span></Link>
          <Link href="/events" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/90 hover:bg-white/10 transition">See Events</Link>
        </div>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">How to Get Started</h2>
          <ol className="mt-3 list-decimal list-inside space-y-2 text-neutral-300">
            <li><strong className="text-white">Fill the form:</strong> Get on our mailing list.</li>
            <li><strong className="text-white">Intro meeting:</strong> Join the kickoff to explore events.</li>
            <li><strong className="text-white">Practice:</strong> Mondays, 2:20 PM – 3:30 PM.</li>
            <li><strong className="text-white">Compete:</strong> We’ll help you enter your first tournament.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Eligibility & Requirements</h2>
          <p className="mt-2 text-neutral-300">Open to all students. Bring curiosity, dedication, and a growth mindset.</p>
        </div>
      </section>

      <section id="form" className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-2xl font-bold">Interest Form</h2>
        <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10" style={{ paddingBottom: "129.4118%" }}>
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSc_--_v4F-8--_v4F-8--_v4F-8--_v4F-8--_v4F-8--/viewform?embedded=true"
            className="absolute top-0 left-0 h-full w-full"
            frameBorder={0}
            marginHeight={0}
            marginWidth={0}
          >
            Loading…
          </iframe>
        </div>
      </section>
    </div>
  );
}
