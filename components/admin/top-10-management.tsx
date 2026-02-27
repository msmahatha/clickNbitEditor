"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Search, X, GripVertical, Pin } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const API_BASE = ""

interface Top10ManagementProps {
    token: string
}

interface NewsItem {
    news_id: number
    title: string
    short_description: string
    content_url: string
    updated_at?: string
}

interface ManualEntry {
    rank: number
    news_id: number
    title: string
    short_description: string
    content_url: string
}

export default function Top10Management({ token }: Top10ManagementProps) {
    const [loading, setLoading] = useState(false)
    const [manualSlots, setManualSlots] = useState<{ [key: number]: ManualEntry }>({})
    const [error, setError] = useState("")

    // Search Modal State
    const [showSearch, setShowSearch] = useState(false)
    const [targetRank, setTargetRank] = useState<number | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [searchResults, setSearchResults] = useState<NewsItem[]>([])
    const [recentNews, setRecentNews] = useState<NewsItem[]>([])
    const [searching, setSearching] = useState(false)
    const [loadingRecent, setLoadingRecent] = useState(false)

    const slots = Array.from({ length: 10 }, (_, i) => i + 1)

    useEffect(() => {
        fetchManualSlots()
    }, [token])

    useEffect(() => {
        if (showSearch) {
            fetchRecentNews()
        }
    }, [showSearch])

    const fetchManualSlots = async () => {
        setLoading(true)
        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            const data = await res.json()
            if (data.success) {
                const map: { [key: number]: ManualEntry } = {}
                data.data.forEach((item: any) => {
                    map[item.rank] = item
                })
                setManualSlots(map)
            }
        } catch (err) {
            setError("Failed to load top 10 configuration")
        } finally {
            setLoading(false)
        }
    }

    const fetchRecentNews = async () => {
        setLoadingRecent(true)
        try {
            const res = await fetch(`${API_BASE}/api/news?limit=1000`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            const data = await res.json()
            if (data.success) {
                setRecentNews(data.data)
            }
        } catch (err) {
            console.error("Failed to load recent news", err)
        } finally {
            setLoadingRecent(false)
        }
    }

    const handleSearch = async (query: string) => {
        setSearchQuery(query)
        if (query.length < 2) {
            setSearchResults([])
            return
        }

        setSearching(true)
        try {
            const res = await fetch(`${API_BASE}/api/news/search-news?q=${encodeURIComponent(query)}&limit=100`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            const data = await res.json()
            if (data.success) {
                setSearchResults(data.data)
            }
        } catch (err) {
            console.error("Search failed", err)
        } finally {
            setSearching(false)
        }
    }

    const assignSlot = async (news: NewsItem) => {
        if (!targetRank) return

        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ rank: targetRank, news_id: news.news_id })
            })

            if (res.ok) {
                setManualSlots(prev => ({
                    ...prev,
                    [targetRank]: {
                        rank: targetRank,
                        news_id: news.news_id,
                        title: news.title,
                        short_description: news.short_description,
                        content_url: news.content_url
                    }
                }))
                closeSearch()
            } else {
                setError("Failed to update slot")
            }
        } catch (err) {
            setError("Failed to update slot")
        }
    }

    const clearSlot = async (rank: number) => {
        try {
            const res = await fetch(`${API_BASE}/api/news/manual-top10/${rank}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            })

            if (res.ok) {
                setManualSlots(prev => {
                    const next = { ...prev }
                    delete next[rank]
                    return next
                })
            }
        } catch (err) {
            setError("Failed to clear slot")
        }
    }

    const openSearch = (rank: number) => {
        setTargetRank(rank)
        setShowSearch(true)
        setSearchQuery("")
        setSearchResults([])
    }

    const closeSearch = () => {
        setShowSearch(false)
        setTargetRank(null)
    }

    // Determine which list to show
    const displayList = searchQuery.length >= 2 ? searchResults : recentNews
    const isListLoading = searchQuery.length >= 2 ? searching : loadingRecent

    return (
        <div className="space-y-6">
            {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slots.map(rank => {
                    const entry = manualSlots[rank]
                    return (
                        <Card key={rank} className={`border-2 ${entry ? 'border-primary/20 bg-primary/5' : 'border-dashed'}`}>
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500">
                                    {rank}
                                </div>

                                <div className="flex-grow min-w-0">
                                    {entry ? (
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <Badge variant="default" className="text-[10px] h-5">PINNED</Badge>
                                                <h4 className="font-medium truncate text-sm">{entry.title}</h4>
                                            </div>
                                            <p className="text-xs text-muted-foreground truncate">{entry.short_description}</p>
                                        </div>
                                    ) : (
                                        <div className="text-muted-foreground text-sm italic">
                                            Auto-filled by algorithm
                                        </div>
                                    )}
                                </div>

                                <div className="flex-shrink-0 flex gap-1">
                                    {entry ? (
                                        <>
                                            <Button variant="outline" size="sm" onClick={() => openSearch(rank)}>
                                                Change
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => clearSlot(rank)} className="text-destructive hover:text-destructive/80">
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </>
                                    ) : (
                                        <Button variant="outline" size="sm" onClick={() => openSearch(rank)}>
                                            <Pin className="h-3 w-3 mr-2" />
                                            Select Story
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* Search Modal Overlay */}
            {showSearch && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <Card className="w-full max-w-md shadow-lg animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-center">
                                <CardTitle>Select Article for Rank #{targetRank}</CardTitle>
                                <Button variant="ghost" size="icon" onClick={closeSearch}><X className="h-4 w-4" /></Button>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 overflow-hidden flex flex-col">
                            <div className="relative mb-4 flex-shrink-0">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search articles..."
                                    className="pl-9"
                                    value={searchQuery}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="overflow-y-auto space-y-2 flex-1 pr-1">
                                {isListLoading && <div className="text-center py-4"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></div>}

                                {!isListLoading && displayList.length === 0 && (
                                    <p className="text-center text-muted-foreground py-4">
                                        {searchQuery.length >= 2 ? "No results found." : "No recent news found."}
                                    </p>
                                )}

                                {!isListLoading && displayList.map((news, index) => (
                                    <div
                                        key={`${news.news_id}-${index}`}
                                        className="flex items-center gap-3 p-2 hover:bg-slate-100 rounded cursor-pointer border transition-colors"
                                        onClick={() => assignSlot(news)}
                                    >
                                        <img
                                            src={news.content_url}
                                            className="w-12 h-12 object-cover rounded bg-slate-200 flex-shrink-0"
                                            alt=""
                                        />
                                        <div className="overflow-hidden">
                                            <p className="font-medium text-sm truncate">{news.title}</p>
                                            <p className="text-xs text-muted-foreground truncate">{news.short_description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
