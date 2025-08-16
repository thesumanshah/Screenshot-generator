
"use client"

import * as React from "react"
import { useState } from "react"
import { ScreenshotForm } from '@/components/screenshot-form'
import { ScreenshotResult } from '@/components/screenshot-result'
import { ScreenshotHistory } from '@/components/screenshot-history'
import { ThemeToggle } from '@/components/theme-toggle'

export default function Home() {
  const [currentScreenshot, setCurrentScreenshot] = useState<{
    imageUrl: string
    url: string
  } | null>(null)

  const handleScreenshotCapture = (imageUrl: string, url: string) => {
    setCurrentScreenshot({ imageUrl, url })
  }

  const handleReset = () => {
    setCurrentScreenshot(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 dark:from-purple-900 dark:via-blue-900 dark:to-indigo-900">
      {/* Background Pattern */}
      <div className="fixed inset-0 bg-grid-white/[0.02] bg-center" />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-white font-semibold">ScreenCapture</h1>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 pb-20">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Website Screenshot
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Generator
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Capture high-quality screenshots of any website instantly with our modern, fast, and reliable API service.
          </p>
        </div>

        {/* Screenshot Form */}
        <div className="max-w-2xl mx-auto mb-8">
          <ScreenshotForm onScreenshotCapture={handleScreenshotCapture} />
        </div>

        {/* Screenshot Result */}
        {currentScreenshot && (
          <div className="max-w-4xl mx-auto mb-8">
            <ScreenshotResult 
              imageUrl={currentScreenshot.imageUrl}
              originalUrl={currentScreenshot.url}
              onReset={handleReset}
            />
          </div>
        )}

        {/* Screenshot History */}
        <div className="max-w-6xl mx-auto">
          <ScreenshotHistory newScreenshot={currentScreenshot} />
        </div>
      </main>
    </div>
  )
}
