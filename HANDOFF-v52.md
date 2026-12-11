# HANDOFF v52 – Đua Cọp 9 Sạch: sửa kẹt "Đang ghi nhận quà…" / "Chưa ghi nhận được quà (mạng yếu)"

Repo: tp9sach-ops/luutru (front + admin, chạy ở duacop.vercel.app). Backend Apps Script dùng chung ở tp9sach-ops/vongquay (Code.gs + FlowV2.gs). Đọc HANDOFF-v46.md, HANDOFF-v45.md, QUY-TAC-VAN-HANH.md trước.

## Triệu chứng (11/12/2026, iPhone, Zalo/Safari)
- Khách đua xong, nhập hóa đơn, bấm CHIA SẺ: màn hình đứng "⏳ Đang ghi nhận quà…" rồi báo "⚠️ Chưa ghi nhận được quà (mạng yếu)".
- Admin: lượt có số hóa đơn nhưng vẫn "Khách đang nhập thông tin…", tên trống (".").

## Nguyên nhân
1. share-fix.js v51 gửi claim share bằng `fetch(..., {keepalive:true})`. Trên iPhone, lệnh này không đi qua được chuyển hướng 302 của Apps Script nên cả 8 lần thử đều lỗi (các lệnh khác dùng fetch thường vẫn chạy).
2. index.html vẫn nạp `flow-v2.js?v=1` sau khi v49 sửa file này, nên máy có thể chạy bản cũ (bỏ qua bước claim 999 sau khi nhập hóa đơn).
3. Apps Script đang chạy FlowV2.gs bản đầu (5bc679d): `bill` ghi 'Chờ nhập thông tin', tên trống. Bản FlowV2.gs mới (73d388f) ghi thẳng 'Chưa trao' nhưng CHƯA được triển khai.

## Đã sửa (v52, đã đẩy lên main)
- share-fix.js: claim share gửi bằng `window.api` (fetch thường) + `navigator.sendBeacon` khi trang bị ẩn (chuyển sang app Facebook). Lượt đã ghi nhận (`localStorage.dc_ok === tok`, đặt sau khi nhập hóa đơn ở luồng v2) thì bấm chia sẻ không gửi lại và không đổi thông báo. Hết 8 lần thử thì báo "Đưa màn hình này cho nhân viên: nhân viên đối chiếu số hóa đơn … và trao quà ngay trên trang admin" (không còn cảnh báo đỏ).
- flow-v2.js (v2.2): sau `bill` thành công, lệnh phụ `claim 999` lỗi thì bỏ qua (hóa đơn đã nằm trong sheet, admin vẫn có nút TRAO QUÀ nhờ admin/manual.js v51).
- index.html: share-fix.js?v=52, flow-v2.js?v=3, gate-fix.js?v=2. admin/index.html: manual.js?v=5 (chỉ tăng số để tải lại bản v51 có nút TRAO QUÀ).
- Đã thử share-fix.js với máy chủ giả lập (Playwright): thành công, trả "đã nhập thông tin", đã ghi nhận trước (không gọi), lỗi mạng liên tục (thông báo mềm). Chưa thử trên iPhone thật.

## Việc người dùng nên làm
1. (Khuyên làm) Apps Script: dán đè FlowV2.gs mới nhất từ repo vongquay → Triển khai → Quản lý triển khai → Sửa → Phiên bản mới. Khi đó nhập hóa đơn xong là 'Chưa trao' + tên "Khách không SĐT" ngay.
2. Đóng hẳn trang admin rồi mở lại; lượt đang kẹt "Khách đang nhập thông tin…" sẽ có nút 🎁 TRAO QUÀ (gọi confirm manual:1, cần Code.gs v45+).
3. Kiểm tra Vercel đã deploy commit v52 (mục Deployments).

## Chưa làm / lưu ý
- Rủi ro đua lại nhiều lần trước khi nhập hóa đơn (luồng v2) vẫn như HANDOFF trước.
- Nếu vẫn lỗi trên iPhone: nhờ chụp màn hình sau khi bấm XÁC NHẬN hóa đơn và tab Tất cả trong admin.

## Quy ước
- Mỗi lần sửa file JS phải tăng `?v=` trong index.html / admin/index.html.
- Không sửa game.js; vá bằng file nạp sau.

---
# HANDOFF v53 – Nút TRAO QUÀ bắt buộc trên màn hình khách (11/12/2026 ~18h)

Yêu cầu người dùng: bỏ lỗi "Đang ghi nhận quà", chia sẻ xong không được mất nút trao quà, đua xong BẮT BUỘC có nút trao quà.

## Đã làm
- luutru/trao-btn.js (mới, nạp CUỐI index.html `trao-btn.js?v=1`): khi #rs hiện + có lượt (window.__dcCur, hd khác '__HD_SAU__', không phải ô nhập hóa đơn #bh) → gắn khối #ntb ngay dưới h1: nút "🎁 TRAO QUÀ (nhân viên bấm)" → ô Mã nhân viên → "✅ XÁC NHẬN ĐÃ TRAO" → `api('nvtrao',{tok,hd,ma})`. Thành công → "✅ ĐÃ TRAO QUÀ – Hóa đơn …", nhớ token trong localStorage `dc_trao`, xóa dc_pend/dc_wait. Interval 300ms tự gắn lại nếu màn bị vẽ lại (sau chia sẻ, ảnh ghép xong muộn, gate-fix chống treo). Máy chủ chưa có lệnh → báo "Máy chủ chưa cập nhật (FlowV2.gs)…".
- share-fix.js v53 (`?v=53`): không còn hiện "⏳ Đang ghi nhận quà…" và thông báo lỗi khi gửi claim thất bại (vẫn gửi ngầm); ghi window.__dcCur + localStorage dc_cur ở đầu DCclaim.
- gate-fix.js (`?v=3`): màn chống treo không hiện "Đang ghi nhận"/lỗi.
- vongquay/FlowV2.gs: thêm `API.nvtrao` – kiểm mã = nvCode() (CauHinh MaNV), tìm dòng theo token (cột K) + hóa đơn, đã trao thì trả {da:1}, kiểm kho, trừ SoLuong 1, tên trống thì ghi 'Khách không SĐT'/'999', ghi 'Đã trao' | 'NV tại quầy (màn hình khách)' | thời gian, bump().
- Đã thử bằng Playwright với máy chủ giả lập: nút hiện sau khi đua, còn sau khi chia sẻ, mã sai báo lỗi, mã đúng hiện ĐÃ TRAO. Chưa thử Apps Script thật/iPhone thật.

## BẮT BUỘC người dùng làm
1. Apps Script: mở FlowV2.gs mới nhất (repo vongquay) → dán đè toàn bộ vào tệp FlowV2 → Lưu → Triển khai → Quản lý triển khai → Sửa → Phiên bản mới → Triển khai.
2. Sheet CauHinh có dòng Khoa=MaNV, GiaTri=<mã nhân viên> (mã này cũng là "hóa đơn" lượt đua thử của NV). Báo mã cho nhân viên quầy.
3. Vercel đã deploy commit mới → tải lại trang game.

## Lưu ý
- Ai biết MaNV đều trao được trên máy khách; nên đổi mã định kỳ.
- Admin vẫn trao được như cũ (manual.js v51).
