// ===== CONFIG - CHỈNH TRỰC TIẾP Ở ĐÂY =====
const CONFIG = {
  // API Base URL
  API_BASE: 'http://localhost:7867',

  // Camera source (0, 1, 2 hoặc rtsp://...)
  CAMERA_URL: '0',

  // Stream settings
  STREAM_MODE: 'alpr',  // 'alpr' hoặc 'preview'

  // Detection parameters
  VEHICLE_CONFIDENCE: 0.6,
  PLATE_CONFIDENCE: 0.25,
  READ_PLATE: true,

  // Auto start stream on load
  AUTO_START: true,

  // Update interval for stats (ms)
  STATS_UPDATE_INTERVAL: 1000
};

// ===== MAIN CODE =====
let statsInterval = null;

// Build stream URL
function getStreamURL() {
  const params = new URLSearchParams({
    url: CONFIG.CAMERA_URL,
    vconf: CONFIG.VEHICLE_CONFIDENCE,
    pconf: CONFIG.PLATE_CONFIDENCE,
    read_plate: CONFIG.READ_PLATE
  });

  if (CONFIG.STREAM_MODE === 'alpr') {
    return `${CONFIG.API_BASE}/api/alpr_stream?${params}`;
  } else {
    return `${CONFIG.API_BASE}/api/video?url=${CONFIG.CAMERA_URL}`;
  }
}

// Start stream
function startStream() {
  const streamElement = document.getElementById('stream');
  streamElement.src = getStreamURL();

  console.log('🎥 Stream started:', getStreamURL());

  // Update status
  updateStatus('live');

  // Start stats updates
  startStatsUpdates();
}

// Stop stream
function stopStream() {
  const streamElement = document.getElementById('stream');
  streamElement.src = '';

  console.log('⏹️ Stream stopped');

  updateStatus('stopped');

  if (statsInterval) {
    clearInterval(statsInterval);
    statsInterval = null;
  }
}

// Update status badge
function updateStatus(status) {
  const statusElement = document.getElementById('status');
  const statusText = statusElement.querySelector('.status-text');
  const statusDot = statusElement.querySelector('.status-dot');

  if (status === 'live') {
    statusText.textContent = 'Live';
    statusElement.style.background = 'rgba(16, 185, 129, 0.15)';
    statusElement.style.borderColor = 'rgba(16, 185, 129, 0.3)';
    statusDot.style.background = '#10b981';
  } else {
    statusText.textContent = 'Stopped';
    statusElement.style.background = 'rgba(239, 68, 68, 0.15)';
    statusElement.style.borderColor = 'rgba(239, 68, 68, 0.3)';
    statusDot.style.background = '#ef4444';
  }
}

// Update timestamp
function updateTimestamp() {
  const now = new Date();
  const formatted = now.toLocaleString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  document.getElementById('timestamp').textContent = formatted;
}

// Start stats updates
function startStatsUpdates() {
  // Update timestamp every second
  updateTimestamp();

  statsInterval = setInterval(() => {
    updateTimestamp();

    // Fetch real stats from backend API (including FPS)
    fetchStats();
  }, CONFIG.STATS_UPDATE_INTERVAL);
}

// Fetch stats from backend
async function fetchStats() {
  try {
    const response = await fetch(`${CONFIG.API_BASE}/api/stats`);
    if (!response.ok) {
      console.warn('Stats API returned error:', response.status);
      return;
    }

    const data = await response.json();

    // Update all stats with real data from backend
    document.getElementById('vehicle-count').textContent = data.vehicles || 0;
    document.getElementById('plate-count').textContent = data.plates || 0;
    document.getElementById('fps').textContent = data.fps || 0;
  } catch (error) {
    console.error('Failed to fetch stats:', error);
  }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // F11 or F - Toggle fullscreen
  if (e.key === 'F11' || e.key === 'f') {
    e.preventDefault();
    toggleFullscreen();
  }

  // Space - Pause/Resume
  if (e.key === ' ') {
    e.preventDefault();
    const stream = document.getElementById('stream');
    if (stream.src) {
      stopStream();
    } else {
      startStream();
    }
  }

  // R - Restart stream
  if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    console.log('🔄 Restarting stream...');
    stopStream();
    setTimeout(() => startStream(), 500);
  }
});

// Toggle fullscreen
function toggleFullscreen() {
  const container = document.querySelector('.app-container');
  container.classList.toggle('fullscreen');

  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      console.log('Fullscreen error:', err);
    });
  } else {
    document.exitFullscreen();
  }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 TonAI Traffic Surveillance initialized');
  console.log('⚙️  Config:', CONFIG);
  console.log('');
  console.log('⌨️  Keyboard shortcuts:');
  console.log('   F11 / F - Fullscreen');
  console.log('   Space - Pause/Resume');
  console.log('   R - Restart stream');

  if (CONFIG.AUTO_START) {
    startStream();
  }
});

// Handle errors
window.addEventListener('error', (e) => {
  console.error('❌ Error:', e.message);
});

// Handle stream image errors
document.getElementById('stream').addEventListener('error', (e) => {
  console.error('❌ Stream error');
  updateStatus('error');
});

// Handle stream load
document.getElementById('stream').addEventListener('load', () => {
  console.log('✅ Stream loaded');
});
