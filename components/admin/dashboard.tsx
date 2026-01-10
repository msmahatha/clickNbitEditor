"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import NewsManagement from "./news-management"
import AdvertisementsManagement from "./advertisements-management"
import SettingsManagement from "./settings-management"
import DashboardOverview from "./dashboard-overview"

type TabType = "overview" | "news" | "ads" | "settings"

interface DashboardProps {
  token: string
  onLogout: () => void
}

export default function AdminDashboard({ token, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview")

  const tabs: { id: TabType; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "news", label: "News" },
    { id: "ads", label: "Advertisements" },
    { id: "settings", label: "Settings" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">News Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Manage your news and advertisements</p>
          </div>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "overview" && <DashboardOverview token={token} />}
        {activeTab === "news" && <NewsManagement token={token} />}
        {activeTab === "ads" && <AdvertisementsManagement token={token} />}
        {activeTab === "settings" && <SettingsManagement token={token} />}
      </main>
    </div>
  )
}
