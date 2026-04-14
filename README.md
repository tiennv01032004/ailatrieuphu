# 🎮 Web Game: Ai Là Triệu Phú

## 📌 Giới thiệu

Đây là dự án web game mô phỏng chương trình truyền hình nổi tiếng **"Ai Là Triệu Phú"**. Người chơi sẽ trả lời các câu hỏi trắc nghiệm với độ khó tăng dần để giành được số tiền thưởng cao nhất.

## 🚀 Tính năng chính

- 🎯 Hệ thống câu hỏi nhiều cấp độ (dễ → khó)
- 💡 3 quyền trợ giúp:
  - 50:50
  - Hỏi ý kiến khán giả
  - Gọi điện cho người thân
- 💰 Hiển thị số tiền thưởng theo từng mốc

## 🛠️ Công nghệ sử dụng

- Frontend: HTML, CSS, JavaScript/TypeScript, NextJS, Material UI, TailwindCSS, Redux Toolkit
- Backend: Supabase
- API: Open Trivia DB

## 📂 Cấu trúc thư mục

```
└── ailatrieuphu/
    ├── app/
    │   ├── home
    │   └── play
    ├── components
    ├── constants
    ├── helper
    ├── libs
    ├── public
    └── store
```

## ⚙️ Cài đặt và chạy dự án

### 1. Clone repository

```bash
git https://github.com/tiennv01032004/ailatrieuphu.git
cd ailatrieuphu
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình môi trường (.env.local)

Tạo file .env.local ở thư mục gốc và thêm:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_KEY=your-supabase-key
```

### 4. Chạy dự án

```bash
npm run dev
```

Mở trình duyệt tại:

```
http://localhost:3000
```

## 🎮 Cách chơi

1. Nhấn "Bắt đầu"
2. Chọn đáp án đúng cho mỗi câu hỏi
3. Sử dụng quyền trợ giúp khi cần
4. Trả lời càng nhiều câu càng tốt để đạt giải thưởng cao nhất

## 📸 Live Demo

https://altpvn.vercel.app/

## 📌 TODO

- [ ] Thêm đăng nhập người chơi
- [ ] Bảng xếp hạng online
- [ ] Thêm nhiều bộ câu hỏi
- [ ] Hỗ trợ đa ngôn ngữ

## 📄 Giấy phép

Dự án sử dụng giấy phép MIT.
