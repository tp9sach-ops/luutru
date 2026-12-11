# HANDOFF v53 (sửa lại) – Đua xong là admin có nút TRAO QUÀ

Repo front: tp9sach-ops/luutru (duacop.vercel.app). Backend: tp9sach-ops/vongquay (Code.gs + FlowV2.gs). Đọc HANDOFF-v52.md (phần v52), HANDOFF-v46.md, QUY-TAC-VAN-HANH.md.

## Yêu cầu người dùng (chốt 11/12/2026 18:01)
- KHÔNG có nút trao quà trên màn hình khách (đã gỡ trao-btn.js và lệnh nvtrao của bản v53 đầu).
- Khách đua xong → trang admin hiện ngay nút 🎁 TRAO QUÀ.
- Khách nhập số hóa đơn và chia sẻ FB chỉ để BỔ SUNG thông tin vào lượt đó.

## Đã làm
- vongquay/FlowV2.gs v53 (dán đè toàn bộ):
  - `API.raced({tok})`: đọc kết quả racetry trong cache, kiểm kho/VIP, ghi 1 dòng 'Chưa trao' (tên 'Khách chưa nhập thông tin', HĐ trống, token cột K). Gọi lại không tạo dòng trùng.
  - `API.bill`: tìm dòng theo token → ghi số HĐ (kiểm trùng HĐ, bỏ qua dòng của chính lượt; mã NV thì cột F='NV'); chưa có dòng thì ghi mới như cũ. Trả {trao:1}.
  - `API.claim` (bọc claim cũ): tìm theo token, ghi tên/SĐT ('Chia sẻ FB' / '999' / SĐT thật), KHÔNG đổi trạng thái trao (đã trao vẫn cập nhật được); SĐT thật không bị chia sẻ/999 ghi đè. Đăng nhập FB (fbt) vẫn dùng claim cũ.
- luutru/flow-v2.js v2.3 (`?v=4`): khi hiện ô nhập hóa đơn sau khi đua → gọi `raced` (thử lại tới 8 lần, nhớ localStorage dc_rc); máy chủ chưa có lệnh thì bỏ qua; 'quá hạn/vừa hết' → nút ĐUA LẠI.
- Gỡ trao-btn.js khỏi index.html. share-fix.js v53 giữ: không hiện "Đang ghi nhận quà…".
- admin/manual.js (`?v=6`): dòng chưa có HĐ hiện "Hóa đơn: khách chưa nhập". Admin tự tải lại 15 giây.
- Đã thử FlowV2.gs trên sheet giả lập (node): racetry→raced (1 dòng Chưa trao)→bill (ghi HĐ)→NV trao→share/SĐT vẫn cập nhật. Chưa thử Apps Script thật.

## Người dùng phải làm
1. Dán đè FlowV2.gs mới vào tệp FlowV2 trong Apps Script → Lưu → Triển khai → Quản lý triển khai → Sửa → Phiên bản mới.
2. Đợi Vercel deploy, đóng/mở lại trang admin và trang game.

## Lưu ý / rủi ro
- Khách đua xong bỏ đi không nhập HĐ: lượt vẫn 'Chưa trao' và giữ chỗ kho; nhân viên kiểm hóa đơn giấy trước khi bấm TRAO QUÀ.
- Admin đang mở danh sách cũ mà khách vừa nhập HĐ → bấm TRAO QUÀ có thể báo "Không tìm thấy dòng đua" (confirm so khớp HĐ); đợi danh sách tự tải lại (15 giây) hoặc bấm Làm mới rồi bấm lại.
- Quy ước: sửa JS phải tăng ?v=; không sửa game.js.
