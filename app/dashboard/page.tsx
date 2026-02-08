"use client"

import { useState } from "react"
import StatsTab from "./StatsTab"
import PerformanceTab from "./PerformanceTab"
import ActivityTab from "./ActivityTab"

export default function DashboardPage() {
  const [tab, setTab] = useState<"stats" | "performance" | "activity">("stats")

  return (
    <main className="p-8 space-y-6">

      <div>
        <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        <p className="text-gray-600">Document processing analytics</p>
      </div>

      <div className="flex gap-3 border-b pb-2">
        <TabButton active={tab==="stats"} onClick={()=>setTab("stats")}>
          Processing Stats
        </TabButton>

        <TabButton active={tab==="performance"} onClick={()=>setTab("performance")}>
          Model Performance
        </TabButton>

        <TabButton active={tab==="activity"} onClick={()=>setTab("activity")}>
          Activity Feed
        </TabButton>
      </div>

      {tab === "stats" && <StatsTab />}
      {tab === "performance" && <PerformanceTab />}
      {tab === "activity" && <ActivityTab />}

    </main>
  )
}

function TabButton({active, children, onClick}: any) {
  return (
    <button
      onClick={onClick}
      className={
        "px-4 py-2 text-sm rounded-t " +
        (active
          ? "border border-b-white bg-white font-semibold"
          : "text-gray-500 hover:text-black")
      }
    >
      {children}
    </button>
  )
}
