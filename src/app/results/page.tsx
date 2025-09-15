// no links used here currently

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 right-1/4 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Results & Highlights</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Recaps, awards, and the stories behind our biggest wins.</p>
      </section>

      <section className="mt-12 space-y-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Tournament Recaps</h2>
          <p className="mt-2 text-neutral-300">Detailed breakdowns of competitions, strategies, and growth moments.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Trophies & Awards</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1,2,3,4].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2">
                <div className="aspect-[3/2] rounded-md bg-white/5" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Hall of Fame</h2>
          <p className="mt-2 text-neutral-300">Celebrating alumni who achieved national recognition and left a lasting legacy.</p>
        </div>
      </section>
    </div>
  );
}
