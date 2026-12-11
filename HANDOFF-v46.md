# HANDOFF v46 – Đua Cọp 9 Sạch

Repo: tp9sach-ops/luutru (front + admin) và tp9sach-ops/vongquay (Code.gs backend dùng chung). Đọc HANDOFF-v45.md, HANDOFF-v44.md và QUY-TAC-VAN-HANH.md trước.

## Đã làm (đã đẩy lên main)
- Code.gs v46 (vongquay, commit 3f13e79): mã nhân viên đọc từ sheet CauHinh (Khoa=MaNV, GiaTri=<mã>), không ghi cứng trong repo. Nhập mã này vào ô Số hóa đơn thì được đua, KHÔNG kiểm trùng, đua nhiều lần. Lượt thử ghi cột SoTien = 'NV', KHÔNG giữ chỗ kho (reservedMap), KHÔNG tính giới hạn quà VIP/ngày (todayWins). Mã không trả về cho khách (pub/cfg không có MaNV). Chưa có dòng MaNV = tính năng tắt. hist trả thêm cờ tst.
- admin/patch.js: cảnh báo rủi ro (riskHtml) loại lượt thử (r.tst) khỏi phân tích.
- admin/manual.js: lượt thử hiện nhãn "🧪 THỬ (NV)" trên thẻ.

## Việc người dùng phải làm
1. Sheet CauHinh: thêm dòng Khoa=MaNV, GiaTri=9sach26 (mã bảo mật, không đưa lên repo công khai).
2. Dán Code.gs mới vào Apps Script, Triển khai > Quản lý triển khai > sửa > Phiên bản mới.
3. Ctrl+F5 trang đua và trang admin; thử nhập mã NV nhiều lần; thử chia sẻ và nút NV xác nhận trên điện thoại thật.

## Chưa làm / lưu ý
- Chưa thử trên Apps Script và điện thoại thật.
- Chưa ghi quy tắc mã NV vào QUY-TAC-VAN-HANH.md và công cụ Kiểm tra quy tắc (admin/rules.js).
- Thống kê (adminAll) vẫn đếm cả lượt thử vào số lượt đua/trúng; chưa tách riêng lượt thử và lượt xác nhận thủ công.
- Hóa đơn 19379 đang kẹt có thể xử lý bằng nút NV xác nhận sau khi cập nhật Code.gs.

## Quy ước
Sửa code bằng patch tìm-và-thay; cuối phiên gửi prompt bàn giao; tự thực hiện, không hỏi lại từng bước.
