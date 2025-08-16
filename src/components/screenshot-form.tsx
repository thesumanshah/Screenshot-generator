"use client"

import * as React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Camera, ExternalLink } from "lucide-react"
import { isValidUrl } from "@/lib/utils"
import { captureScreenshot, isDemoMode, demoScreenshot } from "@/lib/screenshot-api"

const EXAMPLE_URLS = [
  'https://github.com',
  'https://tailwindcss.com',
  'https://nextjs.org',
  'https://react.dev',
  'https://vercel.com'
]

interface ScreenshotFormProps {
  onScreenshotCapture?: (imageUrl: string, url: string) => void
}

export function ScreenshotForm({ onScreenshotCapture }: ScreenshotFormProps) {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [quota, setQuota] = useState<{limit: number, remaining: number, reset: number} | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!url) {
      setError('Please enter a URL')
      return
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL')
      return
    }

    setIsLoading(true)

    try {
      const result = isDemoMode() 
        ? await demoScreenshot(url)
        : await captureScreenshot({ url, fullPage: true })

      if (result.success && result.imageUrl) {
        onScreenshotCapture?.(result.imageUrl, url)
        if (result.quota) {
          setQuota(result.quota)
        }
        setUrl('') // Clear form on success
      } else {
        setError(result.error || 'Failed to capture screenshot')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleExampleClick = (exampleUrl: string) => {
    setUrl(exampleUrl)
    setError('')
  }

  return (
    <Card className="glass border-white/20 animate-slide-up">
      <CardHeader className="text-center">
        <CardTitle className="text-white flex items-center justify-center gap-2">
          <Camera className="h-6 w-6" />
          Generate Screenshot
        </CardTitle>
        {isDemoMode() && (
          <Badge variant="secondary" className="mx-auto bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
            Demo Mode - Add API key for live screenshots
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="url" className="text-sm font-medium text-white/90">
              Website URL
            </label>
            <Input
              id="url"
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:ring-white/50"
              disabled={isLoading}
            />
            {error && (
              <p className="text-sm text-red-300 animate-fade-in">{error}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Capturing Screenshot...
              </>
            ) : (
              <>
                <Camera className="mr-2 h-4 w-4" />
                Generate Screenshot
              </>
            )}
          </Button>
        </form>

        {/* Example URLs */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-white/90">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_URLS.map((exampleUrl) => (
              <button
                key={exampleUrl}
                onClick={() => handleExampleClick(exampleUrl)}
                className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition-all duration-200 flex items-center gap-1"
                disabled={isLoading}
              >
                <ExternalLink className="h-3 w-3" />
                {exampleUrl.replace('https://', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Quota Information */}
        {quota && (
          <div className="text-xs text-white/60 text-center space-y-1">
            <p>API Quota: {quota.remaining}/{quota.limit} remaining</p>
            <p>Resets: {new Date(quota.reset).toLocaleDateString()}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
