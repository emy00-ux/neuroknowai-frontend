"use client"

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

const sectorData = [
  { name: "Healthcare", value: 40, color: "#3b82f6" },
  { name: "Legal", value: 30, color: "#10b981" },
  { name: "Finance", value: 20, color: "#f59e0b" },
  { name: "Other", value: 10, color: "#a855f7" },
]

const statusData = [
  { name: "Completed", value: 85, color: "#10b981" },
  { name: "In Progress", value: 10, color: "#f59e0b" },
  { name: "Failed", value: 5, color: "#ef4444" },
]

const trendData = [
  { day: "Mon", time: 8.2 },
  { day: "Tue", time: 7.9 },
  { day: "Wed", time: 8.5 },
  { day: "Thu", time: 7.4 },
  { day: "Fri", time: 8.1 },
  { day: "Sat", time: 6.9 },
  { day: "Sun", time: 7.2 },
]

export default function StatsTab() {
  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card label="Total documents" value="12,847" />
        <Card label="Completed" value="10,920" />
        <Card label="In Progress" value="1,285" />
        <Card label="Failed" value="642" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="border rounded p-4">
          <h3 className="font-semibold mb-3">Documents by sector</h3>
          <div className="w-full h-[260px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={sectorData} dataKey="value">
                  {sectorData.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border rounded p-4">
          <h3 className="font-semibold mb-3">Processing status</h3>
          <div className="w-full h-[260px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={statusData} dataKey="value" innerRadius={60}>
                  {statusData.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="border rounded p-4">
        <h3 className="font-semibold mb-3">
          Average processing time (seconds)
        </h3>

        <div className="w-full h-[260px]">
          <ResponsiveContainer>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="time" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  )
}

function Card({label, value}: any) {
  return (
    <div className="border rounded p-4">
      <div className="text-gray-500 text-sm">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}
