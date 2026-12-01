# HANDOFF v40 – Đổi tên chương trình, điều kiện 159k, 6 giải, bộ quy tắc + tool kiểm tra

## QUY TẮC LÀM VIỆC (chép nguyên văn vào mọi handoff)
- Nói tiếng Việt, ngắn gọn, làm từng phần; sửa code dạng tìm-và-thay hoặc đẩy thẳng lên repo.
- Sau MỖI phiên làm việc luôn gửi prompt bàn giao chi tiết (.md) để phiên sau (không biết gì) vẫn làm đúng.
- Điều tra bằng bằng chứng trước khi sửa; nói rõ cái gì đã kiểm chứng, cái gì chưa; không bịa kết quả test.

## YÊU CẦU CỦA GIANG
Tên: "Đua quà giáng sinh - rinh quà cực đỉnh". Điều kiện: hóa đơn tại 9 Sạch từ trên 159.000đ (hoặc từ 159k theo quy định quầy). 6 giải: Ly nhựa, Gấu bông, Móc khóa, Sữa chua, Pana, Bánh ổ size 12. Đặt tool kiểm soát nguyên tắc vận hành (tỷ lệ, số quà/ngày, hết quà), viết bộ quy tắc, đảm bảo app vận hành đúng.

## ĐÃ LÀM (luutru, đã đẩy main)
- Đổi tên: index.html (title, cổng, tiêu đề; chữ hoa), privacy.html, xoa-du-lieu.html, README.md, share-fix.js (caption, tiêu đề ảnh, hashtag), zalo-open.js, patches-fix.js (thanh điện ảnh "9 SẠCH · ĐUA QUÀ GIÁNG SINH"). flow.css: chữ cổng nhỏ lại (clamp 18px,5.4vw,40px) vì tên dài hơn.
- Nhãn điều kiện: "Hóa đơn từ trên 159.000đ được tham gia đua" (patches-fix.js ghi #mn='159.000đ'; game KHÔNG đọc MinTien của máy chủ).
- Hashtag đổi: #duaquagiangsinh #rinhquacucdinh (cũ #them1k #duangaynhanqua). Ảnh tải về: duaquagiangsinh-rinhquacucdinh.jpg.
- QUY-TAC-VAN-HANH.md (mã A1…I1) + admin/rules.js (tab 🛡️ Kiểm tra quy tắc, nạp sau vip.js, gán lại R/allowed). Chỉ đọc, 2 nút sửa nhanh (đồng bộ Cài đặt – chỉ quản lý tổng; thêm giải thiếu ở trạng thái TẮT, tỷ lệ 0, kho 0). Có dự báo kho (mô phỏng 200 lần).
- vongquay/tests/sim.js: mô phỏng Code.gs trên Sheet giả lập, 23/23 đạt. KHÔNG sửa Code.gs → không cần dán/triển khai lại Apps Script.

## KIỂM CHỨNG
- Đã: node --check các JS; sim.js 23/23; jsdom nối admin thật + Code.gs thật trên Sheet giả lập (3 cửa hàng đúng/sai/hết quà): tab, bảng, cảnh báo B1/B2/E2/E3/F2/F3/I1, hai nút sửa nhanh ghi đúng Sheet, giải mới thêm không ra được.
- CHƯA: chạy trên Google Sheet/Apps Script thật; xem trên trình duyệt/điện thoại thật (bố cục cổng/tiêu đề/nhãn 159.000đ dài hơn trước, có thể xuống dòng); đọc cấu hình quà thật của các cửa hàng (mở Admin → Kiểm tra quy tắc để xem).

## CÒN TỒN
- admin/poster-base.jpg (poster A5) còn chữ "THÊM 1K – ĐUA NGAY NHẬN QUÀ" in sẵn trong ảnh: cần ảnh poster mới (giữ nguyên ô QR và vị trí tên cửa hàng, tọa độ trong admin.js mkPoster).
- gate.js còn chuỗi tên cũ trong mã chết (shareStep, bị share-fix.js ghi đè DCclaim); comment cũ trong flow.css/share-fix.js nhắc tên cũ (lịch sử).
- Cài đặt Sheet (TieuDe/MinTien) có thể còn giá trị cũ: dùng nút Đồng bộ trong tab Kiểm tra quy tắc.
- Quyết định chờ Giang: xem mục "Điểm cần chốt" và "Rủi ro đã biết" trong QUY-TAC-VAN-HANH.md (nhả lượt bỏ dở, VIP + giới hạn ngày cho giải nào, trọng số 6 giải, hóa đơn trùng theo cửa hàng, ngưỡng đúng 159.000đ).

## PROMPT CHO PHIÊN SAU
Mình làm game Đua quà giáng sinh - rinh quà cực đỉnh (repo tp9sach-ops/luutru; backend tp9sach-ops/vongquay/Code.gs). Đọc HANDOFF-v40.md và QUY-TAC-VAN-HANH.md. Việc: (1) kiểm tra tab Kiểm tra quy tắc trên dữ liệu thật; (2) xử lý các điểm đã chốt (xem "Điểm cần chốt"). Nói tiếng Việt ngắn gọn; cuối mỗi câu trả lời gửi handoff .md cập nhật.
