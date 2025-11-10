# Danh Thiếp Cá Nhân - React Native với Expo

Ứng dụng hiển thị danh thiếp cá nhân với giao diện card đẹp mắt.

## Tính năng

- Hiển thị ảnh đại diện
- Hiển thị họ tên
- Hiển thị nghề nghiệp
- Hiển thị email và số điện thoại
- Giao diện card với bo góc và đổ bóng

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

hoặc

```bash
yarn install
```

2. Chạy ứng dụng trên Android:
```bash
npm run android
```

hoặc

```bash
yarn android
```

## Cấu trúc dự án

```
Danhthiepcanhan/
├── App.js                 # Component chính
├── components/
│   └── BusinessCard.js   # Component danh thiếp
├── package.json
└── app.json
```

## Tùy chỉnh

Để thay đổi thông tin trên danh thiếp, chỉnh sửa file `components/BusinessCard.js`:

- Thay đổi ảnh đại diện: sửa `uri` trong `Image source`
- Thay đổi họ tên: sửa giá trị của `Text` với style `name`
- Thay đổi nghề nghiệp: sửa giá trị của `Text` với style `job`
- Thay đổi email và số điện thoại: sửa giá trị trong các `contactValue`



