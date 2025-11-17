import { useState } from 'react'
import type { Vehicle } from '../types'

interface SnapshotsProps {
  vehicle: Vehicle | null
}

export default function Snapshots({ vehicle }: SnapshotsProps) {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const [compareMode, setCompareMode] = useState(false)

  const handleImageClick = (imageUrl: string) => {
    setZoomedImage(imageUrl)
  }

  const closeModal = () => {
    setZoomedImage(null)
  }

  return (
    <>
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-warning text-dark py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-bold">
              <i className="bi bi-images me-2"></i>
              HÌNH CHỤP
            </h5>
            {vehicle?.entrySnapshot && vehicle?.exitSnapshot && (
              <button
                className={`btn btn-sm ${compareMode ? 'btn-dark' : 'btn-outline-dark'}`}
                onClick={() => setCompareMode(!compareMode)}
              >
                <i className="bi bi-arrow-left-right me-1"></i>
                So sánh
              </button>
            )}
          </div>
        </div>
        <div className="card-body p-3">
          {!vehicle ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-image fs-1 mb-3 d-block"></i>
              <p className="mb-0">Chưa có hình ảnh</p>
            </div>
          ) : (
            <div className="row g-3">
              {/* Entry Snapshots */}
              {vehicle.entrySnapshot && (
                <div className={compareMode ? 'col-md-6' : 'col-12'}>
                  <h6 className="text-success fw-bold mb-3">
                    <i className="bi bi-arrow-down-circle me-2"></i>
                    Ảnh lúc vào
                    {vehicle.entryTime && (
                      <small className="text-muted ms-2">
                        ({vehicle.entryTime.toLocaleString('vi-VN')})
                      </small>
                    )}
                  </h6>

                  {/* Plate Image */}
                  <div className="snapshot-container mb-3">
                    <label className="small text-muted mb-1">Biển số xe:</label>
                    <img
                      src={vehicle.entrySnapshot.plate}
                      alt="Entry Plate"
                      className="img-fluid rounded border shadow-sm cursor-pointer"
                      onClick={() => handleImageClick(vehicle.entrySnapshot!.plate)}
                      style={{ cursor: 'pointer', width: '100%' }}
                    />
                  </div>

                  {/* Driver Image - Hidden if not available */}
                  {vehicle.entrySnapshot.driver && (
                    <div className="snapshot-container">
                      <label className="small text-muted mb-1">Người lái:</label>
                      <img
                        src={vehicle.entrySnapshot.driver}
                        alt="Entry Driver"
                        className="img-fluid rounded border shadow-sm cursor-pointer"
                        onClick={() => handleImageClick(vehicle.entrySnapshot!.driver)}
                        style={{ cursor: 'pointer', width: '100%' }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Exit Snapshots */}
              {vehicle.exitSnapshot && (
                <div className={compareMode ? 'col-md-6' : 'col-12'}>
                  <h6 className="text-danger fw-bold mb-3">
                    <i className="bi bi-arrow-up-circle me-2"></i>
                    Ảnh lúc ra
                    {vehicle.exitTime && (
                      <small className="text-muted ms-2">
                        ({vehicle.exitTime.toLocaleString('vi-VN')})
                      </small>
                    )}
                  </h6>

                  {/* Plate Image */}
                  <div className="snapshot-container mb-3">
                    <label className="small text-muted mb-1">Biển số xe:</label>
                    <img
                      src={vehicle.exitSnapshot.plate}
                      alt="Exit Plate"
                      className="img-fluid rounded border shadow-sm cursor-pointer"
                      onClick={() => handleImageClick(vehicle.exitSnapshot!.plate)}
                      style={{ cursor: 'pointer', width: '100%' }}
                    />
                  </div>

                  {/* Driver Image - Hidden if not available */}
                  {vehicle.exitSnapshot.driver && (
                    <div className="snapshot-container">
                      <label className="small text-muted mb-1">Người lái:</label>
                      <img
                        src={vehicle.exitSnapshot.driver}
                        alt="Exit Driver"
                        className="img-fluid rounded border shadow-sm cursor-pointer"
                        onClick={() => handleImageClick(vehicle.exitSnapshot!.driver)}
                        style={{ cursor: 'pointer', width: '100%' }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* No Exit Snapshots Yet */}
              {vehicle.entrySnapshot && !vehicle.exitSnapshot && !compareMode && (
                <div className="col-12">
                  <div className="alert alert-info">
                    <i className="bi bi-info-circle me-2"></i>
                    Ảnh lúc ra sẽ được chụp khi xác nhận xe ra bãi
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedImage && (
        <>
          <div
            className="modal show d-block"
            tabIndex={-1}
            onClick={closeModal}
            style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
          >
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content bg-transparent border-0">
                <div className="modal-body p-0">
                  <button
                    type="button"
                    className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                    onClick={closeModal}
                    style={{ zIndex: 1 }}
                  ></button>
                  <img
                    src={zoomedImage}
                    alt="Zoomed"
                    className="img-fluid w-100 rounded"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show"></div>
        </>
      )}
    </>
  )
}
