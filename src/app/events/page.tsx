// no links used on this page currently

import Calendar from "./components/Calendar";

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-8 sm:p-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-10 left-1/3 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-10 right-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Meetings & Events</h1>
        <p className="mt-3 max-w-2xl text-neutral-300">Your single source for practice schedules, tournaments, and the team calendar.</p>
      </section>

      <section className="mt-12 space-y-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-2xl font-bold">Calendar</h2>
          <div className="mt-4">
            <Calendar />
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Practice Schedules</h2>
            <ul className="mt-3 list-disc list-inside text-neutral-300">
              <li>All-team meeting: Mondays, 2:30 PM – 3:30 PM.</li>
              <li>Breakouts announced at the start of each meeting.</li>
              <li>First Practice: September 9, 2025.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Upcoming Tournaments</h2>
            <ul className="mt-3 list-disc list-inside text-neutral-300">
              <li>Season Opener — September 6, 2025</li>
              <li>Yale — September 19, 2025</li>
              <li>Dunbar Invitational — TBA</li>
              <li>TOC Digital 1 — December 5, 2025</li>
              <li>Boone Co/Ryle Co Invitational — Same weekend as TOC Digital 1</li>
              <li>Atherton Invitational — TBA</li>
              <li>Shamrock Invitational — TBA</li>
              <li>Emory — January 23, 2026</li>
              <li>Regional Tournament — TBA</li>
              <li>Stanford — February 7, 2026</li>
              <li>Harvard — February 12, 2026</li>
              <li>TOC Digital 2 — February 20, 2026</li>
              <li>TOC Digital 3 — March 6, 2026</li>
              <li>State Tournament — TBA</li>
              <li>National Qualifier — TBA</li>
              <li>NSDA Nationals — June 14, 2026</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:col-span-2">
            <h2 className="text-2xl font-bold">Key Dates & Tasks</h2>
            <ul className="mt-3 list-disc list-inside text-neutral-300">
              <li>Interest Meeting — August 25 (tentative)</li>
              <li>Task: Create interest meeting social post — Due August 18 (after captains meeting)</li>
              <li>Comms: Remind setup, Outside Traceable Comms Form</li>
              <li>Tab Registration</li>
              <li>Tryouts — Policy TBD
                <ul className="list-[circle] ml-6 mt-1">
                  <li>Option 1: Tryouts with cuts for inactivity from prior year</li>
                  <li>Option 2: No tryouts; mid-year evaluation with cuts for inactivity</li>
                </ul>
              </li>
              <li>Homework expectations by event
                <ul className="list-[circle] ml-6 mt-1">
                  <li>Prepared: steady progress on speech drafts</li>
                  <li>Extemp/Limited Prep: recorded practice runs for review</li>
                  <li>Bring a notebook or keep a running doc</li>
                  <li>Watch assigned videos to learn technique and analysis</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
