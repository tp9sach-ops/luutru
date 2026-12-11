# HANDOFF v55 – Admin sửa / thêm số hóa đơn trong lịch sử trao quà
- vongquay/FlowV2.gs: API.suaHd (kiểm quyền cửa hàng, chặn số trùng, ghi vết cột N 'SuaHoaDon'); thêm HĐ cho lượt 'Chờ nhập thông tin' thì chuyển 'Chưa trao'; hist trả thêm `sua`; bill giữ số do nhân viên đã sửa; ghiNgay:55.
- admin/manual.js (?v=8): nút ✏️ Sửa / ➕ Thêm số hóa đơn trên mọi lượt, hiện lịch sử sửa.
- Người dùng cần dán đè FlowV2.gs và triển khai phiên bản mới.
- Đã thử trên máy chủ giả lập; chưa thử Apps Script thật.
