// TypeScript types for Parking Management System

export interface Vehicle {
  id: string
  licensePlate: string
  vehicleType: 'motorbike' | 'car'
  entryTime: Date
  exitTime?: Date
  duration?: string
  fee?: number
  status: 'parked' | 'out'
  entrySnapshot?: {
    plate: string
    driver: string
  }
  exitSnapshot?: {
    plate: string
    driver: string
  }
}

export interface DashboardStats {
  todayRevenue: number
  todayEntries: number
  todayExits: number
  currentParked: number
  hourlyData: {
    hour: number
    entries: number
    exits: number
  }[]
}

export interface CameraStatus {
  plateCamera: {
    url: string
    fps: number
    online: boolean
  }
  driverCamera: {
    url: string
    fps: number
    online: boolean
  }
}
