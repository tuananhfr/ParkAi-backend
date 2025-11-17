# 📦 Hướng dẫn Cài đặt - AI Traffic Analysis

## ⚡ Quick Start (TL;DR)

```bash
# 1. Clone project
git clone <your-repo-url>
cd AI-Traffic-Analysis

# 2. Setup Python
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# 3. Install dependencies
pip install -r requirements.txt

# 4. Download model weights (QUAN TRỌNG!)
# Tải weights từ [link Google Drive/release]
# Giải nén vào thư mục weights/

# 5. Setup Frontend
cd webapp/frontend1
npm install

# 6. Run
# Terminal 1: Backend
cd webapp/backend
python main.py

# Terminal 2: Frontend
cd webapp/frontend1
npm run dev

# 7. Open browser
http://localhost:3000
```

---

## 📋 Chi tiết từng bước

### 1️⃣ Clone Project

```bash
git clone <your-repo-url>
cd AI-Traffic-Analysis
```

---

### 2️⃣ Tạo Python Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

Verify:
```bash
python --version  # Should be 3.9-3.12
```

---

### 3️⃣ Cài đặt Python Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Nếu gặp lỗi:**

```bash
# Thử cài từng nhóm
pip install fastapi uvicorn pydantic python-multipart
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install ultralytics paddleocr opencv-python
pip install numpy Pillow matplotlib tqdm
```

**Nếu có GPU NVIDIA:**
```bash
# Thay vì CPU, dùng CUDA (ví dụ CUDA 11.8)
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
```

---

### 4️⃣ Tải Model Weights ⚠️ QUAN TRỌNG!

**Models KHÔNG có trong Git** (bị ignore vì quá nặng ~339MB)

#### Cách 1: Tải từ Release/Google Drive

```bash
# Tạo thư mục weights
mkdir weights
mkdir weights/deepsort

# Tải 3 files sau:
```

| File | Size | Link |
|------|------|------|
| `vehicle_yolov9s_640_30oct2025.pt` | ~50MB | [Link tải] |
| `plate_yolov8n_320_2024.pt` | ~6MB | [Link tải] |
| `deepsort/ckpt.t7` | ~30MB | [Link tải] |

#### Cách 2: Train tự tạo (nếu có dataset)

```bash
# Xem hướng dẫn trong README.md
bash scripts/train_yolov8.sh
```

#### Verify cấu trúc:

```
AI-Traffic-Analysis/
├── weights/
│   ├── vehicle_yolov9s_640_30oct2025.pt  ✅
│   ├── plate_yolov8n_320_2024.pt         ✅
│   └── deepsort/
│       └── ckpt.t7                       ✅
```

---

### 5️⃣ Cài đặt Frontend (Node.js)

#### Yêu cầu:
- Node.js >= 18.0
- npm >= 9.0

```bash
cd webapp/frontend1

# Cài dependencies
npm install

# Tạo file .env (optional)
echo VITE_BACKEND_URL=http://localhost:7867 > .env
echo VITE_VIDEO_SOURCE=0 >> .env
```

---

### 6️⃣ Verify Installation

#### Check Python packages:
```bash
python -c "import torch, cv2, ultralytics, paddleocr, fastapi; print('OK')"
```

#### Check GPU (nếu có):
```bash
python -c "import torch; print(f'CUDA: {torch.cuda.is_available()}')"
```

#### Check weights:
```bash
ls -lh weights/
```

---

### 7️⃣ Chạy Project

#### Option 1: Chạy riêng (Khuyên dùng)

**Terminal 1 - Backend:**
```bash
cd webapp/backend
python main.py
```

Output:
```
INFO:     Uvicorn running on http://0.0.0.0:7867
```

**Terminal 2 - Frontend:**
```bash
cd webapp/frontend1
npm run dev
```

Output:
```
VITE v5.x.x ready in xxx ms
➜ Local: http://localhost:3000
```

**Mở browser:** http://localhost:3000

#### Option 2: Chạy đồng thời (cần concurrently)

```bash
cd webapp/frontend1
npm run dev:all
```

---

### 8️⃣ Cấu hình Camera/Video Source

#### Dùng Webcam (mặc định):
```env
# webapp/frontend1/.env
VITE_VIDEO_SOURCE=0
```

#### Dùng file video:
```env
VITE_VIDEO_SOURCE=D:/videos/traffic.mp4
```

#### Dùng RTSP camera:
```env
VITE_VIDEO_SOURCE=rtsp://192.168.1.100:554/stream
```

---

## 🐛 Troubleshooting

### ❌ "ModuleNotFoundError: No module named 'xxx'"
```bash
pip install xxx
```

### ❌ "Cannot find model weights"
→ Kiểm tra lại thư mục `weights/` có đủ 3 files

### ❌ "Camera not found" / "Failed to read frame"
→ Kiểm tra:
- Windows Settings > Privacy > Camera (bật quyền)
- Đóng apps khác đang dùng camera
- Thử camera index khác: 1, 2

### ❌ "Port already in use"
```bash
# Windows
netstat -ano | findstr :7867
taskkill /F /PID <PID>

# Linux/Mac
lsof -ti:7867 | xargs kill -9
```

### ❌ FPS thấp (<5 FPS)
→ Optimize:
1. Enable GPU nếu có
2. Tắt OCR: `VITE_VIDEO_SOURCE=0&read_plate=false`
3. Giảm quality trong `backend/main.py`

### ❌ "CUDA out of memory"
→ Đổi sang CPU mode:
```python
# backend/main.py
opts = SimpleNamespace(
    device="cpu",  # Thay vì "auto"
    ...
)
```

---

## 📚 Tài liệu bổ sung

- **API Docs:** http://localhost:7867/docs (sau khi chạy backend)
- **README.md** - Overview project
- **Config:** `webapp/frontend1/src/config.ts`

---

## ✅ Checklist trước khi chạy

- [ ] Python 3.9-3.12 đã cài
- [ ] Virtual environment đã activate
- [ ] `pip install -r requirements.txt` thành công
- [ ] Weights đã tải về thư mục `weights/`
- [ ] Node.js >= 18 đã cài
- [ ] `npm install` trong `webapp/frontend1/` thành công
- [ ] Camera có quyền truy cập (Windows Settings)

---

**🎉 Done! Nếu gặp lỗi, xem phần Troubleshooting hoặc tạo Issue trên GitHub.**
