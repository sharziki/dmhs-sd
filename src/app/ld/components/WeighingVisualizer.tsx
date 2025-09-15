"use client"

import { useMemo, useState } from "react"

type Factors = { magnitude: number; probability: number; timeframe: number }

function scoreOf(f: Factors): number {
  const mag = f.magnitude / 10
  const prob = f.probability / 10
  // smaller timeframe is better; convert to advantage where 0=slow, 1=instant
  const timeAdv = 1 - f.timeframe / 10
  return mag * prob * 0.7 + timeAdv * 0.3
}

export default function WeighingVisualizer() {
  const [you, setYou] = useState<Factors>({ magnitude: 6, probability: 6, timeframe: 6 })
  const [opp, setOpp] = useState<Factors>({ magnitude: 9, probability: 4, timeframe: 3 })

  const yourScore = useMemo(() => scoreOf(you), [you])
  const oppScore = useMemo(() => scoreOf(opp), [opp])
  const diff = yourScore - oppScore
  const tilt = Math.max(-12, Math.min(12, diff * 12)) // degrees

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <h4 className="font-semibold">Your Offense</h4>
        <Slider label="Magnitude" value={you.magnitude} onChange={(v) => setYou({ ...you, magnitude: v })} />
        <Slider label="Probability" value={you.probability} onChange={(v) => setYou({ ...you, probability: v })} />
        <Slider label="Timeframe (smaller is faster)" value={you.timeframe} onChange={(v) => setYou({ ...you, timeframe: v })} />
        <div className="mt-2 text-sm text-white/80">Score: {yourScore.toFixed(2)}</div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <h4 className="font-semibold">Opponent Offense</h4>
        <Slider label="Magnitude" value={opp.magnitude} onChange={(v) => setOpp({ ...opp, magnitude: v })} />
        <Slider label="Probability" value={opp.probability} onChange={(v) => setOpp({ ...opp, probability: v })} />
        <Slider label="Timeframe (smaller is faster)" value={opp.timeframe} onChange={(v) => setOpp({ ...opp, timeframe: v })} />
        <div className="mt-2 text-sm text-white/80">Score: {oppScore.toFixed(2)}</div>
      </div>
      <div className="md:col-span-2 mt-2">
        <div className="mb-2 text-sm text-neutral-300">The bar tilts toward the side with the stronger weighed offense.</div>
        <div className="relative mx-auto h-40 max-w-xl">
          <div className="absolute left-1/2 top-2 h-8 w-1 -translate-x-1/2 rounded bg-white/30" />
          <div
            className="absolute left-1/2 top-4 h-2 w-full max-w-xl -translate-x-1/2 origin-center rounded bg-white/40"
            style={{ transform: `translateX(-50%) rotate(${tilt}deg)` }}
          />
          <Plate side="left" label="You" active={diff > 0} />
          <Plate side="right" label="Opp" active={diff < 0} />
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="mt-3 block">
      <div className="text-sm text-white/90">{label}: <span className="text-white/70">{value}</span></div>
      <input
        type="range"
        min={0}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full cursor-pointer appearance-none rounded bg-white/10 accent-fuchsia-500"
      />
    </label>
  )
}

function Plate({ side, label, active }: { side: "left" | "right"; label: string; active: boolean }) {
  const isLeft = side === "left"
  return (
    <div
      className={`absolute top-6 ${isLeft ? "left-8" : "right-8"} flex items-center justify-center`}
      style={{ transition: "transform 0.2s ease" }}
    >
      <div className={`size-24 rounded-full border ${active ? "border-fuchsia-400" : "border-white/30"} bg-white/[0.06] backdrop-blur text-sm flex items-center justify-center`}>{label}</div>
    </div>
  )
}

