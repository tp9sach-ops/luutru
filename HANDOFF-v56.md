# HANDOFF v56 – Admin TỔNG xóa / thêm lịch sử quay (mật khẩu 9898)
- vongquay/FlowV2.gs: API.xoaLuot (mgr + mật khẩu; chuyển dòng sang sheet 'LuotDaXoa', rồi xóa khỏi KhachQuay; không hoàn kho), API.themLuot (mgr + mật khẩu; cửa hàng + quà + mã HĐ, trạng thái 'Chưa trao', chặn trùng HĐ, kho<1 thì từ chối), API.histXoa; ghiNgay:56. Mật khẩu kiểm ở máy chủ, mặc định 9898, đổi bằng CauHinh Khoa=MatKhauXoa.
- admin/tong.js (?v=1, nạp sau manual.js ?v=9): nút 🗑️ Xóa mỗi lượt, nút ➕ Thêm lịch sử quay, tab 🗑️ Lịch sử đã xóa. Chỉ hiện với quản lý tổng; admin cửa hàng bị máy chủ từ chối.
- Bấm TRAO QUÀ trên lượt thêm tay vẫn trừ tồn (dùng lệnh confirm cũ). Đã thử trên máy chủ giả lập; chưa thử Apps Script thật.

## v57 – Thêm lịch sử quay có NGÀY + GHI CHÚ
- themLuot nhận `ngay` (yyyy-mm-dd, mặc định hôm nay, không cho ngày tương lai; ngày quá khứ ghi 12:00 giờ VN) và `gc` (ghi chú ≤300 ký tự, lưu cột O 'GhiChu'). hist trả `gc`; LuotDaXoa có thêm cột GhiChu. ghiNgay:57. admin/tong.js ?v=2.
