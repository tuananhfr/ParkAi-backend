import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import type { DashboardStats } from '../types'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface DashboardProps {
  stats: DashboardStats
}

export default function Dashboard({ stats }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount)
  }

  // Bar chart data - Hourly entries/exits
  const barChartData = {
    labels: stats.hourlyData.map(d => `${d.hour}h`),
    datasets: [
      {
        label: 'Xe vào',
        data: stats.hourlyData.map(d => d.entries),
        backgroundColor: 'rgba(25, 135, 84, 0.8)',
        borderColor: 'rgb(25, 135, 84)',
        borderWidth: 1
      },
      {
        label: 'Xe ra',
        data: stats.hourlyData.map(d => d.exits),
        backgroundColor: 'rgba(220, 53, 69, 0.8)',
        borderColor: 'rgb(220, 53, 69)',
        borderWidth: 1
      }
    ]
  }

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: {
            size: 14,
            weight: 'bold' as const
          }
        }
      },
      title: {
        display: true,
        text: 'Lượt xe vào/ra theo giờ',
        font: {
          size: 16,
          weight: 'bold' as const
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  }

  // Doughnut chart data - Entry/Exit ratio
  const doughnutChartData = {
    labels: ['Xe vào', 'Xe ra'],
    datasets: [
      {
        data: [stats.todayEntries, stats.todayExits],
        backgroundColor: [
          'rgba(25, 135, 84, 0.8)',
          'rgba(220, 53, 69, 0.8)'
        ],
        borderColor: [
          'rgb(25, 135, 84)',
          'rgb(220, 53, 69)'
        ],
        borderWidth: 2
      }
    ]
  }

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          font: {
            size: 14,
            weight: 'bold' as const
          }
        }
      },
      title: {
        display: true,
        text: 'Tỷ lệ xe vào/ra hôm nay',
        font: {
          size: 16,
          weight: 'bold' as const
        }
      }
    }
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white py-3">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">
            <i className="bi bi-speedometer2 me-2"></i>
            THỐNG KÊ BÃI XE
          </h5>
          <span className="badge bg-white text-primary">
            {currentTime.toLocaleTimeString('vi-VN')}
          </span>
        </div>
      </div>
      <div className="card-body p-4">
        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3 col-6">
            <div className="stat-card card bg-success text-white shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-cash-stack fs-1 mb-2"></i>
                <h6 className="text-uppercase small mb-1">Doanh thu hôm nay</h6>
                <h4 className="mb-0 fw-bold">{formatCurrency(stats.todayRevenue)}</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="stat-card card bg-primary text-white shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-arrow-down-circle-fill fs-1 mb-2"></i>
                <h6 className="text-uppercase small mb-1">Lượt vào hôm nay</h6>
                <h4 className="mb-0 fw-bold">{stats.todayEntries}</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="stat-card card bg-danger text-white shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-arrow-up-circle-fill fs-1 mb-2"></i>
                <h6 className="text-uppercase small mb-1">Lượt ra hôm nay</h6>
                <h4 className="mb-0 fw-bold">{stats.todayExits}</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="stat-card card bg-warning text-dark shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-p-circle-fill fs-1 mb-2"></i>
                <h6 className="text-uppercase small mb-1">Đang gửi trong bãi</h6>
                <h4 className="mb-0 fw-bold">{stats.currentParked}</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="row g-3">
          <div className="col-md-8">
            <div className="chart-container" style={{ height: '300px' }}>
              <Bar data={barChartData} options={barChartOptions} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="chart-container" style={{ height: '300px' }}>
              <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
