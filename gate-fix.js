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
