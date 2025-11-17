import { useState, useEffect } from 'react'
import type { Vehicle } from '../types'

interface VehicleInfoProps {
  vehicle: Vehicle | null
  onVehicleEntry: (vehicle: Vehicle) => void
  onVehicleExit: (vehicle: Vehicle) => void
  onVehicleChange: (vehicle: Vehicle | null) => void
}

const MOTORBIKE_FEE_PER_HOUR = 5000
const CAR_FEE_PER_HOUR = 10000

export default function VehicleInfo({ vehicle, onVehicleEntry, onVehicleExit, onVehicleChange }: VehicleInfoProps) {
  const [licensePlate, setLicensePlate] = useState('')
  const [vehicleType, setVehicleType] = useState<'motorbike' | 'car'>('motorbike')
  const [duration, setDuration] = useState('')
  const [fee, setFee] = useState(0)

  // Calculate duration and fee
  useEffect(() => {
    if (vehicle?.entryTime) {
      const interval = setInterval(() => {
        const now = new Date()
        const diff = now.getTime() - vehicle.entryTime.getTime()
        const hours = Math.floor(diff / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((diff % (1000 * 60)) / 1000)

        setDuration(`${hours}h ${minutes}m ${seconds}s`)

        // Calculate fee
        const totalHours = Math.ceil(diff / (1000 * 60 * 60))
        const feePerHour = vehicleType === 'motorbike' ? MOTORBIKE_FEE_PER_HOUR : CAR_FEE_PER_HOUR
        setFee(totalHours * feePerHour)
      }, 1000)

      return () => clearInterval(interval)
    } else {
      setDuration('')
      setFee(0)
    }
  }, [vehicle, vehicleType])

  const handleVehicleEntry = () => {
    if (!licensePlate) {
      alert('Vui lòng nhập biển số xe!')
      return
    }

    const newVehicle: Vehicle = {
      id: Date.now().toString(),
      licensePlate,
      vehicleType,
      entryTime: new Date(),
      status: 'parked',
      entrySnapshot: {
        plate: `/api/alpr_stream?url=0&vconf=0.6&pconf=0.25&read_plate=true&t=${Date.now()}`,
        driver: '' // No driver camera
      }
    }

    onVehicleEntry(newVehicle)
  }

  const handleVehicleExit = () => {
    if (!vehicle) return

    const exitVehicle: Vehicle = {
      ...vehicle,
      exitTime: new Date(),
      duration,
      fee,
      status: 'out',
      exitSnapshot: {
        plate: `/api/alpr_stream?url=0&vconf=0.6&pconf=0.25&read_plate=true&t=${Date.now()}`,
        driver: '' // No driver camera
      }
    }

    if (window.confirm(`Xác nhận cho xe ${vehicle.licensePlate} ra bãi?\nPhí gửi xe: ${formatCurrency(fee)}`)) {
      onVehicleExit(exitVehicle)
      handleReset()
    }
  }

  const handleReset = () => {
    setLicensePlate('')
    setVehicleType('motorbike')
    setDuration('')
    setFee(0)
    onVehicleChange(null)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }

  // Auto-fill license plate from AI (mock)
  useEffect(() => {
    // TODO: Fetch from AI OCR API
    // For now, keep manual input
  }, [])

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-success text-white py-3">
        <h5 className="mb-0 fw-bold">
          <i className="bi bi-clipboard-check me-2"></i>
          THÔNG TIN XE
        </h5>
      </div>
      <div className="card-body p-4">
        {/* License Plate */}
        <div className="mb-3">
          <label className="form-label fw-bold">
            <i className="bi bi-signpost me-2"></i>
            Biển số xe
          </label>
          <div className="input-group input-group-lg">
            <input
              type="text"
              className="form-control text-uppercase fw-bold"
              placeholder="Nhập biển số..."
              value={licensePlate}
              onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
              disabled={vehicle?.status === 'parked'}
              style={{ fontSize: '1.5rem', letterSpacing: '2px' }}
            />
            <button
              className="btn btn-outline-primary"
              type="button"
              title="Tự động nhận diện"
            >
              <i className="bi bi-robot"></i>
            </button>
          </div>
        </div>

        {/* Vehicle Type */}
        <div className="mb-3">
          <label className="form-label fw-bold">
            <i className="bi bi-bicycle me-2"></i>
            Loại xe
          </label>
          <div className="btn-group w-100" role="group">
            <input
              type="radio"
              className="btn-check"
              id="motorbike"
              checked={vehicleType === 'motorbike'}
              onChange={() => setVehicleType('motorbike')}
              disabled={vehicle?.status === 'parked'}
            />
            <label className="btn btn-outline-primary btn-lg" htmlFor="motorbike">
              <i className="bi bi-bicycle me-2"></i>
              Xe máy
            </label>

            <input
              type="radio"
              className="btn-check"
              id="car"
              checked={vehicleType === 'car'}
              onChange={() => setVehicleType('car')}
              disabled={vehicle?.status === 'parked'}
            />
            <label className="btn btn-outline-primary btn-lg" htmlFor="car">
              <i className="bi bi-car-front me-2"></i>
              Ô tô
            </label>
          </div>
        </div>

        {/* Entry Time */}
        {vehicle?.entryTime && (
          <div className="mb-3">
            <label className="form-label fw-bold text-success">
              <i className="bi bi-clock-history me-2"></i>
              Thời gian vào
            </label>
            <input
              type="text"
              className="form-control form-control-lg fw-bold"
              value={vehicle.entryTime.toLocaleString('vi-VN')}
              readOnly
            />
          </div>
        )}

        {/* Duration & Fee */}
        {vehicle?.status === 'parked' && (
          <>
            <div className="mb-3">
              <label className="form-label fw-bold text-info">
                <i className="bi bi-hourglass-split me-2"></i>
                Thời lượng gửi
              </label>
              <input
                type="text"
                className="form-control form-control-lg fw-bold text-center text-info"
                value={duration}
                readOnly
                style={{ fontSize: '1.5rem' }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold text-warning">
                <i className="bi bi-cash-coin me-2"></i>
                Giá vé
              </label>
              <input
                type="text"
                className="form-control form-control-lg fw-bold text-center text-warning"
                value={formatCurrency(fee)}
                readOnly
                style={{ fontSize: '1.8rem' }}
              />
            </div>
          </>
        )}

        {/* Status */}
        <div className="mb-4">
          <label className="form-label fw-bold">Trạng thái</label>
          <div>
            {vehicle?.status === 'parked' ? (
              <span className="badge bg-warning text-dark fs-6 px-3 py-2">
                <i className="bi bi-p-circle-fill me-2"></i>
                Đang gửi xe
              </span>
            ) : (
              <span className="badge bg-secondary fs-6 px-3 py-2">
                <i className="bi bi-dash-circle me-2"></i>
                Chưa có xe
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-grid gap-2">
          {!vehicle || vehicle.status !== 'parked' ? (
            <button
              className="btn btn-success btn-lg fw-bold"
              onClick={handleVehicleEntry}
              disabled={!licensePlate}
            >
              <i className="bi bi-arrow-down-circle-fill me-2"></i>
              XÁC NHẬN XE VÀO
            </button>
          ) : (
            <>
              <button
                className="btn btn-danger btn-lg fw-bold"
                onClick={handleVehicleExit}
              >
                <i className="bi bi-arrow-up-circle-fill me-2"></i>
                XÁC NHẬN XE RA
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={handleReset}
              >
                <i className="bi bi-x-circle me-2"></i>
                Hủy bỏ
              </button>
            </>
          )}
        </div>

        {/* Fee Info */}
        <div className="mt-3 p-3 bg-light rounded">
          <p className="small text-muted mb-1">
            <i className="bi bi-info-circle me-1"></i>
            Bảng giá:
          </p>
          <p className="small mb-0">
            • Xe máy: {formatCurrency(MOTORBIKE_FEE_PER_HOUR)}/giờ<br />
            • Ô tô: {formatCurrency(CAR_FEE_PER_HOUR)}/giờ
          </p>
        </div>
      </div>
    </div>
  )
}
