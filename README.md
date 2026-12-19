# Ôn Luyện Thuế Việt Nam 2025–2026

Ứng dụng web ôn luyện trắc nghiệm môn **Thuế Việt Nam 2025–2026** gồm **240 câu hỏi** chia đều **6 chương**, không cần thư viện ngoài hay build step, chạy mượt cả khi mở trực tiếp file `index.html` (`file://`) lẫn trên web server.

- **Repository:** https://github.com/trantien2k5/thue
- **Link deploy (GitHub Pages):** https://trantien2k5.github.io/thue/ *(cần bật Pages trong Settings → Pages → Deploy from a branch `main` / `/ (root)`)*

---

## Tính năng chính

- **Giao diện mobile-first kiểu iOS/Android:**
  - **Stack Navigation** có thanh App Bar phẳng tràn ngang, nút `‹ Quay lại` chìm trong thanh nav và hiệu ứng trượt Push/Pop.
  - Hỗ trợ nút/cử chỉ **Back của điện thoại/trình duyệt** (History API) và phím `Escape` trên desktop.
  - Chế độ **Sáng / Tối** (không chớp sáng khi tải lại), **hộp thoại xác nhận in-app**, **toast thông báo**, và phản hồi rung nhẹ (haptics) trên thiết bị hỗ trợ.
- **Vào làm bài 1 chạm (5 chế độ):**
  - **Ôn thông minh:** Tự chọn câu tối ưu theo năng lực và độ quên.
  - **Dễ → Khó:** Lộ trình tăng dần từ Mức 1 đến Mức 4.
  - **Câu hay sai:** Tập trung củng cố câu dưới 70%, xoay vòng hợp lý.
  - **Thi thử 20 câu:** Cân bằng đủ **6 chương (3–4 câu/chương)**, bấm giờ, cảnh báo `< 2 phút`, chấm điểm & xem lại chi tiết.
  - **Sổ tay tra cứu:** Tìm kiếm nhanh **có hoặc không dấu** tiếng Việt (an toàn với bộ gõ Telex/VNI), lọc nhanh theo chương.
- **Trải nghiệm làm bài gọn gàng:**
  - Mặc định ẩn giải thích & ẩn dòng chủ đề gây lộ đáp án; có icon **bóng đèn** ngay trên thanh nav để bật/tắt giải thích sau khi trả lời.
  - Nút `Câu tiếp theo →` nằm ngay dưới 4 đáp án (không che màn hình).
  - Phím tắt desktop: `1–4` chọn đáp án, `Enter`/`Space` sang câu tiếp, `E` bật/tắt giải thích, `←`/`→` chuyển câu khi thi thử.
- **Lưu trữ & sao lưu cục bộ:** Tiến độ lưu trên `localStorage`, hỗ trợ **Xuất / Nhập tệp sao lưu JSON** ngay trong màn **Thống kê & Sao lưu**.

---

## Nội dung 6 chương (240 câu)

| Chương | Nội dung | Văn bản tham chiếu | Số câu |
| :--- | :--- | :--- | :---: |
| Chương 1 | Những vấn đề chung & Quản lý thuế | Luật QLT 108/2025/QH15 & Cục Thuế 3 cấp | 40 |
| Chương 2 | Thuế Xuất khẩu, Thuế Nhập khẩu | Luật 107/2016/QH13 & Luật 90/2025/QH15 | 40 |
| Chương 3 | Thuế Tiêu thụ đặc biệt (TTĐB) | Luật Thuế TTĐB 66/2025/QH15 | 40 |
| Chương 4 | Thuế Giá trị gia tăng (GTGT) | Luật 48/2024/QH15 & NĐ 181/2025/NĐ-CP | 40 |
| Chương 5 | Thuế Thu nhập doanh nghiệp (TNDN) | Luật 67/2025/QH15 & NĐ 320/2025/NĐ-CP | 40 |
| Chương 6 | Thuế Thu nhập cá nhân (TNCN) | Luật Thuế TNCN 109/2025/QH15 | 40 |

*(Các đáp án đã được cân bằng độ dài nhiễu và trộn ngẫu nhiên vị trí để tránh đoán theo độ dài.)*

---

## Thuật toán học thích ứng

- **3PL IRT + Fisher Information (CAT):** Ước lượng năng lực `θ` (có sàn đoán mò `c = 0.25`), sai số chuẩn hậu nghiệm **`SE(θ)`**, hệ số học `K` thích ứng, cá nhân hóa riêng theo **từng chương** và độ khó từng câu (**`diffBias`**).
- **FSRS-lite (`stabilityHours`) & Ebbinghaus:** Lưu độ bền trí nhớ theo giờ thực kết hợp giãn cách theo lượt cày; trả lời đúng lúc gần quên tăng độ bền mạnh nhất (*desirable difficulty*).
- **Phát hiện lỡ tay (*Slip Detection*) & Leech (`lapses`):** Giảm phạt khi vô tình bấm vội `< 2s` câu đã thuộc; tự rút ngắn khoảng lặp với câu hay quên lại.
- **Đồ thị đồng xuất hiện khái niệm (*Concept Co-Occurrence Graph*):** Tự dựng mạng **19 cụm khái niệm thuế** từ 240 câu, lan truyền nhẹ điểm yếu sang khái niệm liên quan và ưu tiên kéo câu cùng bẫy ở **chương khác**.
- **Tốc độ đọc cá nhân (`rtRatioEma`) & Pacing Wave:** Tự học tốc độ làm bài của người dùng; **Flow Shield** chống nản sau 2 câu sai liên tiếp và xen câu ôn nhanh sau 3 câu nặng.
- **Độ sẵn sàng thi:** Tính theo trí nhớ thực còn lại (`mastery × retrievability`), tự giảm nếu lâu không ôn.

---

## Cấu trúc thư mục

```text
├── index.html                  # Khung ứng dụng 4 màn hình (home, scope, stats, practice)
├── data/                       # Dữ liệu câu hỏi tách theo chương (chapters.js, ch1–ch6.js)
├── assets/
│   ├── css/                    # tokens.css, base.css, components.css, layout.css, print.css
│   └── js/
│       ├── core/               # storage.js, utils.js, ui.js, diagnostics.js, router.js
│       ├── engine/             # concepts.js, irt.js, scheduler.js
│       ├── views/              # home.js, practice.js, exam.js, browse.js, stats.js
│       └── app.js              # Entry point & keyboard shortcuts
├── scripts/bump-version.js     # Tự động cập nhật ?v=<timestamp> trong index.html
└── tests/verify.js             # Bộ kiểm tra khép kín (9 nhóm check)
```

---

## Chạy & kiểm thử local

- **Mở ứng dụng:** Mở trực tiếp `index.html` trên trình duyệt (hoặc dùng Live Server).
- **Chạy kiểm thử tự động:**
  ```bash
  node tests/verify.js
  ```
- **Cập nhật version cache thủ công (tùy chọn):**
  ```bash
  node scripts/bump-version.js
  ```
  *(Mặc định `.git/hooks/pre-commit` đã tự động bump `?v=` và chạy `node tests/verify.js` trước mỗi lần commit.)*

---

## Bật deploy GitHub Pages

1. Vào https://github.com/trantien2k5/thue/settings/pages
2. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**
3. Chọn nhánh **`main`**, thư mục **`/ (root)`**, rồi bấm **Save**
4. Đợi ~1 phút và truy cập: **https://trantien2k5.github.io/thue/**
