import { useState } from 'react'
import './App.css'
import type { CameraStatus } from './types'
import { API_CONFIG, buildStreamUrl } from './config'

function App() {
  const [streamUrl] = useState(() =>
    buildStreamUrl(API_CONFIG.ENDPOINTS.ALPR_STREAM, {
      url: API_CONFIG.CAMERA.DEFAULT_SOURCE,
      vconf: API_CONFIG.CAMERA.VEHICLE_CONFIDENCE,
      pconf: API_CONFIG.CAMERA.PLATE_CONFIDENCE,
      read_plate: API_CONFIG.CAMERA.READ_PLATE
    })
  )

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#000',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <h1 style={{ color: '#fff', marginBottom: '20px' }}>
        ALPR Camera Test
      </h1>

      <div style={{
        width: '100%',
        maxWidth: '1280px',
        backgroundColor: '#1a1a1a',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
      }}>
        <img
          src={streamUrl}
          alt="ALPR Stream"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block'
          }}
        />
      </div>

      <p style={{ color: '#888', marginTop: '20px', fontSize: '14px' }}>
        Backend: {API_CONFIG.BACKEND_URL} | Source: {API_CONFIG.CAMERA.DEFAULT_SOURCE}
      </p>
    </div>
  )
}

export default App
