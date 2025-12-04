"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

interface JournalEntry {
  date: string
  content: string
  mood: string
  timestamp: string
}

export default function HistoryPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedEntries = JSON.parse(localStorage.getItem("journal_entries") || "{}")
    const entriesList = Object.values(storedEntries).sort(
      (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    )
    setEntries(entriesList as JournalEntry[])
  }, [])

  const MOOD_EMOJIS: Record<string, string> = {
    Happy: "😊",
    Calm: "😌",
    Stressed: "😰",
    Sad: "😔",
    Excited: "🤩",
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen flex flex-col">
      <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-primary">Daily Journal</h1>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/write" className="text-foreground hover:text-primary transition-colors">
              Write
            </Link>
            <Link
              href="/history"
              className="text-foreground hover:text-primary transition-colors font-semibold text-primary"
            >
              History
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-2 mb-8">
            <h2 className="text-3xl font-semibold text-foreground">Your Entries</h2>
            <p className="text-muted-foreground">
              {entries.length} entry{entries.length !== 1 ? "ies" : ""} found
            </p>
          </div>

          {entries.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">No entries yet. Start journaling today!</p>
              <Link
                href="/write"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Write Your First Entry
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-3">
                {entries.map((entry) => (
                  <button
                    key={entry.date}
                    onClick={() => setSelectedEntry(entry)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      selectedEntry?.date === entry.date
                        ? "bg-primary/10 border-primary"
                        : "bg-card border-border hover:border-primary"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm text-foreground">
                          {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{entry.content.slice(0, 30)}...</p>
                      </div>
                      <span className="text-lg">{MOOD_EMOJIS[entry.mood] || "📝"}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="md:col-span-2">
                {selectedEntry ? (
                  <div className="bg-card border border-border rounded-lg p-6 sm:p-8 space-y-4 sticky top-24">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-semibold text-foreground">
                          {new Date(selectedEntry.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </h3>
                        <div className="flex items-center gap-2 mt-2 text-lg">
                          <span>{MOOD_EMOJIS[selectedEntry.mood] || "📝"}</span>
                          <span className="text-sm text-muted-foreground font-medium">{selectedEntry.mood}</span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-border pt-4">
                      <p className="text-foreground leading-relaxed whitespace-pre-wrap">{selectedEntry.content}</p>
                    </div>
                    <button
                      onClick={() => {
                        const confirmed = window.confirm("Are you sure you want to delete this entry?")
                        if (confirmed) {
                          const storedEntries = JSON.parse(localStorage.getItem("journal_entries") || "{}")
                          delete storedEntries[selectedEntry.date]
                          localStorage.setItem("journal_entries", JSON.stringify(storedEntries))
                          setEntries(entries.filter((e) => e.date !== selectedEntry.date))
                          setSelectedEntry(null)
                        }
                      }}
                      className="text-sm text-destructive hover:text-destructive/80 font-medium transition-colors"
                    >
                      Delete Entry
                    </button>
                  </div>
                ) : (
                  <div className="bg-card border border-border rounded-lg p-8 text-center">
                    <p className="text-muted-foreground">Select an entry to view its details</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
