/* gate-fix.js v1 – nạp SAU gate.js. Sửa lỗi link QR ?ch=<cửa hàng> báo "Link cửa hàng không đúng hoặc cửa hàng chưa mở" oan:
   (1) gate.js chỉ kiểm 1 lần ngay khi có dữ liệu đầu tiên (có thể là bản cache cũ trong localStorage 'pub2') rồi khóa nút;
   (2) tên khác nhau chút xíu (dấu gạch, khoảng trắng, dấu câu) thì không khớp.
   Ở đây: kiểm lại liên tục tới 40 giây khi dữ liệu mới về, so khớp lỏng (bỏ dấu, bỏ ký tự không phải chữ/số); khớp thì gỡ lỗi, mở nút, chọn cửa hàng. */
(function(){
var LK='';try{LK=new URLSearchParams(location.search).get('ch')||''}catch(e){}
if(!LK)return;
function loose(s){return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'')}
var key=loose(LK),n=0,tm=setInterval(function(){
 if(++n>133){clearInterval(tm);return}
 var d=window.DC&&window.DC.d&&window.DC.d();if(!d||!d.stores)return;
 var m=d.stores.filter(function(s){return loose(s)===key})[0];
 if(!m&&key.length>=8)m=d.stores.filter(function(s){var k=loose(s);return k.indexOf(key)===0||key.indexOf(k)===0})[0];
 if(!m)return;
 clearInterval(tm);
 var has=((d.prizes||{})[m]||[]).length>0||!!(d.unk&&d.unk[m]);
 var gs=document.getElementById('gs'),ge=document.getElementById('ge'),gb=document.getElementById('gb');
 if(gs)gs.value=m;
 if(!has){if(ge)ge.textContent='Cửa hàng này đã hết quà, xin lỗi bạn';return}
 if(ge)ge.textContent='';
 if(gb)gb.disabled=false;
 try{window.DC.pick(m)}catch(e){}
},300);
})();

/* v2 – CHỐNG TREO màn nhận quà: share-fix.js chờ ghép xong ảnh chiến thắng mới hiện nút; máy yếu/thiếu bộ nhớ có thể không bao giờ xong.
   Quá 3,5 giây vẫn còn chữ "Đang chuẩn bị ảnh" -> hiện ngay tên quà + trạng thái ghi nhận (ảnh xong sau thì màn chia sẻ tự thay vào). */
(function(){
var since=0,okTok='';
function $(i){return document.getElementById(i)}
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function OK(){return '✅ Đã ghi nhận quà! Đưa màn hình này cho nhân viên để nhận quà.'}
function show(box){
 var p=null;try{p=JSON.parse(ls('dc_pend')||'null')}catch(e){}
 var h=box.querySelector('h1'),ten=h?h.textContent:'';
 box.innerHTML="<div class='big'>🎉</div><h2>Chúc mừng bạn!</h2><p>Cọp của bạn đã đội quà về đích</p><h1></h1><p id='tfm' style='font-weight:800'></p><button id='tfr' class='btn' type='button' hidden>🔄 THỬ LẠI</button><button id='tfx' class='btn' type='button' style='background:#6b7280'>Đóng</button>";
 box.querySelector('h1').textContent=ten;
 var m=$('tfm'),r=$('tfr');
 $('tfx').onclick=function(){location.reload()};
 function good(){m.textContent=OK();m.style.color='#0a7a2a';r.hidden=true;
  if(p){okTok=p.r.tok;try{localStorage.setItem('dc_ok',okTok);['dc_pend','dc_pend_img','dc_pend_sh'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}}}
 function save(){
  if(!p||!p.r){m.textContent='Đưa màn hình này cho nhân viên để đối chiếu số hóa đơn và nhận quà.';return}
  if(ls('dc_ok')===p.r.tok){good();return}
  m.textContent='⏳ Đang ghi nhận quà…';r.hidden=true;
  window.api('claim',{sdt:'999',hd:p.hd,tok:p.r.tok}).then(good).catch(function(x){
   if(/đã nhập thông tin/.test(x.message)){good();return}
   m.textContent='⚠️ '+x.message;m.style.color='#b42318';r.hidden=false})}
 r.onclick=save;save()}
setInterval(function(){
 var rs=$('rs');if(!rs||rs.hidden){since=0;return}
 var box=rs.querySelector('.box'),ok=$('okm');
 /* ảnh xong muộn, màn chia sẻ vừa thay vào: giữ nguyên trạng thái đã ghi nhận */
 if(ok&&okTok&&!ok.textContent){ok.textContent=OK();['tg','fm'].forEach(function(i){var e=$(i);if(e)e.hidden=true})}
 if(box.textContent.indexOf('Đang chuẩn bị ảnh')<0){since=0;return}
 if(!since)since=Date.now();else if(Date.now()-since>3500){since=0;show(box)}
},500);
})();
