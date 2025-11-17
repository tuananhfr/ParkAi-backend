import { useState, useEffect } from 'react'
import type { CameraStatus } from '../types'

interface CameraProps {
  cameraStatus: CameraStatus
}

export default function Camera({ cameraStatus }: CameraProps) {
  const [plateStreamUrl, setPlateStreamUrl] = useState('')
  const [driverStreamUrl, setDriverStreamUrl] = useState('')
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    // Set stream URL once - MJPEG stream will continuously provide frames
    // No need to refresh with timestamp - that breaks the stream!
    setPlateStreamUrl(cameraStatus.plateCamera.url)
    setDriverStreamUrl(cameraStatus.driverCamera.url)
    setLastUpdate(new Date())
  }, [cameraStatus])

  const handleRefresh = (camera: 'plate' | 'driver') => {
    const timestamp = new Date().getTime()
    if (camera === 'plate') {
      setPlateStreamUrl(`${cameraStatus.plateCamera.url}&t=${timestamp}`)
    } else {
      setDriverStreamUrl(`${cameraStatus.driverCamera.url}&t=${timestamp}`)
    }
    setLastUpdate(new Date())
  }

  const handleSnapshot = (camera: 'plate' | 'driver') => {
    const url = camera === 'plate' ? plateStreamUrl : driverStreamUrl
    const link = document.createElement('a')
    link.href = url
    link.download = `snapshot_${camera}_${Date.now()}.jpg`
    link.click()
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-info text-white py-3">
        <h5 className="mb-0 fw-bold">
          <i className="bi bi-camera-video me-2"></i>
          CAMERA GIÁM SÁT
        </h5>
      </div>
      <div className="card-body p-3">
        {/* Plate Camera */}
        <div className="camera-feed-container mb-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="mb-0 fw-bold">
              <i className="bi bi-123 me-2"></i>
              Camera Biển Số (AI Detection)
            </h6>
            <div className="d-flex gap-2 align-items-center">
              <span className="badge bg-dark">
                <i className="bi bi-speedometer me-1"></i>
                {cameraStatus.plateCamera.fps} FPS
              </span>
              <span className={`badge ${cameraStatus.plateCamera.online ? 'bg-success' : 'bg-danger'}`}>
                <i className={`bi ${cameraStatus.plateCamera.online ? 'bi-circle-fill' : 'bi-x-circle-fill'} me-1`}></i>
                {cameraStatus.plateCamera.online ? 'ONLINE' : 'OFFLINE'}
              </span>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => handleRefresh('plate')}
                title="Refresh"
              >
                <i className="bi bi-arrow-clockwise"></i>
              </button>
              <button
                className="btn btn-sm btn-outline-success"
                onClick={() => handleSnapshot('plate')}
                title="Chụp ảnh"
              >
                <i className="bi bi-camera"></i>
              </button>
            </div>
          </div>
          <div className="camera-frame rounded overflow-hidden shadow-sm">
            {cameraStatus.plateCamera.online ? (
              <img
                src={plateStreamUrl}
                alt="Plate Camera Stream"
                className="w-100"
                style={{ display: 'block' }}
              />
            ) : (
              <div className="d-flex align-items-center justify-content-center bg-dark text-white" style={{ minHeight: '300px' }}>
                <div className="text-center">
                  <i className="bi bi-camera-video-off fs-1 mb-3"></i>
                  <p className="mb-0">Camera không khả dụng</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Driver Camera - HIDDEN to avoid camera conflict */}
        {/* Uncomment below if you have a second camera */}
        {/*
        <div className="camera-feed-container">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="mb-0 fw-bold">
              <i className="bi bi-person me-2"></i>
              Camera Người Điều Khiển
            </h6>
          </div>
          <div className="camera-frame rounded overflow-hidden shadow-sm">
            <img src={driverStreamUrl} alt="Driver Camera Stream" className="w-100" />
          </div>
        </div>
        */}

        {/* Last Update Time */}
        <div className="text-center mt-3">
          <small className="text-muted">
            <i className="bi bi-clock me-1"></i>
            Cập nhật lúc: {lastUpdate.toLocaleTimeString('vi-VN')}
          </small>
        </div>
      </div>
    </div>
  )
}
