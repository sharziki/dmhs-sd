"use client"

import { useMemo, useState } from "react"

type CalendarEvent = {
  date: string // YYYY-MM-DD
  title: string
  time?: string
  desc?: string
}

function formatDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function addDays(d: Date, days: number): Date {
  const nd = new Date(d)
  nd.setDate(nd.getDate() + days)
  return nd
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

function endOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0)
}

function generateRecurringMondays(start: Date, monthsForward: number): CalendarEvent[] {
  const events: CalendarEvent[] = []
  const end = new Date(start.getFullYear(), start.getMonth() + monthsForward, 1)
  let current = new Date(start)
  // move to next Monday
  const day = current.getDay() // 0 Sun .. 6 Sat
  const offset = (1 - day + 7) % 7 // 1 = Monday
  current = addDays(current, offset)
  while (current < end) {
    events.push({ date: formatDateKey(current), title: "All-Team Meeting", time: "2:30–3:30 PM" })
    current = addDays(current, 7)
  }
  return events
}

export default function Calendar() {
  const today = useMemo(() => new Date(), [])
  const [cursor, setCursor] = useState<Date>(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  const staticEvents: CalendarEvent[] = [
    { date: "2025-09-18", title: "Team Fee Due ($50)", desc: "Submit payment to Treasurer or portal by end of day." },
    { date: "2025-10-11", title: "Wilson Wyatt @ Highlands Latin", desc: "Tournament competition - talk to your captains if you would like to compete." },
    { date: "2026-01-15", title: "Emory Permission Slip Due", desc: "Turn in signed slip and travel form to Mrs. Ritchie." },
  ]

  const recurring = useMemo(() => generateRecurringMondays(today, 6), [today])
  const allEvents = [...staticEvents, ...recurring]
  const eventMap = new Map<string, CalendarEvent[]>()
  for (const ev of allEvents) {
    const list = eventMap.get(ev.date) ?? []
    list.push(ev)
    eventMap.set(ev.date, list)
  }

  const monthStart = startOfMonth(cursor)
  const monthEnd = endOfMonth(cursor)
  const leadingDays = (monthStart.getDay() + 6) % 7 // make Monday start
  const totalDays = leadingDays + monthEnd.getDate()
  const weeks = Math.ceil(totalDays / 7)

  const days: { date: Date | null }[] = []
  for (let i = 0; i < leadingDays; i++) days.push({ date: null })
  for (let d = 1; d <= monthEnd.getDate(); d++) days.push({ date: new Date(cursor.getFullYear(), cursor.getMonth(), d) })
  while (days.length < weeks * 7) days.push({ date: null })

  const monthLabel = cursor.toLocaleString(undefined, { month: "long", year: "numeric" })

  function changeMonth(delta: number) {
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1))
    setSelectedKey(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <button className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-sm hover:bg-white/[0.08]" onClick={() => changeMonth(-1)}>
          Prev
        </button>
        <h3 className="text-lg font-semibold">{monthLabel}</h3>
        <button className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-sm hover:bg-white/[0.08]" onClick={() => changeMonth(1)}>
          Next
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-wide text-white/70">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2">
        {days.map((cell, idx) => {
          const key = cell.date ? formatDateKey(cell.date) : `empty-${idx}`
          const dayEvents = cell.date ? eventMap.get(key) ?? [] : []
          const isToday = cell.date && formatDateKey(cell.date) === formatDateKey(today)
          const isSelected = key === selectedKey
          return (
            <div
              key={key}
              role={cell.date ? 'button' : undefined}
              tabIndex={cell.date ? 0 : -1}
              onClick={() => cell.date && setSelectedKey(key)}
              onKeyDown={(e) => { if (cell.date && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSelectedKey(key) }}}
              className={`min-h-20 rounded-lg border border-white/10 bg-white/[0.02] p-2 text-sm outline-none ${isToday ? 'ring-1 ring-white/40' : ''} ${isSelected ? 'ring-2 ring-white/60' : ''}`}
            >
              <div className="text-white/80">{cell.date ? cell.date.getDate() : ''}</div>
              <div className="mt-1 space-y-1">
                {dayEvents.slice(0,2).map((ev, i) => (
                  <div key={i} className="truncate rounded-md bg-white/[0.06] px-2 py-1 text-xs text-white/90">
                    {ev.title}{ev.time ? ` — ${ev.time}` : ''}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-[10px] text-white/60">+{dayEvents.length - 2} more</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <h4 className="text-sm font-semibold">This Month</h4>
        <ul className="mt-2 space-y-2 text-sm text-neutral-300">
          {days
            .filter((c) => c.date)
            .map((c) => formatDateKey(c.date as Date))
            .flatMap((key) => (eventMap.get(key) ?? []).map((ev) => ({ key, ev })))
            .map(({ key, ev }, i) => (
              <li key={`${key}-${i}`}> 
                <span className="text-white/90">{new Date(key).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span> — {ev.title}{ev.time ? ` (${ev.time})` : ''}
              </li>
            ))}
        </ul>
      </div>

      {/* Day Details Panel */}
      {selectedKey && (
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-semibold">{new Date(selectedKey).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</h4>
            <button className="text-sm text-white/70 underline-offset-4 hover:text-white hover:underline" onClick={() => setSelectedKey(null)}>Close</button>
          </div>
          <div className="mt-3 space-y-3">
            {(eventMap.get(selectedKey) ?? []).length === 0 ? (
              <p className="text-sm text-neutral-300">No events scheduled.</p>
            ) : (
              (eventMap.get(selectedKey) ?? []).map((ev, i) => (
                <div key={i} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-sm font-semibold text-white">{ev.title}</div>
                  {ev.time && <div className="text-xs text-white/80 mt-1">{ev.time}</div>}
                  {ev.desc && <p className="text-sm text-neutral-300 mt-2">{ev.desc}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

