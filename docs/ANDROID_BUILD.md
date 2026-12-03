# Hướng dẫn build & phát hành App Android **Bữa Nhà** (Capacitor)

Ứng dụng Android được đóng gói bằng **Capacitor** từ mã nguồn web React trong `frontend/`, kết nối API trực tiếp về máy chủ Render.

## Thông tin cấu hình chính

- **Application ID / Package Name:** `vn.buanha.app`
- **Tên ứng dụng:** `Bữa Nhà`
- **API Backend mặc định (trên App):** `https://bua-nha-demo-vx8c.onrender.com` (có thể ghi đè khi build bằng biến môi trường `VITE_API_BASE_URL`)
- **Trang Chính sách bảo mật (bắt buộc khi nộp Google Play):** `https://bua-nha-demo-vx8c.onrender.com/privacy`
- **Cơ chế phiên trên App:** Sử dụng CORS + header `X-Session-Token` (tự lưu cục bộ và gửi kèm trên mọi yêu cầu API khi chạy trong WebView native).

## Quy trình cập nhật & đồng bộ sang Android

Mỗi khi chỉnh sửa giao diện hoặc bổ sung ảnh món ăn trong `frontend/src/`:

```powershell
# 1. Build bản production React và sync sang thư mục frontend/android/
npm --prefix frontend run cap:sync

# 2. Mở project Android trong Android Studio
npm --prefix frontend run cap:open:android
```

## Chạy thử trên điện thoại thật / máy ảo

1. Mở `frontend/android` bằng **Android Studio** (đã cài Android SDK).
2. Đợi Gradle sync hoàn tất.
3. Cắm điện thoại Android bật **USB Debugging** (hoặc bật Emulator) và nhấn **Run (Shift + F10)**.

## Đóng gói file `.aab` để đưa lên Google Play Console

1. Trong Android Studio: chọn **Build → Generate Signed Bundle / APK → Android App Bundle (.aab)**.
2. Tạo mới hoặc chọn keystore (lưu giữ file `.jks` và mật khẩu thật cẩn thận, mất keystore sẽ không thể cập nhật app lên Play Store).
3. Chọn build variant **release** để xuất file `app-release.aab`.
4. Truy cập [Google Play Console](https://play.google.com/console), tạo app mới, điền URL Chính sách bảo mật `https://bua-nha-demo-vx8c.onrender.com/privacy`, upload file `.aab` vào **Internal testing** để test trước rồi phát hành **Production**.
