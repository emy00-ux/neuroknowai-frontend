"use client"

type Entity = {
  text: string
  type: string
}

type Props = {
  result: {
    document_id: string
    confidence_score: number
    entities: Entity[]
  } | null
  onReset: () => void
}

export default function ResultsPanel({ result, onReset }: Props) {
  if (!result) return null

  function download() {
    const blob = new Blob(
      [JSON.stringify(result, null, 2)],
      { type: "application/json" }
    )

    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = result!.document_id + ".json"

    a.click()
  }

  return (
    <div className="border rounded p-4 space-y-3 bg-green-50">

      <div className="font-semibold">
        ✅ Processing completed
      </div>

      <div className="text-sm">
        Confidence score: {(result.confidence_score * 100).toFixed(1)}%
      </div>

      <div>
        <div className="text-sm font-medium mb-1">
          Extracted entities
        </div>

        <div className="space-y-1 text-sm">
          {result.entities.map((e, i) => (
            <div key={i} className="border rounded px-2 py-1 bg-white">
              {e.type} — {e.text}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          onClick={download}
          className="px-3 py-1 border rounded text-sm"
        >
          Download JSON
        </button>

        <button
          onClick={onReset}
          className="px-3 py-1 border rounded text-sm"
        >
          Process another
        </button>
      </div>

    </div>
  )
}
