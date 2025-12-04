"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type Mood = "Happy" | "Calm" | "Stressed" | "Sad" | "Excited"

const MOOD_EMOJIS: Record<Mood, string> = {
  Happy: "😊",
  Calm: "😌",
  Stressed: "😰",
  Sad: "😔",
  Excited: "🤩",
}

export default function WritePage() {
  const router = useRouter()
  const [content, setContent] = useState("")
  const [mood, setMood] = useState<Mood>("Calm")
  const [isSaving, setIsSaving] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSave = () => {
    if (!content.trim()) {
      alert("Please write something before saving")
      return
    }

    setIsSaving(true)

    const today = new Date().toISOString().split("T")[0]
    const entries = JSON.parse(localStorage.getItem("journal_entries") || "{}")

    entries[today] = {
      date: today,
      content: content.trim(),
      mood: mood,
      timestamp: new Date().toISOString(),
    }

    localStorage.setItem("journal_entries", JSON.stringify(entries))

    setTimeout(() => {
      setIsSaving(false)
      setContent("")
      alert("Entry saved! 💝")
      router.push("/history")
    }, 500)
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
            <Link
              href="/write"
              className="text-foreground hover:text-primary transition-colors font-semibold text-primary"
            >
              Write
            </Link>
            <Link href="/history" className="text-foreground hover:text-primary transition-colors">
              History
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold text-foreground">Today's Entry</h2>
            <p className="text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">How are you feeling?</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value as Mood)}
              className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            >
              {Object.entries(MOOD_EMOJIS).map(([moodName, emoji]) => (
                <option key={moodName} value={moodName}>
                  {emoji} {moodName}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">Your thoughts</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your thoughts, feelings, and reflections here..."
              className="w-full h-64 sm:h-80 bg-card border border-border rounded-lg px-4 sm:px-6 py-4 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none transition-all"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Link
              href="/history"
              className="px-6 py-3 rounded-lg font-medium text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </Link>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 hover:scale-105"
            >
              {isSaving ? "Saving..." : "Save Entry"}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
