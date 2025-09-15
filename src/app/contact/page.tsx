// no links used on this page currently

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 right-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 left-1/4 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Leadership & Contact</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Reach out to captains and coaches. We’re here to help you get started.</p>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Full Leadership Chart</h2>
          <p className="mt-2 text-neutral-300">A complete directory of captains, coaches, and officers goes here.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Contact Us</h2>
          <form className="mt-4 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white/90">Name</label>
              <input id="name" type="text" className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-neutral-950" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/90">Email</label>
              <input id="email" type="email" className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-neutral-950" placeholder="you@school.org" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white/90">Message</label>
              <textarea id="message" rows={4} className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-neutral-950" placeholder="How can we help?" />
            </div>
            <button type="submit" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500" />
              <span className="absolute inset-0 rounded-full bg-white/10 [mask-image:linear-gradient(90deg,transparent,white,transparent)] animate-shimmer" />
              <span className="relative text-white">Send Message</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
