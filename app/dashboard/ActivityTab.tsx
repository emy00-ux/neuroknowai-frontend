"use client"

import { useEffect, useState } from "react"

type EventType = "success" | "info" | "warning" | "error"

type Event = {
  id: number
  time: string
  text: string
  type: EventType
}

const samples = [
  { type: "info", text: 'Document "Contract_2026.pdf" uploaded (Legal)' },
  { type: "success", text: 'Extraction completed for "Medical_45.pdf" (32 entities)' },
  { type: "warning", text: 'Privacy check flagged "Invoice_892.pdf" (3 PII)' },
  { type: "error", text: 'Processing failed for "Scan_001.jpg" (OCR error)' },
]

export default function ActivityTab() {
  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState<"all" | EventType>("all")

  useEffect(() => {
    const t = setInterval(() => {
      const s = samples[Math.floor(Math.random() * samples.length)]
      const e: Event = {
        id: Date.now(),
        type: s.type as EventType,
        text: s.text,
        time: new Date().toLocaleTimeString(),
      }

      setEvents(prev => [e, ...prev].slice(0, 50))
    }, 5000)

    return () => clearInterval(t)
  }, [])

  const shown =
    filter === "all" ? events : events.filter(e => e.type === filter)

  return (
    <div className="space-y-4">

      <div className="flex gap-2">
        <FilterBtn a={filter==="all"} onClick={()=>setFilter("all")}>All</FilterBtn>
        <FilterBtn a={filter==="success"} onClick={()=>setFilter("success")}>Success</FilterBtn>
        <FilterBtn a={filter==="info"} onClick={()=>setFilter("info")}>Info</FilterBtn>
        <FilterBtn a={filter==="warning"} onClick={()=>setFilter("warning")}>Warning</FilterBtn>
        <FilterBtn a={filter==="error"} onClick={()=>setFilter("error")}>Error</FilterBtn>
      </div>

      <div className="border rounded h-[420px] overflow-auto p-3 space-y-2 bg-gray-50">
        {shown.map(e => (
          <div key={e.id} className="text-sm flex gap-2">
            <span>{icon(e.type)}</span>
            <span className="text-gray-500 w-24">{e.time}</span>
            <span>{e.text}</span>
          </div>
        ))}

        {shown.length === 0 && (
          <div className="text-gray-400 text-sm">No events yet</div>
        )}
      </div>

    </div>
  )
}

function icon(t: EventType) {
  if (t === "success") return "🟢"
  if (t === "warning") return "🟡"
  if (t === "error") return "🔴"
  return "🔵"
}

function FilterBtn({a, children, onClick}: any) {
  return (
    <button
      onClick={onClick}
      className={
        "px-3 py-1 text-sm border rounded " +
        (a ? "bg-black text-white" : "")
      }
    >
      {children}
    </button>
  )
}
