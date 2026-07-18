# Blog Router App

Blog Router App là ứng dụng quản lý bài viết được xây dựng bằng React, React Router và Context API. Ứng dụng cho phép xem danh sách bài viết, xem chi tiết, tạo mới, chỉnh sửa và xoá bài viết thông qua API.

## Screenshots

### Home

![Home](./src/screenshots/Home.PNG)

### Posts

![Posts](./src/screenshots/Posts.PNG)

### About

![About](./src/screenshots/About.PNG)

### Admin

![Admin](./src/screenshots/Admin.PNG)

---

### Cài Đặt thư viện Bootstrap
```bash
npm install bootstrap
```
## Screenshots sau khi có Bootstrap

không thay đổi cấu truc chỉ cần thêm class (className)

### Home

![Home](./src/screenshots/HomeAddBootstrap.PNG)

### Posts

![Posts](./src/screenshots/BlogAddBootstrap.PNG)

### About

![About](./src/screenshots/AboutAddBootstrap.PNG)

### Admin

![Admin](./src/screenshots/AdminAddBootstrap.PNG)


---

## Features

- Hiển thị trang Home
- Hiển thị danh sách bài viết
- Xem chi tiết bài viết
- Tạo bài viết mới
- Chỉnh sửa bài viết
- Xoá bài viết có xác nhận
- Loading / Error state
- Protected Route cho trang Admin
- Tự động đổi page title
- Scroll lên đầu trang khi chuyển route
- Xử lý trang 404

---

## Tech Stack

- React
- Vite
- React Router DOM
- Context API
- useReducer
- Fetch API
- CSS

---

## API

Project sử dụng mock API:

```text
https://post365-api.onschoolbootcamp.edu.vn/posts
```

Các endpoint chính:

```text
GET    /posts
GET    /posts/:id
POST   /posts
PUT    /posts/:id
DELETE /posts/:id
```

---

## Run Project Locally

### 1. Clone project

```bash
git clone <repository-url>
```

### 2. Di chuyển vào thư mục project

```bash
cd blog-app
```

### 3. Cài đặt dependencies

```bash
npm install
```

### 4. Khởi động development server

```bash
npm run dev
```

### 5. Mở ứng dụng

Mặc định Vite sẽ chạy tại:

```text
http://localhost:5173
```

Nếu cổng `5173` đang được sử dụng, Vite sẽ tự chuyển sang một cổng khác (ví dụ: `http://localhost:5174`).

---

## Build Production

Build project:

```bash
npm run build
```

Chạy thử bản build:

```bash
npm run preview
```

---

## Demo

link Vercel :
```
https://task-lt-10.vercel.app/
```
### ảnh link demo VerCel
![VerCel](./src/screenshots/demo%20Vercel.PNG)