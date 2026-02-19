"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

// const API_BASE = "https://api.clicknbit.in"
const API_BASE = ""

interface NewsType {
  type_id: number
  name: string
  description: string
}

interface AdFormat {
  format_id: number
  name: string
  description: string
}

interface SettingsManagementProps {
  token: string
}

export default function SettingsManagement({ token }: SettingsManagementProps) {
  const [newsTypes, setNewsTypes] = useState<NewsType[]>([])
  const [adFormats, setAdFormats] = useState<AdFormat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [newNewsType, setNewNewsType] = useState({ name: "", description: "" })
  const [newAdFormat, setNewAdFormat] = useState({ name: "", description: "" })
  const [creatingNewsType, setCreatingNewsType] = useState(false)
  const [creatingAdFormat, setCreatingAdFormat] = useState(false)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true)
        const [typesRes, formatsRes] = await Promise.all([
          fetch(`${API_BASE}/api/news-types`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/api/ad-formats`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])

        const typesData = await typesRes.json()
        const formatsData = await formatsRes.json()

        setNewsTypes(Array.isArray(typesData) ? typesData : typesData.data || [])
        setAdFormats(Array.isArray(formatsData) ? formatsData : formatsData.data || [])
      } catch (err) {
        setError("Failed to load settings")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [token])

  const handleCreateNewsType = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setCreatingNewsType(true)

    try {
      const response = await fetch(`${API_BASE}/api/news-types`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newNewsType),
      })

      if (!response.ok) throw new Error("Failed to create news type")

      const data = await response.json()
      setNewsTypes([...newsTypes, data])
      setNewNewsType({ name: "", description: "" })
      setSuccess("News type created successfully")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setCreatingNewsType(false)
    }
  }

  const handleCreateAdFormat = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setCreatingAdFormat(true)

    try {
      const response = await fetch(`${API_BASE}/api/ad-formats`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newAdFormat),
      })

      if (!response.ok) throw new Error("Failed to create ad format")

      const data = await response.json()
      setAdFormats([...adFormats, data])
      setNewAdFormat({ name: "", description: "" })
      setSuccess("Ad format created successfully")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setCreatingAdFormat(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
          <AlertDescription className="text-green-800 dark:text-green-200">{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* News Types */}
        <Card>
          <CardHeader>
            <CardTitle>News Types</CardTitle>
            <CardDescription>Total: {newsTypes.length}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {newsTypes.map((type) => (
                <div key={type.type_id} className="border rounded-lg p-3 bg-muted/50">
                  <p className="font-medium text-sm">{type.name}</p>
                  <p className="text-xs text-muted-foreground">{type.description}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleCreateNewsType} className="space-y-3 pt-4 border-t">
              <h4 className="font-medium text-sm">Add New News Type</h4>
              <Input
                placeholder="Type name"
                value={newNewsType.name}
                onChange={(e) => setNewNewsType({ ...newNewsType, name: e.target.value })}
                required
              />
              <Input
                placeholder="Description"
                value={newNewsType.description}
                onChange={(e) => setNewNewsType({ ...newNewsType, description: e.target.value })}
              />
              <Button type="submit" disabled={creatingNewsType} className="w-full">
                {creatingNewsType ? "Creating..." : "Add News Type"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Ad Formats */}
        <Card>
          <CardHeader>
            <CardTitle>Ad Formats</CardTitle>
            <CardDescription>Total: {adFormats.length}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {adFormats.map((format) => (
                <div key={format.format_id} className="border rounded-lg p-3 bg-muted/50">
                  <p className="font-medium text-sm">{format.name}</p>
                  <p className="text-xs text-muted-foreground">{format.description}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleCreateAdFormat} className="space-y-3 pt-4 border-t">
              <h4 className="font-medium text-sm">Add New Ad Format</h4>
              <Input
                placeholder="Format name"
                value={newAdFormat.name}
                onChange={(e) => setNewAdFormat({ ...newAdFormat, name: e.target.value })}
                required
              />
              <Input
                placeholder="Description"
                value={newAdFormat.description}
                onChange={(e) => setNewAdFormat({ ...newAdFormat, description: e.target.value })}
              />
              <Button type="submit" disabled={creatingAdFormat} className="w-full">
                {creatingAdFormat ? "Creating..." : "Add Ad Format"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
