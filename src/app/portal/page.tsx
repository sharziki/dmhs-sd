import { getServerSession } from "next-auth/next"
import { redirect } from "next/navigation"

export default async function PortalPage() {
  const session = await getServerSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="mx-auto max-w-7xl px-6">
      <main className="py-8">
        <h1 className="text-4xl font-bold">Member Portal</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Announcements</h2>
            <ul className="mt-3 list-disc list-inside text-neutral-300">
              <li>Welcome to the new member portal!</li>
              <li>Next tournament: Oct 26.</li>
              <li>Sign up for practice sessions.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold">Calendar</h2>
            <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10" style={{ paddingBottom: "75%" }}>
              <iframe
                src="https://calendar.google.com/calendar/embed?src=en.usa%23holiday%40group.v.calendar.google.com&ctz=America%2FNew_York"
                className="absolute top-0 left-0 h-full w-full"
                frameBorder={0}
                scrolling="no"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
