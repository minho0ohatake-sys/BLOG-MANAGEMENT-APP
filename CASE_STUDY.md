# CASE STUDY – Blog Router App

---

# 1. Bài toán

Mục tiêu của dự án là xây dựng một ứng dụng Blog Single Page Application (SPA) bằng React. Người dùng có thể xem danh sách bài viết, xem chi tiết, tạo mới, chỉnh sửa và xoá bài viết thông qua REST API.

Bên cạnh các chức năng CRUD cơ bản, dự án còn tập trung vào việc tổ chức cấu trúc ứng dụng theo hướng dễ mở rộng bằng React Router, Context API và Custom Hooks.

---

# 2. Giải pháp tổng thể

Ứng dụng được xây dựng theo kiến trúc SPA sử dụng React Router để điều hướng giữa các trang mà không cần tải lại trình duyệt.

Toàn bộ dữ liệu bài viết được quản lý tập trung trong BlogContext sử dụng useReducer. Các trang chỉ gọi các hàm như loadPosts(), loadPostById(), createPost(), updatePost() và deletePost() mà không trực tiếp thao tác với API.

Các component được chia thành nhiều cấp theo Atomic Design nhằm tăng khả năng tái sử dụng và dễ bảo trì.

---

# 3. Các điểm kỹ thuật chính

## React Router

- Nested Routes
- Dynamic Route (/posts/:postId)
- Protected Route
- 404 Not Found
- Navigate sau khi tạo hoặc sửa bài viết

---

## Context API + useReducer

- Quản lý state toàn cục
- Tránh Props Drilling
- Dispatch Action rõ ràng
- Dễ mở rộng khi thêm chức năng mới

---

## API Integration

- Fetch danh sách bài viết
- Fetch chi tiết bài viết
- Tạo bài viết
- Cập nhật bài viết
- Xóa bài viết

---

## Custom Hooks

- usePageTitle()
- ScrollToTop

Giúp tái sử dụng logic và giảm lặp code.

---

## Loading & Error Handling

Mỗi request API đều có:

- Loading state
- Error state
- Empty state

Giúp trải nghiệm người dùng tốt hơn.

---

## README & Deploy

Project được:

- Viết README đầy đủ
- Chụp Screenshot
- Deploy lên Vercel
- Có link demo

---

# 4. Kiến trúc Router + Context

```
App
│
├── BrowserRouter
│
├── BlogProvider
│
└── Routes
    │
    ├── Home
    ├── Posts
    │     ├── List
    │     └── Detail
    │
    ├── Admin
    │     ├── Create
    │     └── Edit
    │
    └── NotFound
```

Luồng dữ liệu:

```
Component

↓

BlogContext

↓

Reducer

↓

API

↓

Dispatch

↓

State cập nhật

↓

UI Render lại
```

Context chịu trách nhiệm quản lý dữ liệu.

Router chịu trách nhiệm điều hướng.

Hai phần hoạt động độc lập nên dễ bảo trì.

---

# 5. Lessons Learned

Qua dự án này mình học được:

- Cách tổ chức một SPA bằng React Router.
- Cách quản lý state toàn cục bằng Context API và useReducer.
- Cách làm việc với REST API.
- Phân tách UI và Business Logic.
- Xây dựng Custom Hooks để tái sử dụng logic.
- Viết README và Deploy một dự án React hoàn chỉnh.
- Tổ chức cấu trúc thư mục rõ ràng giúp việc mở rộng dự án dễ dàng hơn.

---

# 6. Câu chuyện trình bày (3–5 phút)

Blog Router App là dự án mô phỏng một hệ thống quản lý bài viết đơn giản.

Ban đầu ứng dụng chỉ sử dụng dữ liệu mock để xây dựng giao diện. Sau đó mình tích hợp REST API để lấy dữ liệu thực tế, đồng thời bổ sung các chức năng CRUD gồm tạo, sửa và xoá bài viết.

Để tránh việc truyền dữ liệu qua nhiều tầng component, mình sử dụng Context API kết hợp useReducer để quản lý toàn bộ state của ứng dụng.

Phần điều hướng được xây dựng bằng React Router với Nested Routes, Dynamic Routes, Protected Route và trang 404.

Ngoài các chức năng chính, mình còn xây dựng Custom Hook để tự động cập nhật tiêu đề trang và đưa người dùng về đầu trang khi chuyển route.

Cuối cùng mình hoàn thiện README, bổ sung hình ảnh minh họa, deploy ứng dụng lên Vercel và kiểm tra toàn bộ luồng hoạt động trước khi hoàn thành dự án.

Thông qua project này mình hiểu rõ hơn cách tổ chức một ứng dụng React theo hướng thực tế, tách biệt giữa UI, Router, Context và API để dễ bảo trì cũng như mở rộng trong tương lai.