# 🍎 Hệ thống Bảo hành Sản phẩm Apple

Ứng dụng quản lý bảo hành sản phẩm điện tử Apple được xây dựng trên MERN Stack.

## 🚀 Tính năng
- Tra cứu bảo hành theo IMEI / Serial Number
- Tra cứu bảo hành theo mã đơn hàng
- Xem thời hạn bảo hành
- Gửi yêu cầu bảo hành
- Theo dõi trạng thái xử lý
- Xem lịch sử bảo hành
- API mở CORS cho phép domain khác gọi (microservices-ready)

## 🛠 Tech Stack
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React, Vite, TailwindCSS v3
- **Database**: MongoDB (local hoặc Atlas)

## 📦 Cài đặt

```bash
# Cài tất cả dependencies
npm run install:all

# Cấu hình môi trường
cp backend/.env.example backend/.env
# Chỉnh sửa backend/.env với MongoDB URI của bạn

# Seed dữ liệu mẫu
npm run seed

# Chạy development
npm run dev
```

## 🌐 Endpoints
- Frontend: http://localhost:5173
- Backend API: http://localhost:5001/api

## 📡 API Endpoints

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/warranty/lookup?q=<imei_or_order>` | Tra cứu theo IMEI/Serial hoặc đơn hàng |
| GET | `/api/warranty/:id` | Chi tiết bảo hành |
| GET | `/api/warranty/history/:imei` | Lịch sử bảo hành |
| POST | `/api/warranty/request` | Gửi yêu cầu bảo hành |
| GET | `/api/warranty/request/:id` | Theo dõi yêu cầu |
| PATCH | `/api/warranty/request/:id/status` | Cập nhật trạng thái (admin) |
