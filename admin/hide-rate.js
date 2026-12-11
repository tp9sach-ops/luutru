/* admin/hide-rate.js – nạp CUỐI CÙNG (sau pin.js). Ẩn mọi con số TỶ LỆ trúng (trọng số, % tự động, xác suất thật, gợi ý %, dự báo kho,
   so sánh tỷ lệ quay với trúng thực tế) với người KHÔNG phải quản lý tổng (admin cửa hàng, nhân viên đăng nhập SĐT).
   Quản lý tổng (U.mgr) vẫn thấy đầy đủ. Chỉ ẩn trên giao diện: các ô nhập tỷ lệ vẫn nằm trong trang (display:none) để nút Lưu giữ nguyên giá trị cũ.
   LƯU Ý: đây là ẩn ở trình duyệt; máy chủ vẫn trả tỷ lệ trong adminAll (cần cho các tính toán khác của admin). */
(function(){
function staff(){return !!U&&!U.mgr}
function hide(e){if(e)e.style.display='none'}

/* Cột có tiêu đề Tỷ lệ / Trọng số / Xác suất / Trúng thực tế: ẩn (không xóa, để ô nhập tỷ lệ vẫn còn trong trang) */
function cols(root){
 root.querySelectorAll('table').forEach(function(t){
  var h=t.rows[0];if(!h)return;var idx=[],i;
  for(i=0;i<h.cells.length;i++){var c=h.cells[i];if(c.tagName=='TH'&&/^(tỷ lệ|trọng số|xác suất|trúng thực tế)/i.test(c.textContent.trim()))idx.push(i)}
  if(!idx.length)return;
  for(var r=0;r<t.rows.length;r++){var row=t.rows[r];if(row.cells.length!=h.cells.length)continue;idx.forEach(function(k){hide(row.cells[k])})}
 })
}

/* Mục "Tỷ lệ quay vs trúng thực tế" trong Thống kê: bỏ cả mục */
function secs(root){
 root.querySelectorAll('h3').forEach(function(h){
  if(!/Tỷ lệ quay vs trúng/i.test(h.textContent))return;
  var n=h.nextElementSibling,rm=[h];
  while(n&&n.tagName!='H3'){rm.push(n);n=n.nextElementSibling}
  rm.forEach(function(x){x.remove()})
 })
}

/* Thẻ quà VIP: ẩn % nhập vào, % tự động, gợi ý %, dự báo */
function vip(root){
 root.querySelectorAll('.vg>div').forEach(function(d){if(/^(% nhập vào|% tự động|Gợi ý %)/.test(d.textContent.trim()))hide(d)});
 root.querySelectorAll('.vf>div').forEach(function(d){var l=d.querySelector('label');if(l&&/% nhập vào/.test(l.textContent))hide(d)});
 root.querySelectorAll('.vx,[data-a=useSug]').forEach(hide)
}

/* Kiểm tra quy tắc: bỏ dự báo kho (lộ xác suất), bỏ bộ quy tắc (có điều C2/C3 nói về trọng số), bỏ ghi chú xác suất */
function rules(root){
 root.querySelectorAll('[data-a=rkFc],#rkfc,details.rkd').forEach(function(e){e.remove()});
 root.querySelectorAll('p.hint').forEach(function(p){if(/Xác suất thật = trọng số/.test(p.textContent))p.remove()});
 root.querySelectorAll('.al').forEach(function(a){if(/lệch nhiều so với tỷ lệ quay/.test(a.textContent))a.remove()})
}

/* Thay các cụm chữ có nhắc tỷ lệ bằng cách nói trung tính */
var TXT=[
 [/tỷ lệ cấu hình = 0/gi,'đang đóng'],
 [/Tỷ lệ = 0/g,'Đang đóng'],
 [/Tỷ lệ là trọng số, hệ thống tự chia lại cho đủ 100% theo các quà còn hàng\. ?/g,''],
 [/Tỷ lệ trúng & số lượng/g,'Số lượng'],
 [/bảng tỷ lệ \+ số lượng và dự báo kho/g,'bảng số lượng kho']
];
function txt(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];
 while(n=w.nextNode())L.push(n);
 L.forEach(function(t){
  var s=t.nodeValue,o=s;
  TXT.forEach(function(p){s=s.replace(p[0],p[1])});
  if(s!==o)t.nodeValue=s
 })
}

function clean(){
 if(!staff())return;var v=document.getElementById('v');if(!v)return;
 secs(v);cols(v);vip(v);rules(v);txt(v)
}

/* Móc vào các màn có hiện tỷ lệ: Quà tặng (vG), Thống kê (vX), Kiểm tra quy tắc (vR), Quà VIP (vV) */
['vG','vX','vR','vV'].forEach(function(n){
 var o=window[n];if(typeof o!='function')return;
 window[n]=function(){var r=o.apply(this,arguments);try{clean()}catch(e){}return r}
});
try{clean()}catch(e){}
})();
