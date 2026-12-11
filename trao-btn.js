/* trao-btn.js v1 (v53) – nạp CUỐI CÙNG. Đua xong (đã có số hóa đơn) là màn hình khách LUÔN có nút "🎁 TRAO QUÀ (nhân viên bấm)":
   - Không phụ thuộc việc khách chia sẻ Facebook / nhập SĐT / lệnh ghi nhận; chia sẻ xong hay màn hình vẽ lại thì nút tự gắn lại.
   - Nhân viên bấm -> nhập MÃ NHÂN VIÊN (sheet CauHinh, Khoa=MaNV) -> máy chủ trừ kho 1, ghi 'Đã trao' (lệnh 'nvtrao' trong FlowV2.gs, repo vongquay).
   - Đã trao thì màn hình hiện "✅ ĐÃ TRAO QUÀ" (nhớ theo token trên máy), không trao 2 lần.
   Lượt hiện tại lấy từ window.__dcCur / localStorage dc_cur (share-fix.js v53 ghi). */
(function(){
var PH='__HD_SAU__',GK='dc_trao';
function $(i){return document.getElementById(i)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* chỉ lấy lượt của lần hiển thị này (tải lại trang thì share-fix tự hiện lại lượt treo và ghi lại __dcCur) */
function cur(){var c=window.__dcCur;return c&&c.r&&c.r.tok&&c.hd&&c.hd!==PH?c:null}
function given(c){var g=ls(GK);return !!g&&g.split(',').indexOf(c.r.tok)>=0}
function setGiven(c){try{var g=(ls(GK)||'').split(',').filter(Boolean);if(g.indexOf(c.r.tok)<0)g.push(c.r.tok);localStorage.setItem(GK,g.slice(-30).join(','));
 ['dc_pend','dc_pend_img','dc_pend_sh','dc_wait'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}}

var css=document.createElement('style');
css.textContent='#ntb{margin:10px 0 8px;text-align:center}#ntb .ntgo{background:#0a7a2a!important;color:#fff!important;font-size:19px;font-weight:900}'+
'#ntb input{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:12px;font-size:18px;text-align:center;border:3px solid #0a7a2a;border-radius:12px}'+
'#ntb .ntok{font-size:22px;font-weight:900;color:#0a7a2a;background:#e7f7ec;border:3px solid #0a7a2a;border-radius:14px;padding:12px}'+
'#ntb .nte{color:#b42318;font-weight:700;min-height:1em;margin:4px 0}';
document.head.appendChild(css);

function okHtml(c){return "<div class='ntok'>✅ ĐÃ TRAO QUÀ<br><span style='font-size:15px'>Hóa đơn "+esc(c.hd)+"</span></div>"}
function build(box,c){
 var w=document.createElement('div');w.id='ntb';w.setAttribute('data-tok',c.r.tok);
 if(given(c)){w.innerHTML=okHtml(c)}
 else{
  w.innerHTML="<button type='button' class='btn ntgo'>🎁 TRAO QUÀ (nhân viên bấm)</button>"+
   "<div class='ntf' hidden><input type='password' autocomplete='off' placeholder='Mã nhân viên' aria-label='Mã nhân viên'><p class='nte'></p>"+
   "<button type='button' class='btn ntc' style='background:#0a7a2a;color:#fff'>✅ XÁC NHẬN ĐÃ TRAO</button></div>";
  var go=w.querySelector('.ntgo'),f=w.querySelector('.ntf'),inp=w.querySelector('input'),e=w.querySelector('.nte'),cb=w.querySelector('.ntc');
  go.onclick=function(){f.hidden=!f.hidden;if(!f.hidden)setTimeout(function(){inp.focus()},50)};
  inp.onkeydown=function(ev){if(ev.key==='Enter')cb.click()};
  cb.onclick=function(){
   var ma=inp.value.trim();if(!ma){e.textContent='Nhập mã nhân viên';return}
   e.textContent='';cb.disabled=true;cb.textContent='⏳ Đang trao…';
   window.api('nvtrao',{tok:c.r.tok,hd:c.hd,ma:ma}).then(function(){setGiven(c);w.innerHTML=okHtml(c)}).catch(function(x){
    var m=String(x&&x.message||'');
    if(/Yêu cầu không hợp lệ/.test(m))m='Máy chủ chưa cập nhật (FlowV2.gs). Tạm thời trao trên trang admin: hóa đơn '+c.hd;
    e.textContent=m;cb.disabled=false;cb.textContent='✅ XÁC NHẬN ĐÃ TRAO'})}}
 /* đặt ngay dưới tên quà cho nhân viên dễ thấy */
 var h=box.querySelector('h1');if(h&&h.parentNode===box)box.insertBefore(w,h.nextSibling);else box.appendChild(w)}

setInterval(function(){
 var rs=$('rs');if(!rs||rs.hidden)return;
 var box=rs.querySelector('.box'),c=cur();if(!box||!c)return;
 if(box.querySelector('#bh'))return;/* đang ở ô nhập số hóa đơn: chưa có hóa đơn thì chưa trao */
 var w=$('ntb');
 if(w&&box.contains(w)&&w.getAttribute('data-tok')===c.r.tok)return;
 if(w)w.remove();
 build(box,c)},300);
})();
