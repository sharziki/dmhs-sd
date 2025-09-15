import Link from "next/link";
import { lessons } from "./content";

export default function LessonsIndex() {
  return (
    <div className="mx-auto max-w-4xl px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">LD Lessons</h1>
        <p className="mt-2 text-neutral-300">Follow the lessons in order—from foundations to TOC-level strategy. Each lesson is concise, plain-language, and example-driven.</p>
      </section>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {[...lessons]
          .sort((a, b) => Number(a.id) - Number(b.id))
          .map((l) => (
          <li key={l.id}>
            <Link href={`/ld/lessons/${l.slug}`} className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] transition">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-semibold">{l.id}</span>
                <div>
                  <h3 className="font-semibold text-white">{l.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{l.summary}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

