"use client"

import * as React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, RotateCcw, ExternalLink, Copy, Check } from "lucide-react"
import { downloadBlob } from "@/lib/utils"

interface ScreenshotResultProps {
  imageUrl?: string
  originalUrl?: string
  onReset?: () => void
}

export function ScreenshotResult({ imageUrl, originalUrl, onReset }: ScreenshotResultProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!imageUrl) return null

  const handleDownload = async () => {
    if (!imageUrl) return

    setIsDownloading(true)
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const filename = `screenshot-${new Date().getTime()}.png`
      downloadBlob(blob, filename)
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopyLink = async () => {
    if (!imageUrl) return

    try {
      await navigator.clipboard.writeText(imageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  const handleOpenOriginal = () => {
    if (originalUrl) {
      window.open(originalUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <Card className="glass border-border animate-bounce-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-foreground flex items-center gap-2">
            Screenshot Preview
          </CardTitle>
          <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
            Ready
          </Badge>
        </div>
        {originalUrl && (
          <p className="text-sm text-muted-foreground truncate">
            {originalUrl}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Screenshot Image */}
        <div className="relative rounded-lg overflow-hidden bg-accent/10 border border-border">
          <img
            src={imageUrl}
            alt="Website Screenshot"
            className="w-full h-auto max-h-96 object-contain"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
          >
            <Download className="mr-2 h-4 w-4" />
            {isDownloading ? 'Downloading...' : 'Download PNG'}
          </Button>

          <Button
            onClick={handleCopyLink}
            variant="outline"
            className="border-border text-foreground hover:bg-accent transition-all duration-200"
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copy Link
              </>
            )}
          </Button>

          {originalUrl && (
            <Button
              onClick={handleOpenOriginal}
              variant="outline"
              className="border-border text-foreground hover:bg-accent transition-all duration-200"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Visit Site
            </Button>
          )}

          <Button
            onClick={onReset}
            variant="outline"
            className="border-border text-foreground hover:bg-accent transition-all duration-200"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            New Screenshot
          </Button>
        </div>

        {/* Metadata */}
        <div className="flex justify-between text-xs text-muted-foreground border-t border-border pt-4">
          <span>Format: PNG</span>
          <span>Generated: {new Date().toLocaleTimeString()}</span>
          <span>Quality: High</span>
        </div>
      </CardContent>
    </Card>
  )
}
