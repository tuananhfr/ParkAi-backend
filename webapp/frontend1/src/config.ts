// API Configuration
export const API_CONFIG = {
  // Backend URL - use direct connection for low latency streaming
  BACKEND_URL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:7867',

  // Camera/Video settings
  CAMERA: {
    // Source options:
    // - '0', '1', '2': Webcam index
    // - 'path/to/video.mp4': Video file path
    // - 'rtsp://...': RTSP stream URL
    DEFAULT_SOURCE: import.meta.env.VITE_VIDEO_SOURCE || '0',
    VEHICLE_CONFIDENCE: 0.6,
    PLATE_CONFIDENCE: 0.25,
    READ_PLATE: true,
  },

  // Streaming endpoints
  ENDPOINTS: {
    ALPR_STREAM: '/api/alpr_stream',
    VIDEO_STREAM: '/api/video',
    STATS: '/api/stats',
  }
}

// Helper to build stream URL
export function buildStreamUrl(
  endpoint: string,
  params: Record<string, string | number | boolean>
): string {
  const url = new URL(endpoint, API_CONFIG.BACKEND_URL)
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value))
  })
  return url.toString()
}
