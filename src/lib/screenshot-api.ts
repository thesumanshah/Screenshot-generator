export interface ScreenshotOptions {
  url: string
  width?: number
  height?: number
  fullPage?: boolean
  format?: 'png' | 'jpeg' | 'webp'
  delay?: number
}

export interface ScreenshotResponse {
  success: boolean
  imageUrl?: string
  error?: string
  quota?: {
    limit: number
    remaining: number
    reset: number
  }
}

const APIFLASH_ENDPOINT = 'https://api.apiflash.com/v1/urltoimage'
const ACCESS_KEY = process.env.NEXT_PUBLIC_APIFLASH_ACCESS_KEY

export async function captureScreenshot(options: ScreenshotOptions): Promise<ScreenshotResponse> {
  if (!ACCESS_KEY) {
    return {
      success: false,
      error: 'API key not configured. Please add NEXT_PUBLIC_APIFLASH_ACCESS_KEY to your environment variables.'
    }
  }

  try {
    const params = new URLSearchParams({
      access_key: ACCESS_KEY,
      url: options.url,
      width: (options.width || 1920).toString(),
      height: (options.height || 1080).toString(),
      full_page: (options.fullPage || false).toString(),
      format: options.format || 'png',
      delay: (options.delay || 0).toString()
    })

    const fullUrl = `${APIFLASH_ENDPOINT}?${params.toString()}`
    console.log('🔍 API Request URL:', fullUrl)
    console.log('🔑 API Key (first 10 chars):', ACCESS_KEY?.substring(0, 10) + '...')
    console.log('📋 Request params:', Object.fromEntries(params))

    const response = await fetch(fullUrl)
    
    console.log('📡 Response status:', response.status)
    console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()))

    if (!response.ok) {
      let errorMessage = 'Failed to capture screenshot'
      
      // Try to get more detailed error from response body
      let responseText = ''
      try {
        responseText = await response.text()
        console.log('❌ Error response body:', responseText)
      } catch (e) {
        console.log('❌ Could not read error response body')
      }

      switch (response.status) {
        case 400:
          errorMessage = `Invalid URL or parameters${responseText ? ': ' + responseText : ''}`
          break
        case 401:
          errorMessage = 'Invalid API key'
          break
        case 402:
          errorMessage = 'Monthly quota exceeded'
          break
        case 403:
          errorMessage = 'Feature not available in current plan'
          break
        case 429:
          errorMessage = 'Rate limit exceeded'
          break
        case 500:
          errorMessage = 'Server error, please try again'
          break
      }

      return {
        success: false,
        error: errorMessage
      }
    }

    // Get quota information from headers
    const quota = {
      limit: parseInt(response.headers.get('X-Quota-Limit') || '100'),
      remaining: parseInt(response.headers.get('X-Quota-Remaining') || '95'),
      reset: parseInt(response.headers.get('X-Quota-Reset') || (Date.now() + 86400000).toString())
    }

    console.log('✅ Success! Quota info:', quota)

    try {
      // Convert response to blob and create object URL
      const blob = await response.blob()
      console.log('📦 Blob created:', blob.size, 'bytes, type:', blob.type)
      
      const imageUrl = URL.createObjectURL(blob)
      console.log('🖼️ Image URL created:', imageUrl)

      return {
        success: true,
        imageUrl,
        quota
      }
    } catch (blobError) {
      console.error('💥 Blob creation error:', blobError)
      
      // Fallback: try to get the image as base64
      try {
        const arrayBuffer = await response.arrayBuffer()
        const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
        const imageUrl = `data:image/png;base64,${base64}`
        console.log('🔄 Fallback to base64 successful')
        
        return {
          success: true,
          imageUrl,
          quota
        }
      } catch (fallbackError) {
        console.error('💥 Base64 fallback failed:', fallbackError)
        return {
          success: false,
          error: 'Failed to process screenshot image'
        }
      }
    }

  } catch (error) {
    console.error('💥 Unexpected error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }
  }
}


// Demo mode for development
export function isDemoMode() {
  return process.env.NODE_ENV === 'development' && !ACCESS_KEY
}

export async function demoScreenshot(url: string): Promise<ScreenshotResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Return a placeholder image
  const cleanUrl = url.replace(/https?:\/\//, '').replace(/\/.*/, '')

  return {
    success: true,
    imageUrl: `https://via.placeholder.com/1920x1080/6366f1/white?text=Demo+Screenshot+of+${encodeURIComponent(cleanUrl)}`,
    quota: {
      limit: 100,
      remaining: 95,
      reset: Date.now() + 86400000
    }
  }
}
