/* admin/vipsw.js – nạp SAU v41.js.
   (1) Công tắc BẬT/TẮT quà VIP toàn hệ thống (chỉ quản lý tổng bấm được). TẮT = mọi quà VIP ở MỌI cửa hàng có tỷ lệ 0%, không ai trúng được.
   (2) Mục "👑 Quà VIP": thống kê số quà VIP đã tặng theo từng cửa hàng + cửa hàng nào đã KHÓA quà VIP vì đã có người trúng.
   Cần Code.gs mới (vongquay) đã triển khai lại: adminAll trả cfg.VipOn, saveCfg nhận khóa VipOn.
   "Quà VIP" = quà được tích ô VIP ở mục 🎄 Quà tặng (đúng định nghĩa của máy chủ). Không sửa admin.js: móc vào bằng cách gán lại R/allowed/vG/vipClosed/rkWhy. */
(function(){var t=document.createElement('style');t.textContent='.vsw{border:2px solid #e0b100;border-radius:12px;padding:14px;margin:0 0 14px;background:#fffdf2}.vsw.off{border-color:#e0a0a0;background:#fdf1f1}.vsw h3{margin:0 0 6px}.vsw .st{display:inline-block;padding:4px 14px;border-radius:999px;font-weight:800;font-size:15px;background:#eef9f0;color:#14732b;margin:4px 0 8px}.vsw.off .st{background:#fdecec;color:#9b1c1c}.vsw p{margin:6px 0;font-size:13.5px;line-height:1.5}.vsb{width:100%;padding:14px;border-radius:12px;font-size:16px;font-weight:800;border:0;color:#fff;background:#b00020;cursor:pointer;margin:6px 0}.vsw.off .vsb{background:#14732b}.vsb:disabled{opacity:.6}.vsl td,.vsl th{vertical-align:top}.vsl .l{white-space:nowrap}';document.head.appendChild(t)})();

TN.v='qua-vip';TR['qua-vip']='v';
var _vsAllowed=allowed;allowed=function(t){return t=='v'?!!(U.mgr||U.own):_vsAllowed(t)};
var _vsR=R;R=function(){
 if(T!='v')return _vsR();
 document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t==T)});
 if(!AD){ld();ensureA();return}
 vV()
};

/* ---------- Trạng thái công tắc (lấy từ máy chủ qua adminAll.cfg.VipOn) ---------- */
function vsKnown(){return !!(AD&&AD.cfg&&AD.cfg.VipOn!==undefined)}   /* false = máy chủ còn Code.gs cũ */
function vsOff(){return !!(AD&&AD.cfg&&AD.cfg.VipOn===false)}

/* Công tắc TẮT → mọi quà VIP bị coi là đóng (0%) ở mọi chỗ trong admin: Quà tặng, Thống kê, Kiểm tra quy tắc */
var _vsClosed=vipClosed;
vipClosed=function(q){if(q&&q.vip&&vsOff())return 'đang TẮT toàn hệ thống (công tắc ở mục 👑 Quà VIP) → 0%';return _vsClosed(q)};
var _vsWhy=rkWhy;
rkWhy=function(p,t){var w=_vsWhy(p,t);return(!w&&p&&p.vip&&vsOff())?'Quà VIP đang TẮT toàn hệ thống':w};
var _vsGl=rkGlobal;
rkGlobal=function(){var h=_vsGl();return vsOff()?'<div class=alb><div class="al mid">⛔ Quà VIP đang TẮT toàn hệ thống – mọi quà VIP đang 0% (bật lại ở mục 👑 Quà VIP).</div></div>'+h:h};
var _vsVG=vG;
vG=function(){_vsVG();if(!ST||!vsOff())return;var d=document.createElement('div');d.className='vwarn';d.innerHTML='⛔ Quà VIP đang TẮT toàn hệ thống: mọi quà VIP đang có tỷ lệ 0%. Bật lại ở mục 👑 Quà VIP.';var v=$('v');v.insertBefore(d,v.firstChild)};

