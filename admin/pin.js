/* admin/pin.js – nạp SAU vipsw.js (cuối cùng).
   Sửa TỶ LỆ trúng bắt buộc nhập MÃ BẢO MẬT trước khi lưu. Áp dụng cho:
   (1) 🎄 Quà tặng → nút "Lưu" ở dòng quà: hỏi mã khi tỷ lệ đổi so với đang lưu, hoặc khi THÊM quà mới (dòng trống cuối bảng).
   (2) 👑 Cập nhật quà VIP → nút "💾 Lưu quà VIP": hỏi mã khi ô "% nhập vào" đổi.
   Chỉ sửa số lượng / tên / bật-tắt / VIP / ngày mà KHÔNG đổi tỷ lệ → không hỏi mã.
   Hỏi mã MỖI LẦN lưu (không nhớ). Đổi mã: sửa PIN_TYLE bên dưới.
   LƯU Ý: đây là chốt chặn ở trình duyệt (chống bấm nhầm / nhân viên sửa bừa). Mã nằm trong file JS công khai của repo,
   nên người rành kỹ thuật vẫn gọi thẳng máy chủ được; muốn chặn cứng phải kiểm mã ở Code.gs (repo vongquay). */
(function(){
var PIN_TYLE='9898';
var busy=false;

/* Hộp nhập mã (ẩn ký tự). Trả Promise<true> nếu đúng mã, <false> nếu Hủy. Sai mã → báo lỗi, cho nhập lại. */
function askPin(){
 return new Promise(function(done){
  var ov=document.createElement('div');
  ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="pinT" style="background:#fff;border-radius:14px;padding:18px;max-width:340px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.3);text-align:center">'
   +'<h3 id="pinT" style="margin:0 0 6px">🔒 Nhập mã bảo mật</h3>'
   +'<p style="margin:0 0 10px;color:#555;font-size:14px">Sửa tỷ lệ trúng cần mã bảo mật.</p>'
   +'<input id="pinIn" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Mã bảo mật" style="width:100%;box-sizing:border-box;font-size:22px;letter-spacing:6px;text-align:center;padding:8px;border:2px solid #bbb;border-radius:10px">'
   +'<p id="pinEr" style="min-height:20px;margin:8px 0;color:#b00020;font-weight:700;font-size:14px" role="alert"></p>'
   +'<div style="display:flex;gap:8px"><button type="button" id="pinNo" style="flex:1;margin:0;padding:12px;border-radius:10px;border:2px solid #bbb;background:#fff;font-weight:700;font-size:15px;touch-action:manipulation">Hủy</button>'
   +'<button type="button" id="pinOk" style="flex:1;margin:0;padding:12px;border-radius:10px;border:0;background:#0b6b3a;color:#fff;font-weight:700;font-size:15px;touch-action:manipulation">Xác nhận</button></div></div>';
  document.body.appendChild(ov);
  var inp=ov.querySelector('#pinIn'),er=ov.querySelector('#pinEr');
  function close(v){document.removeEventListener('keydown',onKey,true);ov.remove();done(v)}
  function ok(){
   if(inp.value===PIN_TYLE){close(true);return}
   er.textContent='❌ Sai mã bảo mật, nhập lại.';inp.value='';inp.focus()
  }
  function onKey(e){if(e.key==='Escape'){e.preventDefault();close(false)}else if(e.key==='Enter'){e.preventDefault();ok()}}
  document.addEventListener('keydown',onKey,true);
  ov.querySelector('#pinOk').onclick=ok;
  ov.querySelector('#pinNo').onclick=function(){close(false)};
  ov.addEventListener('mousedown',function(e){if(e.target===ov)close(false)});
  setTimeout(function(){inp.focus()},0)
 })
}

/* Tỷ lệ ở ô nhập có khác tỷ lệ đang lưu không? Quà mới (chưa lưu) luôn tính là có. */
function rateEdited(i,inputPrefix){
 if(i==='new')return true;
 var p=(typeof findP==='function')?findP(i):AD.prizes.find(function(x){return x.id==i&&x.store==ST});
 var el=document.getElementById(inputPrefix+i);
 if(!p||!el)return true;                       /* không xác định được → cứ hỏi mã cho chắc */
 return Number(el.value)!==Number(p.tyle)
}

function guard(name,inputPrefix){
 var orig=window[name];
 if(typeof orig!=='function')return;
 window[name]=async function(i){
  if(busy)return;
  if(rateEdited(i,inputPrefix)){
   busy=true;
   var okPin=false;try{okPin=await askPin()}finally{busy=false}
   if(!okPin)return;                           /* Hủy / đóng hộp → KHÔNG lưu */
  }
  return orig.apply(this,arguments)
 }
}
guard('sp','t');            /* bảng Quà tặng: ô tỷ lệ id = t<ID> */
guard('saveVip','vt');      /* thẻ Quà VIP: ô "% nhập vào" id = vt<ID> */
})();
