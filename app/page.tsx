"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const MOTIVATIONAL_QUOTES = [
  "The best time to start journaling was yesterday. The second best time is now.",
  "Your journal is a safe place for your thoughts and dreams.",
  "Write to express, not to impress.",
  "Every entry is a step toward self-discovery.",
  "Your story matters. Write it down.",
  "Journaling is the practice of being present with yourself.",
  "What you write today shapes your tomorrow.",
  "Be honest, be vulnerable, be you.",
]

export default function Home() {
  const [quote, setQuote] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
    setQuote(randomQuote)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen flex flex-col">
      <nav className="bg-card border-b border-border shadow-sm">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-primary">Daily Journal</h1>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/write" className="text-foreground hover:text-primary transition-colors">
              Write
            </Link>
            <Link href="/history" className="text-foreground hover:text-primary transition-colors">
              History
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-24">
        <div className="max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">Daily Journal</h2>
            <p className="text-secondary text-lg font-light">
              Capture your thoughts, track your mood, and discover yourself through writing
            </p>
          </div>

          {/* Quote card with soft styling */}
          <div className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-2xl p-8 border border-border">
            <blockquote className="text-lg italic text-muted-foreground leading-relaxed">"{quote}"</blockquote>
          </div>

          <Link
            href="/write"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Start Journaling
          </Link>
        </div>
      </div>

      <footer className="bg-card border-t border-border py-6 text-center text-sm text-muted-foreground">
        <p>Your thoughts, your space, your journey.</p>
      </footer>
    </main>
  )
}