/* ---------- Trạng thái từng quà VIP ---------- */
function vsState(p){
 if(vsOff())return{k:'sys',t:'⛔ TẮT toàn hệ thống – 0%'};
 if(!p.bat)return{k:'off',t:'⚪ Quà đang tắt'};
 var w=_vsClosed(p);
 if(w){
  if(p.sln>0&&(p.td||0)>=p.sln)return{k:'lock',t:'🔒 Đã khóa hôm nay – đã có người trúng đủ '+p.sln+' quà (sáng mai mở lại)'};
  return{k:'time',t:'⏳ '+w.charAt(0).toUpperCase()+w.slice(1)}
 }
 if(availOf(p)<=0)return(p.won>0)?{k:'lock',t:'🔒 Đã khóa – đã có người trúng, hết suất (kho '+(p.sl||0)+', chờ trao '+pendOf(p)+')'}:{k:'off',t:'⚪ Kho = 0'};
 if(!(p.tyle>0))return{k:'off',t:'⚪ Tỷ lệ = 0'};
 return{k:'open',t:'🟢 Đang mở'}
}
function vsData(){
 var by={},order=[];
 var get=function(s){return by[s]||(order.push(s),by[s]={s:s,P:[],n:0,given:0,won:0,pend:0,td:0,nOpen:0,nLock:0})};
 AD.stores.forEach(function(x){if(!ST||x.ten==ST)get(x.ten)});
 AD.prizes.forEach(function(p){
  if(!p.vip||(ST&&p.store!=ST))return;
  var o=get(p.store),st=vsState(p);
  o.P.push({p:p,st:st,init:p.sb>0?p.sb:((p.sl||0)+(p.given||0)),pend:pendOf(p),av:Math.max(0,availOf(p))});
  o.n++;o.given+=p.given||0;o.won+=p.won||0;o.pend+=pendOf(p);o.td+=p.td||0;
  if(st.k=='open')o.nOpen++;if(st.k=='lock')o.nLock++
 });
 return order.map(function(s){return by[s]})
}
function vsLabel(o){
 if(!o.n)return '—';
 if(vsOff())return '⛔ TẮT toàn hệ thống';
 if(o.nLock&&!o.nOpen)return '🔒 Đã khóa quà VIP (đã có người trúng)';
 if(o.nLock)return '🔒 Khóa '+o.nLock+'/'+o.n+' quà VIP · '+o.nOpen+' đang mở';
 return o.nOpen?'🟢 Đang mở':'⚪ Không mở (đang tắt / chưa tới hạn / hết hạn)'
}

