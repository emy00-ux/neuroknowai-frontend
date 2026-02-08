"use client"

import { useMemo, useState } from "react"

const data = [
  { type: "Person", precision: 96, recall: 94, f1: 95, count: 8234 },
  { type: "Date", precision: 98, recall: 97, f1: 97.5, count: 15678 },
  { type: "Amount", precision: 93, recall: 91, f1: 92, count: 4567 },
  { type: "Medical Term", precision: 89, recall: 87, f1: 88, count: 3456 },
]

type Col = "type" | "precision" | "recall" | "f1" | "count"

export default function PerformanceTab() {
  const [q, setQ] = useState("")
  const [sortCol, setSortCol] = useState<Col>("f1")
  const [asc, setAsc] = useState(false)

  const rows = useMemo(() => {
    let r = data.filter(d =>
      d.type.toLowerCase().includes(q.toLowerCase())
    )

    r = [...r].sort((a: any, b: any) => {
      const v = a[sortCol] - b[sortCol]
      return asc ? v : -v
    })

    return r
  }, [q, sortCol, asc])

  function setSort(c: Col) {
    if (c === sortCol) setAsc(!asc)
    else {
      setSortCol(c)
      setAsc(false)
    }
  }

  function color(v: number) {
    if (v >= 90) return "text-green-600"
    if (v >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  function exportCSV() {
    const header = "type,precision,recall,f1,count\n"
    const body = rows
      .map(r => `${r.type},${r.precision},${r.recall},${r.f1},${r.count}`)
      .join("\n")

    const blob = new Blob([header + body], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "performance.csv"
    a.click()
  }

  return (
    <div className="space-y-4">

      <div className="flex gap-3 items-center">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search entity type"
          className="border rounded px-3 py-1 text-sm"
        />

        <button
          onClick={exportCSV}
          className="px-3 py-1 border rounded text-sm"
        >
          Export CSV
        </button>
      </div>

      <div className="border rounded overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <Th onClick={()=>setSort("type")}>Entity</Th>
              <Th onClick={()=>setSort("precision")}>Precision</Th>
              <Th onClick={()=>setSort("recall")}>Recall</Th>
              <Th onClick={()=>setSort("f1")}>F1</Th>
              <Th onClick={()=>setSort("count")}>Count</Th>
            </tr>
          </thead>

          <tbody>
            {rows.map(r => (
              <tr key={r.type} className="border-t">
                <td className="p-2">{r.type}</td>
                <td className={"p-2 " + color(r.precision)}>{r.precision}%</td>
                <td className={"p-2 " + color(r.recall)}>{r.recall}%</td>
                <td className={"p-2 " + color(r.f1)}>{r.f1}%</td>
                <td className="p-2">{r.count.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

function Th({children, onClick}: any) {
  return (
    <th
      onClick={onClick}
      className="p-2 text-left cursor-pointer hover:underline"
    >
      {children}
    </th>
  )
}
