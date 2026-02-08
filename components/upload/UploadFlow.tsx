"use client"

import { useState } from "react"
import { uploadDocuments, checkStatus, getResults } from "@/lib/mockApi"
import Toast from "@/components/ui/Toast"

type Props = {
  onTextReady: (text: string) => void
  onResultReady: (result: any) => void
}

const allowedTypes = [
  "application/pdf",
  "text/plain",
  "image/png",
  "image/jpeg",
  "text/markdown"
]

export default function UploadFlow({
  onTextReady,
  onResultReady
}: Props) {

  const [files, setFiles] = useState<File[]>([])
  const [progress, setProgress] = useState(0)
  const [status, setStatus] =
    useState<"idle" | "uploading" | "processing" | "completed" | "failed">("idle")
  const [error, setError] = useState("")
  const [sector, setSector] = useState("healthcare")

  const [toast, setToast] = useState<null | {
    msg: string
    type: "success" | "error"
  }>(null)

  function validate(list: FileList) {
    const arr = Array.from(list)

    if (arr.length > 5) {
      setError("Maximum 5 files allowed")
      return []
    }

    for (const f of arr) {
      if (!allowedTypes.includes(f.type)) {
        setError("Unsupported file type")
        return []
      }

      if (f.size > 10 * 1024 * 1024) {
        setError("File too large (>10MB)")
        return []
      }
    }

    setError("")
    return arr
  }

  function onSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return
    setFiles(validate(e.target.files))
  }

  function wait(ms: number) {
    return new Promise(res => setTimeout(res, ms))
  }

  async function start() {
    if (!files.length) return

    setError("")
    setProgress(0)
    setStatus("uploading")

    // ---------- upload with retry ----------
    let uploaded = false
    let attempts = 0

    while (!uploaded && attempts < 3) {
      try {
        attempts++
        await uploadDocuments(files)
        uploaded = true
      } catch {
        if (attempts >= 3) {
          setError("Upload failed after 3 attempts")
          setStatus("failed")
          setToast({ msg: "Upload failed", type: "error" })
          setTimeout(() => setToast(null), 3000)
          return
        }
      }
    }

    // ---------- processing ----------
    setStatus("processing")

    let p = 0
    let tries = 0

    try {
      while (p < 100 && tries < 40) {
        const s = await checkStatus()
        p = s.progress
        setProgress(p)
        await wait(300)
        tries++
      }
    } catch {
      setError("Processing error")
      setStatus("failed")
      setToast({ msg: "Processing error", type: "error" })
      setTimeout(() => setToast(null), 3000)
      return
    }

    const result = await getResults()

    const fakeText = `
Sector: ${sector}

Invoice #A-8821
Customer: John Doe
Amount: $1200
Date: 15/03/2026
Status: Paid
`

    onTextReady(fakeText)
    onResultReady(result)

    setStatus("completed")

    setToast({ msg: "Processing completed", type: "success" })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="border rounded p-4 space-y-4">

      <h3 className="font-semibold">Upload Documents</h3>

      <select
        value={sector}
        onChange={e => setSector(e.target.value)}
        className="border rounded px-2 py-1 text-sm"
      >
        <option value="healthcare">Healthcare</option>
        <option value="legal">Legal</option>
        <option value="finance">Finance</option>
      </select>

      <input
        type="file"
        multiple
        onChange={onSelect}
        className="text-sm"
      />

      {files.map(f => (
        <div key={f.name} className="text-sm">
          {f.name} — {(f.size / 1024).toFixed(1)} KB
        </div>
      ))}

      {status === "processing" && (
        <div className="w-full bg-gray-200 h-3 rounded">
          <div
            className="bg-blue-500 h-3 rounded transition-all"
            style={{ width: progress + "%" }}
          />
        </div>
      )}

      {status === "uploading" && (
        <div className="text-sm text-gray-500">
          Uploading…
        </div>
      )}

      {error && (
        <div className="text-red-600 text-sm">
          {error}
        </div>
      )}

      <button
        onClick={start}
        disabled={!files.length || status === "processing"}
        className="px-4 py-2 bg-black text-white rounded text-sm disabled:opacity-50"
      >
        {status === "processing" ? "Processing…" : "Start Upload"}
      </button>

      {toast && (
        <Toast message={toast.msg} type={toast.type} />
      )}

    </div>
  )
}
