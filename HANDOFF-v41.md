# HANDOFF v41 – Lượt treo lưu máy khách, nhập 999, tồn = 0 → 0%, poster mới, tăng tốc bấm

## QUY TẮC LÀM VIỆC (chép nguyên văn vào mọi handoff)
- Nói tiếng Việt, ngắn gọn, làm từng phần; sửa code dạng tìm-và-thay hoặc đẩy thẳng lên repo.
- Sau MỖI phiên làm việc luôn gửi prompt bàn giao chi tiết (.md) để phiên sau (không biết gì) vẫn làm đúng.
- Điều tra bằng bằng chứng trước khi sửa; nói rõ cái gì đã kiểm chứng, cái gì chưa; không bịa kết quả test.

## GIANG ĐÃ CHỐT
Hóa đơn từ 159k trở lên (đúng 159.000đ được đua); lượt treo lưu máy khách, chia sẻ/nhập SĐT/999+tên trống mới hiện nút TRAO QUÀ; nhân viên kiểm hóa đơn thật; tồn 0 → 0%; tăng tốc bấm; poster mới 1810x2560.

## ĐÃ ĐẨY
- vongquay/Code.gs (commit 6b6e1f9): nhánh sdt==='999'; draw() đọc KhachQuay 1 lần. Cần dán lại Apps Script + triển khai phiên bản mới.
- luutru: share-fix.js v50 (dc_pend/dc_pend_img, khôi phục khi mở lại, 999, hướng dẫn trong form, caption 159.000đ trở lên, CSS phản hồi nhanh), index.html (nhãn, cổng mờ .25s, preconnect, share-fix v50), README, QUY-TAC-VAN-HANH.md (mục I1–I4, Đã chốt), admin/index.html (preconnect + nạp v41.js), admin/v41.js (cột Tỷ lệ thực, TRAO QUÀ hiện ngay, poster mới tự nhận theo bề rộng ảnh 1810; ảnh cũ thì dựng như trước).

## CHƯA LÀM
1. admin/poster-base.jpg: ảnh mới (1810x2560) CHƯA lên repo (công cụ không đẩy được ảnh). Giang tải thủ công lên luutru/admin/poster-base.jpg (ghi đè). Tọa độ: QR ô xanh x1255 y2061 330x331; tên cửa hàng tâm (905,800).
2. vongquay/tests/sim.js: test 10 (tồn 0) và 11 (999/lượt treo) chưa đẩy (31/31 đạt khi chạy cục bộ).
3. Chưa chạy trên Google Sheet thật / điện thoại thật.
4. Chưa chốt: giải VIP + suất/ngày, trọng số 6 giải, hóa đơn trùng theo toàn hệ thống hay cửa hàng; lượt treo không tự nhả.

## PROMPT CHO PHIÊN SAU
Mình làm game Đua quà giáng sinh - rinh quà cực đỉnh (repo tp9sach-ops/luutru; backend tp9sach-ops/vongquay/Code.gs). Đọc HANDOFF-v41.md và QUY-TAC-VAN-HANH.md. Việc: xác nhận Code.gs mới đã triển khai (nhập 999 chạy), kiểm tra Admin → Kiểm tra quy tắc trên dữ liệu thật, xử lý điểm chưa chốt. Nói tiếng Việt ngắn gọn; cuối mỗi câu trả lời gửi handoff .md cập nhật.
