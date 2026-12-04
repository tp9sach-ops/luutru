# HANDOFF v43 – Công tắc quà VIP + thống kê quà VIP (luutru + vongquay)

## Đã làm
- LƯU Ý: Code.gs trên repo trước đó CŨ hơn bản đang chạy (thiếu fixIds/newId, pub mới); đã dựng lại từ bản đang chạy rồi mới thêm VipOn.
- vongquay/Code.gs: khóa cấu hình `VipOn` (sheet CauHinh; chưa có = BẬT). `vipOn()`; `vipOpen()` trả false cho mọi quà tích VIP khi TẮT → tỷ lệ 0% ở MỌI cửa hàng (draw + pub). `adminAll.cfg.VipOn`; `saveCfg` nhận khóa `VipOn` (chỉ quản lý tổng). Quà VIP đã trúng trước khi tắt vẫn trao được.
- luutru/admin/vipsw.js (mới, nạp sau v41.js) + tab "👑 Quà VIP" trong index.html: nút bật/tắt toàn hệ thống (chỉ quản lý tổng bấm), KPI, bảng theo cửa hàng (số quà VIP đã tặng, đã trúng, chờ trao, trúng hôm nay, trạng thái 🔒 khóa), bảng chi tiết từng quà. Khi TẮT, mục Quà tặng / Kiểm tra quy tắc cũng hiện VIP = 0%.
- vongquay/tests/sim.js: thêm test 10 (công tắc VIP). Các test 2–8 + 10 đạt khi chạy nhanh; test 1 và 9 (20.000/500 lượt) quá nặng nên chưa chạy lại ở phiên này.
- Đã chạy thử trang admin bằng Chromium + máy chủ giả chạy Code.gs mới: bật/tắt, bảng thống kê, cảnh báo ở Quà tặng đều đúng, không lỗi JS.

## Việc người dùng phải làm
1. Dán Code.gs mới (repo vongquay) vào Apps Script → Triển khai phiên bản mới.
2. Mở duacop.vercel.app/admin/ + Ctrl+F5 (index.html đã thêm vipsw.js?v=1).

## Định nghĩa "khóa"
Quà VIP = quà được tích ô VIP. 🔒 khóa = đã có người trúng và không còn suất: đủ "số ra trong ngày" (mai mở lại) hoặc hết kho kể cả suất chờ trao. Muốn khóa vĩnh viễn sau 1 người trúng: đặt Số ban đầu/kho = 1.

## Chưa kiểm chứng
Chưa chạy trên Google Sheet/Apps Script thật.
