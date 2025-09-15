import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 right-1/4 h-80 w-80 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 left-1/4 h-72 w-72 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>

        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-300">State & National Powerhouse</p>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              duPont Manual
              <br />
              <span className="bg-gradient-to-r from-white via-fuchsia-200 to-indigo-300 bg-clip-text text-transparent">Speech & Debate</span>
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-neutral-300">
              Train your mind. Command the room. Join a community that builds communicators and leaders for life.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/join" className="relative inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
                <span className="relative text-white">Join the Team</span>
              </Link>
              <Link href="/events" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/90 hover:bg-white/10 transition">
                Upcoming Events
              </Link>
            </div>

            <div className="mt-10 flex gap-8 text-neutral-300/90">
              <div>
                <div className="text-2xl font-bold text-white">150+</div>
                <div className="text-xs uppercase tracking-wide">Members</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">25+</div>
                <div className="text-xs uppercase tracking-wide">State Titles</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">10+</div>
                <div className="text-xs uppercase tracking-wide">National Bids</div>
              </div>
            </div>
          </div>

          <div className="relative h-64 sm:h-80 md:h-full min-h-64">
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]">
              <Image src="/placeholder-hero.jpg" alt="Team practicing" fill className="object-cover" priority />
            </div>
            <div className="absolute bottom-0 left-1/2 h-40 w-[120%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="mt-16">
        <h2 className="text-center text-3xl font-bold">
          Choose your arena
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-300">
          From values and philosophy to current events and performance — find the event that unlocks your voice.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/ld", title: "Lincoln–Douglas", desc: "1v1 values and philosophy.", icon: "/file.svg" },
            { href: "/pf", title: "Public Forum", desc: "Partner debate on current events.", icon: "/globe.svg" },
            { href: "/congress", title: "Congress", desc: "Legislate, debate, and persuade.", icon: "/window.svg" },
            { href: "/speech", title: "Speech", desc: "Oratory, interp, and more.", icon: "/next.svg" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.06]"
            >
              <div className="flex items-center gap-4">
                <Image src={item.icon} alt="" width={40} height={40} className="opacity-80" />
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-neutral-300">{item.desc}</p>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-tr from-fuchsia-500/20 to-indigo-500/20 blur-2xl transition duration-500 group-hover:bottom-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="mt-20">
        <h2 className="text-center text-3xl font-bold">Captains & Leadership</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { name: "LD Captain", person: "Sharvil", img: "/ld_captain.jpg" },
            { name: "LD Captain", person: "Joel", img: "/ld_captain_2.jpg" },
            { name: "PF Captain", person: "Sivani", img: "/pf_captain.jpg" },
            { name: "Congress Captain", person: "Maanya", img: "/congress_captain.jpg" },
            { name: "Speech Captain (Limited Prep)", person: "Mahadev", img: "/speech_captain.jpg" },
            { name: "Speech Captain (Prepared)", person: "Sree", img: "/speech_captain_2.jpg" },
            { name: "Speech Captain (Interp)", person: "Kruthi?", img: "/speech_captain_2.jpg" },
          ].map((cap) => (
            <div key={`${cap.name}-${cap.person}`} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition hover:bg-white/[0.06]">
              <div className="mx-auto size-28 overflow-hidden rounded-full border border-white/15">
                <Image src={cap.img} alt={cap.name} width={112} height={112} className="size-full object-cover" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{cap.name}</h3>
              <p className="text-sm text-neutral-300">{cap.person}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Announcements (moved higher) */}
      <section className="mt-20 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold">Recent Announcements</h2>
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-wide text-white/60">From Mrs. Ritchie</p>
              <h3 className="mt-1 font-medium text-white">Forms due this Friday</h3>
              <div className="mt-2 space-y-2 text-sm text-neutral-300">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.</p>
                <p>Integer porta, nisl id interdum efficitur, turpis nulla dictum magna, at interdum purus nibh sed orci. Sed vitae felis ipsum. Aenean id augue et ipsum bibendum laoreet.</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-wide text-white/60">From Mrs. Ritchie</p>
              <h3 className="mt-1 font-medium text-white">Emory permission slips</h3>
              <div className="mt-2 space-y-2 text-sm text-neutral-300">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras feugiat, orci non pharetra convallis, purus lectus rutrum justo, vitae ullamcorper ligula nisl id dui.</p>
                <p>Vivamus venenatis, arcu non efficitur rhoncus, risus sapien porttitor lorem, nec porta eros lorem non justo. Curabitur faucibus, metus at luctus dictum, nibh arcu ullamcorper nisi, non aliquam mi eros at velit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links removed per request */}

      {/* Upcoming Meetings */}
      <section className="mt-20">
        <h2 className="text-center text-3xl font-bold">Upcoming Meetings</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <h3 className="text-lg font-semibold text-white">All-Team Meeting</h3>
            <p className="mt-1 text-sm text-neutral-300">Every Monday, 2:20 PM – 3:30 PM</p>
          </div>
        </div>
        <div className="mt-6 text-center">
          <Link href="/events" className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline">
            See full calendar
          </Link>
        </div>
      </section>

      {/* Upcoming Deadlines */}
      <section className="mt-20">
        <h2 className="text-center text-3xl font-bold">Upcoming Deadlines</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
          {[ 
            { date: "Sep 18, 2025", title: "Team Fee Due", desc: "$50 team fee due to Treasurer or online portal." },
            { date: "Aug 25, 2025", title: "Interest Meeting RSVP", desc: "Fill out the RSVP form if you’re attending." },
            { date: "Oct 1, 2025", title: "Uniform Orders", desc: "Jackets/shirts orders close at midnight." },
            { date: "Jan 15, 2026", title: "Emory Permission Slip", desc: "Turn in signed slip and travel form to Mrs. Ritchie." },
          ].map((d) => (
            <div key={d.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex h-16 w-20 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                <span className="text-xs uppercase tracking-wide text-white/70">Due</span>
                <span className="text-sm font-semibold text-white">{d.date}</span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{d.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Announcements moved above */}
    </div>
  );
}
