# Ứng dụng Tính Điểm Trung Bình

Ứng dụng React Native với Expo để tính điểm trung bình 3 môn: Toán, Lý, Hóa.

## Yêu cầu

- Node.js (phiên bản 14 trở lên)
- Expo CLI (sẽ được cài đặt tự động)
- Expo Go app trên điện thoại (Android hoặc iOS)

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Cài đặt Expo CLI (nếu chưa có):
```bash
npm install -g expo-cli
```

## Chạy ứng dụng với Expo Go

### Cách 1: Quét QR Code (Khuyến nghị)

1. Khởi động Expo:
```bash
npm start
```
hoặc
```bash
expo start
```

2. Cài đặt Expo Go trên điện thoại:
   - Android: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

3. Quét QR code hiển thị trên terminal hoặc trình duyệt bằng:
   - Android: Expo Go app (mở app và chọn "Scan QR code")
   - iOS: Camera app (sẽ tự động mở Expo Go)

### Cách 2: Kết nối cùng mạng WiFi

1. Đảm bảo điện thoại và máy tính cùng mạng WiFi
2. Chạy `npm start`
3. Mở Expo Go app và chọn project từ danh sách

### Cách 3: Tunnel mode (nếu khác mạng WiFi)

1. Chạy với tunnel:
```bash
expo start --tunnel
```

2. Quét QR code bằng Expo Go app

## Chức năng

- Nhập điểm 3 môn: Toán, Lý, Hóa
- Tính điểm trung bình khi nhấn nút "Tính Điểm"
- Hiển thị kết quả điểm trung bình với 2 chữ số thập phân

## Cấu trúc dự án

- `App.js`: Component chính chứa giao diện và logic tính điểm
- `index.js`: File entry point sử dụng Expo
- `app.json`: Cấu hình Expo
- `package.json`: Dependencies và scripts

