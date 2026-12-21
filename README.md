# Ôn Luyện Thuế Việt Nam 2025–2026

Ứng dụng web ôn luyện trắc nghiệm môn **Thuế Việt Nam 2025–2026** gồm **240 câu hỏi** chia đều **6 chương**, không cần thư viện ngoài hay build step, chạy mượt cả khi mở trực tiếp file `index.html` (`file://`) lẫn trên web server.

- **Repository:** https://github.com/trantien2k5/thue
- **Link deploy (GitHub Pages):** https://trantien2k5.github.io/thue/ *(cần bật Pages trong Settings → Pages → Deploy from a branch `main` / `/ (root)`)*

---

## Tính năng chính

- **Giao diện mobile-first kiểu iOS / Android Material You (PWA):**
  - **Bottom Tab Bar 3 tab** (`Học`, `Tra cứu`, `Thống kê`) tự ẩn khi vào làm bài / thi thử / chọn phạm vi.
  - **Stack Navigation** với thanh App Bar kính mờ theo cuộn, hiệu ứng trượt push/pop spring, **vuốt mép trái để quay lại**, và nút Back trình duyệt / phím `Escape`.
  - **Thẻ đáp án nổi độc lập** (không card lồng card), **chống bôi đen văn bản** (giữ nguyên bôi đen cho ô nhập liệu), **Dark Mode OLED**, rung nhẹ (haptics) và **âm thanh phản hồi Web Audio** (hữu ích trên iPhone).
  - Sẵn sàng cài lên màn hình chính với `manifest.json` và bộ icon PNG (`180`, `192`, `512`).
- **Học dễ nhớ & giữ nhịp mỗi ngày:**
  - **Mục tiêu ngày & Chuỗi ngày học (Streak)** kèm thẻ **gợi ý chương yếu nhất** ngay trên Trang chủ.
  - **4 chế độ học trực tiếp:** **Ôn thông minh** (3PL IRT + FSRS-lite), **Dễ → Khó**, **Câu hay sai**, **Thi thử 20 câu**.
  - **Phản hồi thông minh sau mỗi câu** (báo độ chắc, phát hiện bấm vội, số lượt gặp lại) và công tắc **tự mở giải thích khi trả lời sai**.
  - **Gắn sao câu khó (Bookmark)** trên thanh nav (phím `B`) lẫn trong **Sổ tay tra cứu**.
  - **Thi thử nâng cấp:** tự lưu nháp bài thi đang làm dở, vuốt trái/phải chuyển câu, lọc kết quả (`Tất cả / Câu sai / Chưa làm`), nút **Ôn câu chưa đúng**, và lưu **lịch sử 5 lần thi gần nhất**.
  - **Sổ tay tra cứu:** thanh tìm kiếm dính có nút `×`, tìm có/không dấu tiếng Việt kèm **tô sáng từ khóa**, lọc theo chương / `★ Đã lưu` / `Hay sai` / `Mức 1–4`.
- **Trải nghiệm gọn gàng & phím tắt desktop:**
  - Nút `Câu tiếp theo →` cố định kính mờ ở đáy ngay tầm ngón cái sau khi trả lời.
  - Phím tắt desktop: `1–4` chọn đáp án, `Enter`/`Space` sang câu tiếp, `E` bật/tắt giải thích, `B` gắn sao, `←`/`→` chuyển câu khi thi thử.
- **Lưu trữ & sao lưu cục bộ:** Tiến độ, bookmark, streak, lịch sử thi thử và cài đặt lưu hoàn toàn trên **IndexedDB** (`tax_vn_2026_idb_v1`, tự động chuyển dữ liệu cũ từ `localStorage` một lần đầu), không bị đầy bộ nhớ chung trên GitHub Pages; hỗ trợ **Xuất / Nhập tệp sao lưu JSON** ngay trong màn **Cài đặt**.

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
- **Giãn cách theo lượt cày (pure turn-based):** Không bị trừ điểm khi nghỉ theo ngày/giờ thực; ưu tiên quét hết câu chưa học, câu đúng nhanh được giãn xa ngay (`64 → 110 → 280` lượt), câu sai lặp lại sau `3–5` lượt.
- **Phát hiện lỡ tay (*Slip Detection*) & Leech (`lapses`):** Giảm phạt khi vô tình bấm vội `< 2s` câu đã thuộc; tự rút ngắn khoảng lặp với câu hay quên lại.
- **Đồ thị đồng xuất hiện khái niệm (*Concept Co-Occurrence Graph*):** Tự dựng mạng **19 cụm khái niệm thuế** từ 240 câu, lan truyền nhẹ điểm yếu sang khái niệm liên quan và ưu tiên kéo câu cùng bẫy ở **chương khác**.
- **Tốc độ đọc cá nhân (`rtRatioEma`) & Pacing Wave:** Tự học tốc độ làm bài của người dùng; **Flow Shield** chống nản sau 2 câu sai liên tiếp và xen câu ôn nhanh sau 3 câu nặng.
- **Độ sẵn sàng thi:** Tính theo độ thuộc và khoảng lặp theo lượt cày (không tự tụt theo ngày nghỉ).

---

## Cấu trúc thư mục

```text
├── index.html                  # Khung ứng dụng 4 màn hình (home, scope, stats, practice) + Bottom Tab Bar
├── manifest.json               # Cấu hình PWA (cài lên màn hình chính iOS/Android)
├── src/
│   ├── css/                    # tokens.css, base.css, components.css, layout.css, print.css
│   ├── js/
│   │   ├── core/               # storage.js, utils.js, ui.js, diagnostics.js, router.js
│   │   ├── engine/             # concepts.js, irt.js, scheduler.js
│   │   ├── views/              # home.js, practice.js, exam.js, browse.js, stats.js
│   │   └── app.js              # Entry point & keyboard shortcuts
│   ├── data/                   # Dữ liệu câu hỏi tách theo chương (chapters.js, ch1–ch6.js)
│   └── icons/                  # icon-180.png, icon-192.png, icon-512.png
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
