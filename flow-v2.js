/* v2.4: gửi 'raced' ngay khi bấm BẮT ĐẦU, nhớ trong máy (dc_q) và gửi lại đến khi máy chủ nhận (tải lại, mất mạng, chuyển app).
   Admin thấy quà ngay (chờ hóa đơn); khách XÁC NHẬN hóa đơn thì admin có nút TRAO QUÀ.
   LUỒNG v2: vào trang thấy ngay đường đua + nút BẮT ĐẦU -> đua -> trúng quà -> NHẬP SỐ HÓA ĐƠN -> nhân viên TRAO QUÀ được ngay (chia sẻ là tùy chọn).
   v2.1: lấy sẵn kết quả đua trước khi bấm để bấm BẮT ĐẦU là chạy ngay.
   Cần Apps Script có thêm tệp FlowV2.gs (repo vongquay): lệnh 'racetry', 'bill', và 'pub' trả hdSau:true.
   Máy chủ CHƯA triển khai bản mới (không có cờ hdSau) -> tự quay về cổng cũ (nhập hóa đơn trước), game không bị hỏng.
   Nạp SAU share-fix.js. Không sửa game.js: đổi lệnh 'race' thành 'racetry' qua window.api. */
(function(){
var PH='__HD_SAU__',WK='dc_wait',TTL=30*60e3,mode='wait',starting=false,restored=false;
var $=function(i){return document.getElementById(i)},root=document.documentElement,gate=$('gate');
var go=$('go'),card=document.querySelector('.card'),stage=document.querySelector('.stage');
var LK='';try{LK=new URLSearchParams(location.search).get('ch')||''}catch(e){}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function loose(s){return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'')}
function data(){return window.DC&&window.DC.d&&window.DC.d()}
function er(m){var e=$('er');if(e)e.textContent=m||''}

var css=document.createElement('style');
css.textContent='.v2 .card{display:block!important}.v2 .card>*{margin-bottom:6px}.v2 .card .err:empty{display:none}.v2 .card .row,.v2 #hd,.v2 #sp,.v2 #st{display:none!important}'+
'.v2 body:not(.racing) .card{overflow:visible;position:relative;z-index:8}'+
'.card .gsr{position:relative}.card #gs{font-weight:700}'+
'.card #gl{position:absolute;top:auto;margin:0;left:0;right:0;bottom:calc(100% + 6px);max-height:240px;overflow-y:auto;background:#fffaf0;border:3px solid #ffd27a;border-radius:14px;z-index:30;text-align:left}'+
'.card .gi{padding:11px 14px;font-weight:700;color:#3b1d0a;border-bottom:1px solid #f0dfbd;cursor:pointer}.card .gi.off,.card .gi.none{color:#a08a78}'+
'.v2lk{font-weight:800;font-size:18px;color:#ffd27a;text-align:center}';
document.head.appendChild(css);

var b=document.createElement('button');b.type='button';b.id='go0';b.className='btn gostart';b.textContent='🏁 BẮT ĐẦU ĐUA!';
stage.appendChild(b);

/* tên cửa hàng hợp lệ đang được chọn (link QR ?ch= khóa cứng cửa hàng) */
function store(){
 var d=data();if(!d)return'';var l=d.stores||[],gs=$('gs');
 var key=loose(LK||(gs?gs.value:''));if(!key)return'';
 var m=l.filter(function(s){return loose(s)===key})[0];
 if(!m&&LK&&key.length>=8)m=l.filter(function(s){var k=loose(s);return k.indexOf(key)===0||key.indexOf(k)===0})[0];
 return m||''}

function adopt(){
 if(mode==='v2')return;mode='v2';
 if(gate&&gate.parentNode)gate.parentNode.removeChild(gate);
 if(LK){var n=document.createElement('div');n.className='v2lk';n.textContent='🏬 '+LK;card.insertBefore(n,card.firstChild)}
 else if(gate){var gsr=gate.querySelector('.gsr');if(gsr){card.insertBefore(gsr,card.firstChild);
   var gs=gsr.querySelector('#gs');
   try{var last=localStorage.getItem('dc_st');if(last&&!gs.value)gs.value=last}catch(e){}
   gs.addEventListener('click',function(){gs.select()});
   gs.addEventListener('input',function(){er('')})}}}
function legacy(){if(mode!=='wait')return;mode='legacy';root.classList.remove('v2');b.remove()}

var api0=window.api;
/* ===== Hàng đợi ghi lượt đua lên trang admin ===== */
var QK='dc_q',QTTL=6*3600e3,sending={};
function qAll(){try{return(JSON.parse(localStorage.getItem(QK)||'[]')||[]).filter(function(q){return q&&q.tok&&Date.now()-q.t<QTTL})}catch(e){return[]}}
function qSave(l){try{localStorage.setItem(QK,JSON.stringify(l.slice(-5)))}catch(e){}}
var mem={};/* phòng khi máy chặn localStorage */
function qAdd(tok){if(!tok)return;mem[tok]=mem[tok]||Date.now();var l=qAll();if(!l.some(function(q){return q.tok===tok})){l.push({tok:tok,t:Date.now()});qSave(l)}qSend()}
function qDrop(tok){delete mem[tok];qSave(qAll().filter(function(q){return q.tok!==tok}))}
function qList(){var o={};qAll().forEach(function(q){o[q.tok]=1});Object.keys(mem).forEach(function(k){o[k]=1});return Object.keys(o)}
function qSend(){qList().forEach(function(tok){
 if(sending[tok]&&Date.now()-sending[tok]<20000)return;
 sending[tok]=Date.now();
 api0('raced',{tok:tok}).then(function(){delete sending[tok];qDrop(tok)},function(x){delete sending[tok];
  /* máy chủ từ chối hẳn (quá hạn, hết quà, chưa có lệnh) thì thôi; lỗi mạng thì giữ lại để gửi tiếp */
  if(/Yêu cầu không hợp lệ|quá hạn|vừa hết/.test(String(x&&x.message||'')))qDrop(tok)})})}
setInterval(qSend,4000);
window.addEventListener('online',qSend);
document.addEventListener('visibilitychange',function(){
 if(!document.hidden){qSend();return}
 try{if(navigator.sendBeacon)qList().forEach(function(tok){navigator.sendBeacon(window.CFG.API,new Blob([JSON.stringify({a:'raced',tok:tok})],{type:'text/plain'}))})}catch(e){}});
setTimeout(qSend,0);
/* lấy sẵn lượt đua (máy chủ chưa ghi gì) -> bấm là chạy ngay, không phải chờ mạng */
var pre=null;
function prefetch(s){
 if(pre&&pre.s===s&&Date.now()-pre.t<120000)return;
 var x=pre={s:s,t:Date.now(),bad:false};x.p=api0('racetry',{store:s});x.p.catch(function(){x.bad=true})}
window.api=function(a,d){
 if(a==='race'&&d&&d.hd===PH){var x=pre;pre=null;var fresh=function(){return api0('racetry',{store:d.store})};
  return(x&&x.s===d.store&&!x.bad&&Date.now()-x.t<300000?x.p.catch(fresh):fresh()).then(function(r){qAdd(r&&r.tok);return r})}
 var p=api0.apply(this,arguments);
 if(a==='pub')p=p.then(function(x){if(x&&x.hdSau)adopt();else legacy();return x});
 return p};
try{var c=JSON.parse(localStorage.getItem('dc_pub2')||'null');if(c&&c.hdSau)adopt()}catch(e){}

/* đếm ngược cũ có nút BẮT ĐẦU thứ hai: khách đã bấm rồi nên tự bấm hộ */
function autoGo(){var n=0,t=setInterval(function(){
 if(++n>250){clearInterval(t);return}
 if(go&&!go.hidden&&go.onclick){clearInterval(t);go.click()}},120)}

b.onclick=function(){
 if(mode!=='v2'||!data()){er('Đang tải dữ liệu, vui lòng đợi vài giây rồi bấm lại');return}
 var s=store();
 if(!s){er(LK?'Link cửa hàng không đúng hoặc cửa hàng chưa mở, vui lòng báo nhân viên':'Vui lòng chọn cửa hàng ở ô bên dưới (gõ tên rồi bấm vào tên cửa hàng)');return}
 var d=data();if(!(((d.prizes||{})[s]||[]).length||(d.unk&&d.unk[s]))){er('Cửa hàng này đã hết quà, xin lỗi bạn');return}
 er('');starting=true;b.disabled=true;b.textContent='⏳ Đang vào đua…';
 function restore(){starting=false;b.disabled=false;b.textContent='🏁 BẮT ĐẦU ĐUA!'}
 var cur='';try{cur=localStorage.getItem('dc_st')}catch(e){}
 if(cur!==s)window.DC.pick(s);/* đã chọn rồi thì không dựng lại cảnh 3D */
 window.DC.start(PH,function(m){restore();if(m){er(m);return}autoGo()})};

/* ===== Bước nhập số hóa đơn sau khi trúng quà ===== */
function wGet(){try{var w=JSON.parse(localStorage.getItem(WK)||'null');if(w&&w.r&&w.r.tok&&Date.now()-w.t<TTL)return w}catch(e){}return null}
function wClear(){try{localStorage.removeItem(WK)}catch(e){}}
var claim=window.DCclaim;
/* máy chủ bản cũ vẫn chạy bình thường: lượt chỉ được ghi lúc khách xác nhận hóa đơn */
function billForm(r){
 var rs=$('rs'),box=rs.querySelector('.box'),im=window.DC&&window.DC.img?window.DC.img(r.ten):null;rs.hidden=false;
 if(!wGet())try{localStorage.setItem(WK,JSON.stringify({r:r,t:Date.now()}))}catch(e){}
 box.innerHTML="<div class='big'>🎉</div><h2>Chúc mừng bạn!</h2>"+(im?"<img src='"+esc(im)+"' alt=''>":"")+"<p>Cọp của bạn đã đội quà về đích</p><h1>"+esc(r.ten)+"</h1><p>Nhập số hóa đơn (từ 159.000đ) để nhận quà</p><input id='bh' placeholder='Số hóa đơn' autocomplete='off' aria-label='Số hóa đơn' style='border-color:#ffd27a'><p id='be' class='ge'></p><button id='bb' class='btn' type='button'>✅ XÁC NHẬN</button>";
 var inp=$('bh'),bt=$('bb'),msg=$('be');
 function send(){
  var hd=inp.value.trim();if(!hd){msg.textContent='Vui lòng nhập số hóa đơn';return}
  msg.textContent='';bt.disabled=true;bt.textContent='⏳ Đang kiểm tra hóa đơn…';
  window.api('bill',{tok:r.tok,hd:hd}).then(function(x){
   if(x&&x.trao)return;
   /* máy chủ bản cũ: ghi nhận ngay như khách không để SĐT để hiện nút TRAO QUÀ */
   /* v2.2: hóa đơn đã ghi vào sheet rồi -> admin luôn có nút TRAO QUÀ; lệnh phụ này lỗi mạng cũng không chặn khách */
   return window.api('claim',{sdt:'999',hd:hd,tok:r.tok}).catch(function(){})
  }).then(function(){wClear();try{localStorage.setItem('dc_ok',r.tok)}catch(e){}window.__dcHd=hd;claim(r,hd);done()}).catch(function(x){
   msg.textContent=x.message;bt.disabled=false;
   if(/quá hạn|vừa hết/.test(x.message)){wClear();bt.textContent='🔄 ĐUA LẠI';bt.onclick=function(){location.reload()}}
   else bt.textContent='✅ XÁC NHẬN'})}
 bt.onclick=send;inp.onkeydown=function(e){if(e.key==='Enter')bt.click()}
 raced(r,msg,bt)}
/* v2.3: ĐUA XONG LÀ GHI LƯỢT NGAY (lệnh 'raced', FlowV2.gs v53) -> admin có nút TRAO QUÀ liền; hóa đơn + chia sẻ chỉ bổ sung thông tin.
   Tự thử lại khi mạng yếu; máy chủ chưa có lệnh thì bỏ qua (lượt sẽ ghi lúc nhập hóa đơn như cũ). */
function raced(r,msg,bt){
 var k='dc_rc';try{if(localStorage.getItem(k)===r.tok)return}catch(e){}
 var n=0;(function go(){window.api('raced',{tok:r.tok}).then(function(){try{localStorage.setItem(k,r.tok)}catch(e){}}).catch(function(x){
  var m=String(x&&x.message||'');
  if(/Yêu cầu không hợp lệ/.test(m))return;
  if(/quá hạn|vừa hết/.test(m)){wClear();msg.textContent=m;bt.disabled=false;bt.textContent='🔄 ĐUA LẠI';bt.onclick=function(){location.reload()};return}
  if(++n<8)setTimeout(go,Math.min(8000,1500*n))})})()}
/* màn chia sẻ giữ nguyên, nhưng báo sẵn là đã ghi nhận quà: không bắt chia sẻ hay nhập SĐT */
function done(){var box=$('rs').querySelector('.box'),n=0,t=setInterval(function(){
 var m=$('okm');if(++n>300)clearInterval(t);if(!m||!box.contains(m))return;clearInterval(t);
 m.textContent='✅ Đã ghi nhận quà! Đưa màn hình này cho nhân viên để nhận quà.';
 ['tg','fm'].forEach(function(i){var e=$(i);if(e)e.hidden=true});
 try{localStorage.removeItem('dc_pend');localStorage.removeItem('dc_pend_img');localStorage.removeItem('dc_pend_sh')}catch(e){}},100)}
window.DCclaim=function(r,hd){if(hd===PH)return billForm(r);var v=claim.apply(this,arguments);try{if(r&&localStorage.getItem('dc_ok')===r.tok)done()}catch(e){}return v};

setInterval(function(){
 if(mode!=='v2')return;
 var em=$('empty'),rs=$('rs');
 if(data()&&!starting&&rs.hidden&&!document.body.classList.contains('racing')&&!wGet()){var s=store();if(s)prefetch(s)}
 b.hidden=!starting&&(document.body.classList.contains('racing')||(em&&!em.hidden)||(rs&&!rs.hidden));
 /* tải lại trang khi đã đua xong mà chưa nhập hóa đơn: hiện lại ô nhập, đúng quà đã trúng */
 if(!restored&&data()&&!starting){restored=true;var w=wGet(),pend=null;try{pend=localStorage.getItem('dc_pend')}catch(e){}if(w&&!pend)billForm(w.r)}
},250);
})();
