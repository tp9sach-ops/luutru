/* v45 – admin/manual.js (nạp CUỐI CÙNG). Nút "NV xác nhận đã trao" cho lượt còn ở trạng thái "Chờ nhập thông tin"
   (hệ thống lỗi / khách không kịp bấm chia sẻ hoặc nhập SĐT). Bấm -> hiện ô nhập TÊN NHÂN VIÊN -> bấm XÁC NHẬN.
   Gọi máy chủ 'confirm' kèm manual:1 + nv (cần Code.gs bản v45 trong repo vongquay). Quà bị trừ kho như TRAO QUÀ thường; sheet ghi "<tên NV> (xác nhận thủ công)".
   v47: lượt đua do nhân viên nhập MÃ NHÂN VIÊN (máy in bill lỗi, khách thật) hiện nhãn "🔑 Mã NV" để đối soát; vẫn là lượt thật. */
(function(){var t=document.createElement('style');t.textContent='.mf{margin-top:8px;padding:10px;border:1px dashed #d8132f;border-radius:10px;background:#fff6f6}.mf input{margin:0 0 8px}.mf .go{margin-bottom:6px}';document.head.appendChild(t)})();
var MOPEN={},_cardM=card;
card=function(r){
 var h=_cardM(r);
 if(r.nv)h=h.replace('<b>🎁 ','<b>🔑 Mã NV (không có hóa đơn) · 🎁 ');
 if(r.tt!='Chờ nhập thông tin')return h;
 var sv='';try{sv=localStorage.dc_nv||''}catch(e){}
 var b=MOPEN[r.r]
  ?"<div class='mf'><input id='mn"+r.r+"' maxlength='40' placeholder='Tên nhân viên trao quà' value='"+esc(sv)+"'><button class='go' data-a='mdo' data-i='"+r.r+"'>✅ XÁC NHẬN ĐÃ TRAO</button><button class='sm' data-a='mx' data-i='"+r.r+"'>Hủy</button></div>"
  :"<button class='sm' data-a='mo' data-i='"+r.r+"'>🛠️ NV xác nhận đã trao (khách chưa kịp bấm)</button>";
 return h.replace(/<\/div>$/,b+'</div>')
};
function mo(r){MOPEN[r]=1;hr();setTimeout(function(){var e=$('mn'+r);if(e)e.focus()},50)}
function mx(r){delete MOPEN[r];hr()}
async function mdo(r){
 var x=H.find(function(y){return y.r==r}),e=$('mn'+r),nv=e?e.value.trim().replace(/\s+/g,' '):'';
 if(!x)return;
 if(nv.length<2){alert('Vui lòng nhập tên nhân viên trao quà');if(e)e.focus();return}
 if(!confirm('Nhân viên '+nv+' xác nhận ĐÃ TRAO quà "'+x.qua+'" cho hóa đơn '+x.hd+' (khách chưa nhập thông tin). Quà sẽ bị trừ khỏi kho. Xác nhận?'))return;
 try{await call('confirm',{r:+r,hd:x.hd,nv:nv,manual:1});try{localStorage.dc_nv=nv}catch(er){}x.tt='Đã trao';x.ng=nv+' (xác nhận thủ công)';delete MOPEN[r];PN=-1;poll();hr()}
 catch(er){alert(er.message)}
}
