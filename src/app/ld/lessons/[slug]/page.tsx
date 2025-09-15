import Link from "next/link";
import type { Metadata } from "next";
import { lessons } from "../content";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessons.find((l) => l.slug === slug);
  const title = lesson ? `${lesson.id} — ${lesson.title} | LD Lessons` : "LD Lesson";
  const description = lesson?.summary ?? "duPont Manual LD Curriculum";
  return { title, description };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ordered = [...lessons].sort((a, b) => Number(a.id) - Number(b.id));
  const lesson = ordered.find((l) => l.slug === slug);
  if (!lesson) {
    return (
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h1 className="text-2xl font-bold">Lesson not found</h1>
          <p className="text-neutral-300 mt-2">Return to the LD lessons overview.</p>
          <div className="mt-4"><Link href="/ld" className="underline underline-offset-4 text-white/90 hover:text-white">Back to LD</Link></div>
        </div>
      </div>
    );
  }

  const idx = ordered.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? ordered[idx - 1] : null;
  const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

  return (
    <div className="mx-auto max-w-4xl px-6">
      <nav className="mb-6 text-sm text-white/70"><Link href="/ld" className="hover:text-white">LD</Link> <span className="text-white/40">/</span> <Link href="/ld/lessons" className="hover:text-white">Lessons</Link> <span className="text-white/40">/</span> <span>{lesson.id}</span></nav>
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 sm:p-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-12 left-1/3 h-72 w-72 rounded-full bg-gradient-to-b from-rose-500/30 to-fuchsia-500/30 blur-3xl" />
          <div className="absolute -bottom-12 right-1/3 h-64 w-64 rounded-full bg-gradient-to-b from-indigo-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{lesson.id} — {lesson.title}</h1>
        <p className="mt-2 text-neutral-300">{lesson.summary}</p>
      </section>

      <article className="prose prose-invert prose-lg mt-8 max-w-none prose-headings:text-white prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-10 prose-h3:mt-8 prose-p:text-neutral-200 prose-a:text-white/90 hover:prose-a:text-white prose-strong:text-white prose-ul:list-disc prose-ol:list-decimal prose-li:my-1 prose-blockquote:border-white/20 prose-blockquote:text-white/80">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10 leading-relaxed space-y-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
          {lesson.content}
        </div>
      </article>

      <div className="mt-8 flex items-center justify-between gap-4">
        {prev ? (
          <Link href={`/ld/lessons/${prev.slug}`} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">← {prev.id} {prev.title}</Link>
        ) : <span />}
        {next ? (
          <Link href={`/ld/lessons/${next.slug}`} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10">{next.id} {next.title} →</Link>
        ) : <span />}
      </div>

      <div className="mt-6 text-center">
        <Link href="/ld/lessons" className="text-white/80 underline-offset-4 hover:text-white hover:underline text-sm">Back to all lessons</Link>
      </div>
    </div>
  );
}

