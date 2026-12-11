# HANDOFF v46 – Đua Cọp 9 Sạch

Repo: tp9sach-ops/luutru (front + admin) và tp9sach-ops/vongquay (Code.gs backend dùng chung). Đọc HANDOFF-v45.md, HANDOFF-v44.md và QUY-TAC-VAN-HANH.md trước.

## Đã làm (đã đẩy lên main)
- Code.gs v47 (vongquay): MÃ NHÂN VIÊN đọc từ sheet CauHinh (Khoa=MaNV, GiaTri=<mã>); KHÔNG ghi mã vào repo công khai. Dùng khi máy in bill lỗi, không có số hóa đơn: nhân viên nhập mã này vào ô Số hóa đơn cho KHÁCH THẬT chơi. Không kiểm trùng số hóa đơn, dùng được nhiều lần. Đây là lượt đua THẬT: vẫn giữ chỗ kho, vẫn tính giới hạn quà VIP/ngày, vẫn trao quà và trừ kho như thường. Chỉ đánh dấu cột SoTien='NV' để đối soát; hist trả cờ nv. Mã không trả về cho khách (pub/cfg không có MaNV). Chưa có dòng MaNV = tính năng tắt.
- admin/patch.js: cảnh báo rủi ro không báo "trùng số hóa đơn" với lượt nhập mã NV; các phân tích khác vẫn tính đủ.
- admin/manual.js: lượt nhập mã NV hiện nhãn "🔑 Mã NV (không có hóa đơn)" để đối soát.
- admin/hide-rate.js (v47): ẩn mọi tỷ lệ trúng với admin cửa hàng/nhân viên; chỉ quản lý tổng (U.mgr) thấy. Ẩn trên giao diện, máy chủ vẫn trả tỷ lệ.
- admin/index.html: patch.js?v=5, manual.js?v=3, nạp hide-rate.js cuối cùng.

## Việc người dùng phải làm
1. Sheet CauHinh: thêm dòng Khoa=MaNV, GiaTri=<mã nhân viên>. Mã từng lộ trong lịch sử commit của bản HANDOFF cũ, nên nên đổi sang mã mới.
2. Dán Code.gs mới vào Apps Script, Triển khai > Quản lý triển khai > sửa > Phiên bản mới.
3. Ctrl+F5 trang đua và trang admin; thử nhập mã NV nhiều lần, kiểm tra kho/giới hạn VIP có bị tính, thử chia sẻ và nút NV xác nhận trên điện thoại thật.

## Chưa làm / lưu ý
- Chưa thử trên Apps Script và điện thoại thật.
- Chưa ghi quy tắc mã NV vào QUY-TAC-VAN-HANH.md và admin/rules.js (quy tắc A3 "mỗi số hóa đơn đua 1 lần" cần thêm ngoại lệ mã NV).
- Thống kê chưa tách riêng lượt mã NV và lượt xác nhận thủ công.
- Hóa đơn 19379 đang kẹt có thể xử lý bằng nút NV xác nhận sau khi cập nhật Code.gs.

## Quy ước
Sửa code bằng patch tìm-và-thay; cuối phiên gửi prompt bàn giao; tự thực hiện, không hỏi lại từng bước.
