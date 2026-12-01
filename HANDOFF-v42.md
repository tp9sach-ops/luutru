# HANDOFF v42 – Đua quà giáng sinh · Rinh quà cực đỉnh (repo tp9sach-ops/luutru, nhánh main)

## Bối cảnh (đọc trước)
- Game khách: duacop.vercel.app (Vercel, deploy từ GitHub, ~1 phút). Admin: duacop.vercel.app/admin/ (admin/index.html + admin.js, patch.js, vip.js, rules.js, v41.js, admin.css).
- Backend: Google Apps Script, Code.gs nằm ở repo tp9sach-ops/vongquay (nhập SĐT 999 đã có, commit 6b6e1f9). Người dùng phải tự dán Code.gs mới vào Apps Script và triển khai phiên bản mới.
- Admin và khách dùng chung 1 API Apps Script (biến API trong admin.js).
- Người dùng nói tiếng Việt, không biết kỹ thuật: tự tìm file, không hỏi tên file.

## Phiên này
1. Lỗi: trang admin kẹt "Đang vào trang quản lý...", Console báo 404 cho admin.css, admin.js, patch.js, vip.js, rules.js, v41.js. Các file đều CÓ trong repo/admin → nguyên nhân là đường dẫn tương đối bị lệch khi mở /admin không có dấu "/" cuối.
2. Đã sửa (commit 89d1dcb): admin/index.html thêm script tạo <base href> theo thư mục admin, và tăng ?v= của các script để bỏ cache.
3. Chưa kiểm chứng trên Vercel thật (không truy cập được). Cần người dùng mở lại duacop.vercel.app/admin/ + Ctrl+F5.

## Còn lại / chưa chắc
- Nếu vẫn 404 sau khi Vercel deploy: xem tab Network, URL thật của admin.js là gì; kiểm tra Vercel đã deploy commit 89d1dcb chưa; kiểm tra domain/Root Directory của Vercel.
- Lỗi "không lưu được khi chỉnh trên link admin": giả lập jsdom (Quà tặng, cả quản lý lẫn link cửa hàng) cho kết quả LƯU ĐƯỢC (tỷ lệ 7). Khả năng cao nguyên nhân thực tế chính là 404 ở trên (JS không nạp). Cần thử lại sau khi sửa; nếu còn lỗi, xin ảnh chụp thông báo lỗi.
- Lỗi cổng "không tìm thấy cửa hàng trong danh sách đang mở" (L5 - Booth 8): đã thêm gate-fix.js (so khớp lỏng, thử lại tới 40s), chưa xác nhận trên máy thật.
- admin/ có file thừa "poster-base (1).jpg" (696 KB, bản nén). Code đọc admin/poster-base.jpg (1,39 MB). Có thể ghi đè poster-base.jpg bằng bản nén rồi xóa file thừa.
- Test mới (tồn = 0, lượt treo + 999) chưa đẩy lên vongquay/tests/sim.js. Lượt treo không mở lại vẫn giữ 1 suất kho.
- Chưa chốt: giải nào tích VIP và mấy suất/ngày, trọng số 6 giải, hóa đơn trùng theo toàn hệ thống hay từng cửa hàng.

## Quy tắc làm việc
- Điều kiện đủ ghi: "từ 159.000đ trở lên". Tên chương trình: "Đua quà giáng sinh – Rinh quà cực đỉnh".
- Đọc README.md, QUY-TAC-VAN-HANH.md, HANDOFF-v41.md trước khi sửa. Sửa nhỏ, đúng chỗ, không claim đã test nếu chưa chạy.
- Cuối MỖI phiên: tạo HANDOFF mới (.md) để phiên sau không có memory vẫn làm đúng.
