"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { History, Download, ExternalLink, Trash2 } from "lucide-react"
import { formatTimestamp, downloadBlob } from "@/lib/utils"

interface ScreenshotHistoryItem {
  id: string
  url: string
  imageUrl: string
  timestamp: number
  format: string
}

interface ScreenshotHistoryProps {
  newScreenshot?: {
    url: string
    imageUrl: string
  } | null
}

export function ScreenshotHistory({ newScreenshot }: ScreenshotHistoryProps) {
  const [history, setHistory] = useState<ScreenshotHistoryItem[]>([])

  // Load history from sessionStorage on component mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('screenshot-history')
      if (stored) {
        setHistory(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Failed to load history:', error)
    }
  }, [])

  // Add new screenshot to history
  useEffect(() => {
    if (newScreenshot) {
      const newItem: ScreenshotHistoryItem = {
        id: Date.now().toString(),
        url: newScreenshot.url,
        imageUrl: newScreenshot.imageUrl,
        timestamp: Date.now(),
        format: 'PNG'
      }

      setHistory(prev => {
        const updated = [newItem, ...prev.slice(0, 4)] // Keep only 5 items
        try {
          sessionStorage.setItem('screenshot-history', JSON.stringify(updated))
        } catch (error) {
          console.error('Failed to save history:', error)
        }
        return updated
      })
    }
  }, [newScreenshot])

  const handleDownload = async (item: ScreenshotHistoryItem) => {
    try {
      const response = await fetch(item.imageUrl)
      const blob = await response.blob()
      const filename = `screenshot-${item.id}.png`
      downloadBlob(blob, filename)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleOpenUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleRemove = (id: string) => {
    setHistory(prev => {
      const updated = prev.filter(item => item.id !== id)
      try {
        sessionStorage.setItem('screenshot-history', JSON.stringify(updated))
      } catch (error) {
        console.error('Failed to save history:', error)
      }
      return updated
    })
  }

  const clearHistory = () => {
    setHistory([])
    try {
      sessionStorage.removeItem('screenshot-history')
    } catch (error) {
      console.error('Failed to clear history:', error)
    }
  }

  if (history.length === 0) {
    return (
      <Card className="glass border-white/20 animate-fade-in">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <History className="h-5 w-5" />
            Recent Screenshots
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <History className="h-12 w-12 text-white/30 mx-auto mb-4" />
            <p className="text-white/60">
              No screenshots yet. Generate your first screenshot above!
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass border-white/20 animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <History className="h-5 w-5" />
            Recent Screenshots
            <Badge variant="secondary" className="ml-2 bg-blue-500/20 text-blue-300 border-blue-500/30">
              {history.length}
            </Badge>
          </CardTitle>
          <Button
            onClick={clearHistory}
            variant="ghost"
            size="sm"
            className="text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {history.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-200 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Thumbnail */}
              <div className="flex-shrink-0">
                <img
                  src={item.imageUrl}
                  alt={`Screenshot of ${item.url}`}
                  className="w-16 h-10 object-cover rounded border border-white/10"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">
                  {item.url.replace(/^https?:\/\//, '')}
                </p>
                <p className="text-white/60 text-sm">
                  {formatTimestamp(item.timestamp)} • {item.format}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  onClick={() => handleDownload(item)}
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-green-400 hover:bg-white/10 transition-all duration-200"
                  title="Download"
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => handleOpenUrl(item.url)}
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-blue-400 hover:bg-white/10 transition-all duration-200"
                  title="Visit Site"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => handleRemove(item.id)}
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-red-400 hover:bg-white/10 transition-all duration-200"
                  title="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
