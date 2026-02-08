"use client"

import { useEffect, useState } from "react"

type Mode = "full" | "redacted" | "summary"

const entities = ["NeuroKnowAI", "2026", "$500", "diagnosis"]

export default function UploadBox() {
  const [content, setContent] = useState("")
  const [mode, setMode] = useState<Mode>("full")

  // load saved mode
  useEffect(() => {
    const saved = localStorage.getItem("privacy_mode") as Mode | null
    if (saved) setMode(saved)
  }, [])

  // save mode
  useEffect(() => {
    localStorage.setItem("privacy_mode", mode)
  }, [mode])

  const readText = (f: File) => {
    const reader = new FileReader()
    reader.onload = e => setContent(e.target?.result as string)
    reader.readAsText(f)
  }

  const redact = (text: string) => {
    let t = text
    entities.forEach(e => {
      t = t.replaceAll(e, "[REDACTED]")
    })
    return t
  }

  const summary = (text: string) => {
    const clean = redact(text)
    return clean.slice(0, 120) + "..."
  }

  const displayed =
    mode === "full" ? content :
    mode === "redacted" ? redact(content) :
    summary(content)

  const badge =
    mode === "full" ? "🔓 Full" :
    mode === "redacted" ? "🔒 Redacted" :
    "🛡️ Summary"

  return (
    <div className="mt-6 border-2 border-dashed rounded-lg p-4 max-w-xl">

      <label className="font-medium">Upload a document</label>

      <input
        type="file"
        className="block mt-2 text-sm"
        onChange={e => {
          const f = e.target.files?.[0]
          if (f) readText(f)
        }}
      />

      {/* MODE SWITCH */}
      <div className="mt-3 flex gap-2">
        <button onClick={() => setMode("full")} className="border px-2 py-1 rounded text-sm">
          Full
        </button>
        <button onClick={() => setMode("redacted")} className="border px-2 py-1 rounded text-sm">
          Redacted
        </button>
        <button onClick={() => setMode("summary")} className="border px-2 py-1 rounded text-sm">
          Summary
        </button>
      </div>

      {/* BADGE */}
      <div className="mt-2 text-sm font-medium">
        Mode: {badge}
      </div>

      {/* VIEW */}
      {content && (
        <div className="mt-4 p-3 border rounded bg-gray-50 text-sm whitespace-pre-wrap">
          {displayed}
        </div>
      )}

    </div>
  )
}
