"use client"

import { useEffect, useMemo, useState } from "react"
import { mockEntities } from "@/lib/mockEntities"

type Props = {
  text: string
}

type Mode = "full" | "redacted" | "summary"
type EntityType = "PERSON" | "DATE" | "AMOUNT" | "TERM"

export default function DocumentViewer({ text }: Props) {

  const [mode, setMode] = useState<Mode>("full")
  const [zoom, setZoom] = useState(1)
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<any>(null)

  const [visible, setVisible] = useState<Record<EntityType, boolean>>({
    PERSON: true,
    DATE: true,
    AMOUNT: true,
    TERM: true,
  })

  // -------- persist privacy --------

  useEffect(() => {
    const saved = localStorage.getItem("privacy_mode") as Mode | null
    if (saved) setMode(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem("privacy_mode", mode)
  }, [mode])

  // -------- keyboard shortcuts --------

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey && e.key === "+") setZoom(z => z + 0.1)
      if (e.ctrlKey && e.key === "-") setZoom(z => Math.max(0.5, z - 0.1))
      if (e.key === "ArrowUp") window.scrollBy(0, -120)
      if (e.key === "ArrowDown") window.scrollBy(0, 120)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // -------- privacy transforms --------

  const baseText = useMemo(() => {
    if (!text) return ""

    if (mode === "summary")
      return text.split("\n").slice(0, 5).join("\n")

    if (mode === "redacted") {
      return text
        .replace(/[A-Z][a-z]+\s[A-Z][a-z]+/g, "[REDACTED]")
        .replace(/\$\d+[,\d]*/g, "[AMOUNT]")
        .replace(/\d{2}\/\d{2}\/\d{4}/g, "[DATE]")
    }

    return text
  }, [text, mode])

  // -------- highlighting --------

  const highlighted = useMemo(() => {
    let out = baseText

    mockEntities.forEach(e => {
      if (!visible[e.type as EntityType]) return
      out = out.replaceAll(
        e.text,
        `@@${e.type}::${e.text}@@`
      )
    })

    if (search) {
      out = out.replaceAll(
        new RegExp(search, "gi"),
        m => `@@SEARCH::${m}@@`
      )
    }

    return out.split(/(@@.*?@@)/g)
  }, [baseText, visible, search])

  function color(t: string) {
    if (t === "PERSON") return "bg-blue-200"
    if (t === "DATE") return "bg-green-200"
    if (t === "AMOUNT") return "bg-orange-200"
    if (t === "TERM") return "bg-purple-200"
    if (t === "SEARCH") return "bg-yellow-200"
    return ""
  }

  if (!text) {
    return <div className="border rounded p-4 text-gray-500">No document loaded</div>
  }

  const badge =
    mode === "full" ? "🔓 Full" :
    mode === "redacted" ? "🔒 Redacted" :
    "🛡️ Summary"

  // -------- render --------

  return (
    <div className="border rounded p-4 space-y-4">

      {/* controls */}
      <div className="flex flex-wrap gap-2">

        <button onClick={()=>setMode("full")} className="btn">Full</button>
        <button onClick={()=>setMode("redacted")} className="btn">Redacted</button>
        <button onClick={()=>setMode("summary")} className="btn">Summary</button>

        <button onClick={()=>setZoom(z=>z+0.1)} className="btn">Zoom +</button>
        <button onClick={()=>setZoom(z=>z-0.1)} className="btn">Zoom -</button>

        <input
          placeholder="Search"
          value={search}
          onChange={e=>setSearch(e.target.value)}
          className="border px-2 py-1 text-sm rounded"
        />

      </div>

      <div className="text-sm font-medium">
        Mode: {badge}
      </div>

      {/* filters */}
      <div className="flex gap-2">
        {(Object.keys(visible) as EntityType[]).map(t => (
          <button
            key={t}
            onClick={() => setVisible(v => ({...v, [t]: !v[t]}))}
            className="px-2 py-1 text-xs bg-black text-white rounded"
          >
            {t}
          </button>
        ))}
      </div>

      {/* content */}
      <div
        className="whitespace-pre-wrap text-sm border rounded p-3 max-h-[520px] overflow-auto"
        style={{ fontSize: `${zoom}rem` }}
      >
        {highlighted.map((chunk, i) => {

          const m = chunk.match(/^@@(.*?)::(.*?)@@$/)
          if (!m) return chunk

          const [, type, value] = m

          return (
            <span
              key={i}
              className={`px-1 rounded cursor-pointer ${color(type)}`}
              title={`${type} • confidence ${(Math.random()*0.1+0.9).toFixed(2)}`}
              onClick={() => setSelected({ type, value })}
            >
              {value}
            </span>
          )
        })}
      </div>

      {/* sidebar */}
      {selected && (
        <div className="border rounded p-3 bg-gray-50 text-sm">
          <div className="font-semibold mb-1">Entity details</div>
          <div>Type: {selected.type}</div>
          <div>Text: {selected.value}</div>
          <button
            onClick={()=>setSelected(null)}
            className="mt-2 text-xs underline"
          >
            Close
          </button>
        </div>
      )}

    </div>
  )
}
