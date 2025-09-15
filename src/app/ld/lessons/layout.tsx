import Link from "next/link";

export default function LessonsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="mt-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
        <Link href="/ld" className="hover:text-white">← Back to LD</Link>
      </div>
      <div className="mt-4" />
      {children}
    </div>
  )
}

