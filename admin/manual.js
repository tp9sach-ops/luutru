/* v51 – admin/manual.js (nạp CUỐI CÙNG). Lượt đã có số hóa đơn là có nút TRAO QUÀ ngay, kể cả còn ở trạng thái "Chờ nhập thông tin"
   (khách không cần chia sẻ hay nhập SĐT). Với lượt đó gọi 'confirm' kèm manual:1 + nv (Code.gs v45 trở lên); sheet ghi "<tên admin> (xác nhận thủ công)".
   Mục Trao thưởng tự tải lại mỗi 15 giây để lượt mới hiện ra mà không cần bấm gì.
   v47: lượt đua do nhân viên nhập MÃ NHÂN VIÊN hiện nhãn "🔑 Mã NV" để đối soát; vẫn là lượt thật. */
var _cardM=card,_cfM=cf;
card=function(r){
 var h=_cardM(r);
 if(r.nv)h=h.replace('<b>🎁 ','<b>🔑 Mã NV (không có hóa đơn) · 🎁 ');
 /* v53: đua xong là có lượt ngay, khách có thể chưa nhập hóa đơn */
 if(!r.hd)h=h.replace('Hóa đơn: <b></b>','Hóa đơn: <i>khách chưa nhập</i>');
 if(r.tt!='Chờ nhập thông tin'||!r.hd)return h;
 return h.replace("<div class='rc '>","<div class='rc w'>").replace(/<div class=['"]?hint['"]?><i>[\s\S]*?<\/i><\/div>/,"<button class='go' data-a='cf' data-i='"+r.r+"'>🎁 TRAO QUÀ</button>")
};
cf=async function(r){
 var x=H.find(function(y){return y.r==r});if(!x)return;
 if(x.tt!='Chờ nhập thông tin')return _cfM(r);
 if(!confirm('Đối chiếu hóa đơn '+x.hd+' - quà: '+x.qua+'. Xác nhận ĐÃ TRAO QUÀ (quà sẽ bị trừ khỏi kho cửa hàng)?'))return;
 var o1=x.tt,o2=x.ng;x.tt='Đã trao';x.ng=U.ten+' (xác nhận thủ công)';hr();
 try{await call('confirm',{r:+r,hd:x.hd,nv:U.ten,manual:1});PN=-1;poll()}
 catch(e){x.tt=o1;x.ng=o2;hr();alert(e.message)}
};
setInterval(function(){if(U&&T=='h'&&!document.hidden&&H&&Date.now()-HT>15000&&$('ht'))loadH()},3000);
