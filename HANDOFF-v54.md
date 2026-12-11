# HANDOFF v54 – Đua xong admin thấy quà ngay; xác nhận hóa đơn xong mới có nút TRAO QUÀ

## Yêu cầu (11/12/2026 18:14)
- Khách đua xong: quà PHẢI hiện trên trang admin (chờ hóa đơn).
- Khách nhập số hóa đơn + XÁC NHẬN: admin hiện nút 🎁 TRAO QUÀ.

## Đã làm
- vongquay/FlowV2.gs: `raced` ghi 'Chờ nhập thông tin' (trước là 'Chưa trao'); `bill` đổi sang 'Chưa trao'; `pub` trả thêm ghiNgay:54.
- flow-v2.js v2.4 (?v=5): gửi `raced` ngay khi bấm BẮT ĐẦU, hàng đợi localStorage dc_q gửi lại tới khi máy chủ nhận (tải lại, mất mạng, beacon khi ẩn trang).
- admin/manual.js (?v=7): chưa có số hóa đơn thì không có nút; hiện cảnh báo nếu Apps Script chưa trả ghiNgay>=54.

## Người dùng phải làm
Dán đè FlowV2.gs → Lưu → Triển khai → Quản lý triển khai → Sửa → Phiên bản mới.

## Đã thử
Trang game + admin thật trong repo, máy chủ giả lập chạy Code.gs + FlowV2.gs (không vẽ 3D). Chưa thử trên Apps Script/iPhone thật.

## Rủi ro
Lượt bấm Bắt đầu rồi bỏ đi vẫn giữ 1 suất kho (trạng thái 'Chờ nhập thông tin').
