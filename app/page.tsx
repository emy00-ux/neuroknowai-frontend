"use client"

import { useState } from "react"
import UploadFlow from "@/components/upload/UploadFlow"
import DocumentViewer from "@/components/DocumentViewer"
import ResultsPanel from "@/components/upload/ResultsPanel"
import { sampleDocs } from "@/lib/sampleDocs"

export default function Page() {
  const [docText, setDocText] = useState("")
  const [result, setResult] = useState<any>(null)

  return (
    <main className="p-8 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Smart Document Viewer</h1>
        <p className="text-gray-600">
          Upload a document and explore extracted content
        </p>
      </div>

      {/* Upload flow – Problem 3 */}
      <UploadFlow
        onTextReady={setDocText}
        onResultReady={setResult}
      />

      {/* Sample documents – Problem 1 */}
      <div className="border rounded p-4 space-y-3">
        <h3 className="font-semibold">Sample documents</h3>

        <p className="text-sm text-gray-500">
          Quick demo files to test the viewer without uploading
        </p>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => {
              setDocText(sampleDocs.healthcare)
              setResult(null)
            }}
            className="px-3 py-1 border rounded text-sm"
          >
            Healthcare sample
          </button>

          <button
            onClick={() => {
              setDocText(sampleDocs.legal)
              setResult(null)
            }}
            className="px-3 py-1 border rounded text-sm"
          >
            Legal sample
          </button>

          <button
            onClick={() => {
              setDocText(sampleDocs.finance)
              setResult(null)
            }}
            className="px-3 py-1 border rounded text-sm"
          >
            Finance sample
          </button>

          <button
            onClick={() => {
              setDocText("")
              setResult(null)
            }}
            className="px-3 py-1 border rounded text-sm text-gray-500"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Viewer */}
      <DocumentViewer text={docText} />

      {/* Results panel – Problem 3 */}
      {result && (
        <ResultsPanel
          result={result}
          onReset={() => {
            setResult(null)
            setDocText("")
          }}
        />
      )}

    </main>
  )
}
