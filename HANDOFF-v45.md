# HANDOFF v45 – Sửa claim chia sẻ bị hủy (v51) + nút NV xác nhận đã trao thủ công

## Yêu cầu của Tg
1. Khách đua xong bấm chia sẻ nhưng admin không hiện nút TRAO QUÀ (ví dụ hóa đơn 19379, quà Pana): sửa lỗi.
2. Thêm nút cho nhân viên xác nhận ĐÃ TRAO QUÀ khi hệ thống lỗi / khách không kịp bấm: bấm nút -> hiện ô nhập TÊN NHÂN VIÊN -> bấm xác nhận.
3. Đẩy tất cả lên GitHub.

## Nguyên nhân lỗi 1
`share-fix.js` (v50) gửi `claim {share:1}` đúng 1 lần qua `window.api`. Bấm chia sẻ làm trang bị đưa xuống nền (menu chia sẻ / thẻ mới / app Facebook) nên lệnh gửi dở bị hủy; lỗi bị nuốt (`.catch(...shared=false)`), không báo khách, không thử lại. Sheet vẫn "Chờ nhập thông tin" nên admin không hiện nút TRAO QUÀ. Code.gs (`claim` với `share`) đúng.

## Đã làm
- `share-fix.js` (v51): hàm `syncShare` trong `DCclaim` dùng `fetch` có `keepalive`, timeout 25s, tự thử lại tối đa 8 lần (cách quãng 1,5s tăng dần, tối đa 8s), lưu cờ `localStorage.dc_pend_sh` để mở lại trang vẫn gửi tiếp, gửi lại khi quay về trang (`visibilitychange`) hoặc có mạng (`online`), báo trạng thái "Đang ghi nhận quà…" / "Đã ghi nhận" / cảnh báo khi hết lần thử. `pClear` xóa thêm cờ. `index.html` nạp `share-fix.js?v=51`.
- `admin/manual.js` (mới, nạp CUỐI trong `admin/index.html`: `manual.js?v=1`): bọc `card()`. Với lượt "Chờ nhập thông tin" hiện nút "🛠️ NV xác nhận đã trao (khách chưa kịp bấm)"; bấm -> ô nhập tên NV (nhớ tên lần trước trong `localStorage.dc_nv`) + nút "✅ XÁC NHẬN ĐÃ TRAO" / "Hủy"; tên < 2 ký tự bị chặn; có hộp xác nhận; gọi `call('confirm',{r,hd,nv,manual:1})`.
- `Code.gs` (repo **vongquay**): `confirm` cho phép trạng thái "Chờ nhập thông tin" khi `manual:1` và có `nv` >= 2 ký tự; cột NguoiXacNhan ghi `<tên NV> (xác nhận thủ công)`. Vẫn kiểm quyền cửa hàng, kiểm hóa đơn khớp dòng, trừ kho 1 phần quà, báo lỗi nếu kho = 0.
- Nếu khách nhập thông tin sau khi NV đã xác nhận: máy chủ trả "đã nhập thông tin", game coi là thành công (không lỗi).

## Đã kiểm chứng (giả lập, KHÔNG phải Apps Script thật)
- jsdom: chia sẻ gửi thành công ngay (1 lần gọi, hiện ✅, xóa dc_pend); mất mạng 2 lần rồi thành công (3 lần gọi, hiện ✅).
- jsdom: nút NV chỉ hiện ở lượt "Chờ nhập thông tin"; ô tên rỗng bị chặn; gửi đúng `{a:confirm, r, hd, nv, manual:1}`; thẻ chuyển "Đã trao".
- `node --check` đạt cho share-fix.js, manual.js, Code.gs.

## Việc người dùng PHẢI làm
1. **Dán lại Code.gs (repo vongquay) vào Apps Script rồi Triển khai phiên bản MỚI** của web app. Chưa làm bước này thì nút NV báo lỗi "Khách chưa nhập thông tin nhận quà, chưa thể trao".
2. Mở trang đua và trang admin, Ctrl+F5.
3. Thử trên điện thoại thật qua khung Google Sites: đua -> chia sẻ -> kiểm tra sheet KhachQuay chuyển "Chưa trao" và admin hiện TRAO QUÀ; thử thêm nút NV với 1 lượt "Chờ nhập thông tin".

## Lượt đang kẹt (hóa đơn 19379)
Bản vá không tự cứu: dùng nút NV mới (sau khi cập nhật Code.gs) hoặc sửa tay ô trạng thái trên sheet sang "Chưa trao".

## Chưa làm / lưu ý
- Chưa chạy trên Google Sheet / Apps Script thật, chưa thử trên máy thật.
- Chưa thêm quy tắc vào QUY-TAC-VAN-HANH.md và công cụ "Kiểm tra quy tắc" cho thao tác xác nhận thủ công.
- Thống kê hiện gộp lượt xác nhận thủ công vào "Đã trao"; phân biệt được qua cột NguoiXacNhan có hậu tố "(xác nhận thủ công)".