/* ---------- Giao diện ---------- */
function vsCard(){
 if(!vsKnown())return '<div class=vwarn>⚠️ Máy chủ chưa cập nhật Code.gs mới nên chưa có công tắc quà VIP. Hãy dán Code.gs mới (repo vongquay) vào Apps Script, triển khai phiên bản mới rồi tải lại trang. Bảng thống kê bên dưới vẫn xem được.</div>';
 var off=vsOff();
 return '<div class="vsw'+(off?' off':'')+'"><h3 style="margin-top:0">👑 Công tắc quà VIP – toàn hệ thống</h3><div class=st>'+(off?'⛔ ĐANG TẮT':'🟢 ĐANG BẬT')+'</div>'
  +'<p>'+(off?'<b>Mọi quà VIP ở TẤT CẢ cửa hàng đang có tỷ lệ 0%</b> – khách đua không thể trúng quà VIP; các quà thường tự chia lại cho đủ 100%. Cửa hàng chỉ có quà VIP sẽ báo "hết quà".':'Quà VIP đang chạy theo cấu hình riêng của từng cửa hàng (tỷ lệ, kho, thời gian chạy, số quà ra mỗi ngày).')+'</p>'
  +(U.mgr?'<button id=vsb class=vsb data-a="vsToggle">'+(off?'🟢 BẬT quà VIP cho toàn hệ thống':'⛔ TẮT quà VIP toàn hệ thống (tỷ lệ = 0%)')+'</button>':'<p class=hint>Chỉ quản lý tổng mới bật/tắt được công tắc này.</p>')
  +'<p class=hint>Bật/tắt có hiệu lực ngay ở máy chủ. Cấu hình từng quà VIP (kho, thời gian chạy, số ra mỗi ngày) được giữ nguyên; khách đã trúng quà VIP trước đó vẫn được trao bình thường. Cọp quà VIP vẫn hiện trên đường đua nhưng không thể về nhất khi công tắc TẮT.</p></div>'
}
function vV(){
 var rows=vsData(),withV=rows.filter(function(o){return o.n}),noV=rows.filter(function(o){return !o.n});
 withV.sort(function(a,b){return b.given-a.given||String(a.s).localeCompare(String(b.s),'vi')});
 var tg=0,tw=0,tp=0,sg=0,sl=0;
 withV.forEach(function(o){tg+=o.given;tw+=o.won;tp+=o.pend;if(o.given>0)sg++;if(o.nLock>0)sl++});
 var h='<h3 style="margin-top:0">👑 Quà VIP'+(ST?' – '+esc(ST):'')+'</h3>'+vsCard()
  +'<button class=sm data-a="vsRefresh">🔄 Làm mới</button>'
  +"<div class=kp><div><b>"+tg+"</b><span>Quà VIP đã tặng (đã trao)</span></div><div><b>"+tw+"</b><span>Đã trúng (kể cả chờ trao)</span></div><div><b>"+tp+"</b><span>Chờ trao</span></div><div><b>"+sg+"</b><span>Cửa hàng đã tặng quà VIP</span></div><div><b>"+(vsOff()?'—':sl)+"</b><span>Cửa hàng đã khóa quà VIP</span></div></div>";
 if(!withV.length){
  h+='<p class=hint>Chưa có quà VIP nào'+(ST?' ở cửa hàng này':'')+'. Vào mục 🎄 Quà tặng, tích ô <b>VIP</b> ở dòng quà rồi bấm Lưu.</p>'
 }else{
  h+='<h3>🏬 Theo cửa hàng</h3><div class=tbl><table class=vsl><tr><th>Cửa hàng</th><th class=n>Số quà VIP</th><th class=n>Đã tặng</th><th class=n>Đã trúng</th><th class=n>Chờ trao</th><th class=n>Trúng hôm nay</th><th>Trạng thái</th></tr>'
   +withV.map(function(o){return '<tr><td class=l><span class=rkc data-a="pickS" data-i="'+esc(o.s)+'">🏬 '+esc(o.s)+'</span></td><td class=n>'+o.n+'</td><td class=n><b>'+o.given+'</b></td><td class=n>'+o.won+'</td><td class=n>'+o.pend+'</td><td class=n>'+o.td+'</td><td>'+vsLabel(o)+'</td></tr>'}).join('')
   +'</table></div>'
   +(noV.length?'<p class=hint>Chưa có quà VIP: '+noV.map(function(o){return esc(o.s)}).join(', ')+'.</p>':'')
  +'<h3>🎁 Chi tiết từng quà VIP</h3><div class=tbl><table class=vsl><tr><th>Cửa hàng</th><th>Quà VIP</th><th class=n>Ban đầu</th><th class=n>Đã tặng</th><th class=n>Đã trúng</th><th class=n>Chờ trao</th><th class=n>Còn quay được</th><th class=n>Hôm nay</th><th>Trạng thái</th></tr>'
   +withV.map(function(o){return o.P.map(function(r){var p=r.p;return '<tr><td>'+esc(p.store)+'</td><td>'+esc(p.ten)+'</td><td class=n>'+r.init+'</td><td class=n><b>'+(p.given||0)+'</b></td><td class=n>'+(p.won||0)+'</td><td class=n>'+r.pend+'</td><td class=n>'+r.av+'</td><td class=n>'+(p.td||0)+(p.sln>0?' / '+p.sln:'')+'</td><td>'+r.st.t+'</td></tr>'}).join('')}).join('')
   +'</table></div>'
 }
 $('v').innerHTML=h+'<p class=hint><b>Đã tặng</b> = nhân viên đã bấm TRAO QUÀ. <b>Đã trúng</b> gồm cả lượt đang chờ trao. <b>🔒 Khóa</b> = quà VIP đã có người trúng và hiện không còn suất để quay: hoặc đã ra đủ số quà trong ngày (sáng hôm sau tự mở lại), hoặc đã hết suất trong kho (kể cả suất đang chờ trao). Số liệu lấy theo toàn bộ lịch sử đua.</p>'
}

/* ---------- Thao tác ---------- */
var VSB=0;
async function vsToggle(){
 if(!U.mgr||VSB||!vsKnown())return;
 var off=vsOff();
 if(!confirm(off?'BẬT lại quà VIP cho toàn hệ thống? Quà VIP sẽ ra lại theo cấu hình từng cửa hàng.':'TẮT quà VIP toàn hệ thống? Mọi quà VIP ở TẤT CẢ cửa hàng sẽ có tỷ lệ 0% ngay lập tức, khách không thể trúng. Cấu hình từng quà VIP được giữ nguyên, bật lại là chạy tiếp.'))return;
 VSB=1;var b=$('vsb');if(b){b.disabled=true;b.textContent='⏳ Đang lưu...'}
 try{await call('saveCfg',{k:'VipOn',v:off});AD.cfg.VipOn=off}catch(e){alert(e.message)}
 VSB=0;R()
}
function vsRefresh(){AD=null;ld();loadA()}
