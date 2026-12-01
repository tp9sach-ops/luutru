/* admin/rules.js – nạp SAU vip.js. Mục "🛡️ Kiểm tra quy tắc": đối chiếu DỮ LIỆU THẬT với bộ quy tắc trong QUY-TAC-VAN-HANH.md.
   Chỉ ĐỌC dữ liệu (adminAll + hist). Hai nút sửa nhanh: (1) đồng bộ tên chương trình + mức hóa đơn trong Cài đặt (chỉ quản lý tổng);
   (2) thêm dòng quà còn thiếu ở trạng thái TẮT, tỷ lệ 0, kho 0 (không ra quà cho tới khi bạn nhập số lượng + tỷ lệ và bật).
   Logic "quà đang mở" khớp đúng draw()/vipOpen() trong vongquay/Code.gs. Không sửa admin.js: móc vào bằng cách gán lại R/allowed (giống patch.js, vip.js). */
(function(){var t=document.createElement('style');t.textContent='.rkk{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.rkk span{padding:5px 12px;border-radius:999px;font-weight:800;font-size:14px}.rkk .b{background:#fdecec;color:#9b1c1c}.rkk .w{background:#fff6e5;color:#8a5a00}.rkk .o{background:#eef9f0;color:#14732b}.rkr{font-size:11px;font-weight:800;opacity:.65;margin-right:6px}.rkt td.c,.rkt th.c{text-align:center}.rkt .off td{color:#888}.rkd{background:#f7f7f7;border:1px solid #e3e3e3;border-radius:10px;padding:8px 12px;margin:10px 0}.rkd summary{font-weight:800;cursor:pointer}.rkd ol{margin:8px 0 0 18px;padding:0;line-height:1.55;font-size:13.5px}.rkc{cursor:pointer;text-decoration:underline}';document.head.appendChild(t)})();

var RK_NAME='Đua quà giáng sinh - rinh quà cực đỉnh',RK_MIN=159000,
    RK_PRIZES=['Ly nhựa','Gấu bông','Móc khóa','Sữa chua','Pana','Bánh ổ size 12'],
    RK_LOW=3,RK_STALE=30,RK_WAIT=1440,RK={ht:0,fc:'',fcs:''};
TN.r='quy-tac';TR['quy-tac']='r';
var _rkAllowed=allowed;allowed=function(t){return t=='r'?!!(U.mgr||U.own):_rkAllowed(t)};
var _rkR=R;R=function(){
 if(T!='r')return _rkR();
 document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t==T)});
 if(!AD){ld();ensureA();return}
 vR()
};

function rkn(s){return String(s==null?'':s).normalize('NFC').replace(/\s+/g,' ').trim().toLowerCase()}
function rkNum(x){x=Number(x);return isFinite(x)?x:0}
function rkPend(p){return Math.max(0,rkNum(p.won)-rkNum(p.given))}      /* trúng nhưng chưa trao = đang giữ chỗ trong kho */
function rkAvail(p){return rkNum(p.sl)-rkPend(p)}                         /* còn quay được */
/* Lý do quà đang ĐÓNG (rỗng = đang mở). Khớp draw(): bật + tỷ lệ>0 + còn quay được + (VIP: trong thời gian chạy và chưa đủ số trong ngày) */
function rkWhy(p,today){
 if(!p.bat)return 'Đang tắt';
 if(!(rkNum(p.tyle)>0))return 'Tỷ lệ = 0';
 if(rkAvail(p)<=0)return 'Hết kho (kho '+rkNum(p.sl)+', đang giữ chỗ '+rkPend(p)+')';
 if(p.vip){
  if(p.bd&&today<p.bd)return 'Chưa tới ngày bắt đầu ('+p.bd+')';
  if(p.kt&&today>p.kt)return 'Quá ngày kết thúc ('+p.kt+')';
  if(rkNum(p.sln)>0&&rkNum(p.td)>=rkNum(p.sln))return 'Đủ '+rkNum(p.sln)+' quà trong ngày'
 }
 return ''
}
function rkAge(t){var m=/^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)/.exec(t||'');if(!m)return null;return(Date.now()-Date.UTC(+m[3],+m[2]-1,+m[1],+m[4]-7,+m[5]))/6e4}
function rkF(x,d){return(Math.round(x*Math.pow(10,d||1))/Math.pow(10,d||1)).toLocaleString('vi-VN')}

/* ---------- Phân tích một cửa hàng ---------- */
function rkAn(s){
 var td=AD.today||'',st=AD.stores.find(function(x){return x.ten==s})||{bat:true},ps=AD.prizes.filter(function(p){return p.store==s}),
 A={s:s,bat:st.bat!==false,it:[],rows:[],open:0,W:0,miss:[],bad:0,warn:0,ok:0,sts:st};
 function add(lv,id,m){A.it.push({lv:lv,id:id,m:m});A[lv=='bad'?'bad':lv=='warn'?'warn':'ok']++}
 var by={};ps.forEach(function(p){(by[rkn(p.ten)]=by[rkn(p.ten)]||[]).push(p)});
 ps.forEach(function(p){var w=rkWhy(p,td);A.rows.push({p:p,why:w,av:rkAvail(p),off:w!=='',io:RK_PRIZES.map(rkn).indexOf(rkn(p.ten))});if(!w){A.open++;A.W+=rkNum(p.tyle)}});
 A.rows.sort(function(a,b){return(a.io<0?99:a.io)-(b.io<0?99:b.io)});
 /* B1 – cơ cấu 6 giải */
 var miss=[],dup=[],offs=[];
 RK_PRIZES.forEach(function(n){var l=by[rkn(n)]||[];if(!l.length)miss.push(n);else{if(l.length>1)dup.push(n);if(!l.some(function(p){return p.bat}))offs.push(n)}});
 A.miss=miss;
 if(miss.length)add('bad','B1','Thiếu '+miss.length+'/6 giải: '+miss.join(', '));
 if(dup.length)add('bad','B1','Trùng tên giải (2 dòng trở lên): '+dup.join(', '));
 if(!miss.length&&!dup.length)add('ok','B1','Đủ 6 giải đúng tên');
 if(offs.length)add('warn','B1','Giải đang TẮT: '+offs.join(', ')+' (khách không thể trúng)');
 var ex=A.rows.filter(function(r){return r.io<0});
 var exOpen=ex.filter(function(r){return!r.off}),exOff=ex.filter(function(r){return r.off});
 if(exOpen.length)add('bad','B1','Quà NGOÀI cơ cấu đang MỞ (vẫn có thể trúng): '+exOpen.map(function(r){return r.p.ten}).join(', '));
 if(exOff.length)add('warn','B1','Quà ngoài cơ cấu (đang đóng, nên xóa cho gọn): '+exOff.map(function(r){return r.p.ten}).join(', '));
 /* B2 – ảnh */
 var noimg=RK_PRIZES.filter(function(n){var l=by[rkn(n)];return l&&!(AD.imgs&&AD.imgs[l[0].ten])});
 if(noimg.length)add('warn','B2','Chưa có ảnh: '+noimg.join(', ')+' (mục 🖼️ Ảnh quà)');
 /* Giá trị bất thường */
 var neg=A.rows.filter(function(r){return rkNum(r.p.tyle)<0||rkNum(r.p.sl)<0});
 if(neg.length)add('bad','C2','Tỷ lệ hoặc số lượng ÂM: '+neg.map(function(r){return r.p.ten}).join(', '));
 /* D3 – giữ chỗ vượt kho */
 var over=A.rows.filter(function(r){return r.av<0});
 if(over.length)add('bad','D3','Giữ chỗ vượt kho (đã có người trúng nhiều hơn kho): '+over.map(function(r){return r.p.ten+' (kho '+rkNum(r.p.sl)+', giữ '+rkPend(r.p)+')'}).join('; ')+' – hãy bổ sung kho trước khi trao');
 /* F – hết quà */
 if(A.bat){
  if(!A.open)add('bad','F2','Cửa hàng đang HẾT QUÀ: game báo "hết quà", khách không đua được. '+(A.rows.length?'Lý do: '+A.rows.map(function(r){return r.p.ten+' – '+r.why}).join('; '):'Chưa có quà nào.'));
  else add('ok','F2','Còn '+A.open+' giải đang mở – khách đua được')
 }else add('warn','F2','Cửa hàng đang ẨN (khách không vào được)');
 var low=A.rows.filter(function(r){return!r.off&&r.av<=RK_LOW});
 if(low.length)add('warn','F3','Sắp hết (còn ≤'+RK_LOW+'): '+low.map(function(r){return r.p.ten+' ('+r.av+')'}).join(', '));
 /* E – giới hạn trong ngày */
 A.rows.forEach(function(r){var p=r.p,sln=rkNum(p.sln);
  if(p.vip&&sln>0&&rkNum(p.td)>sln)add('warn','E1',p.ten+': hôm nay đã ra '+rkNum(p.td)+' > giới hạn '+sln+' (giới hạn bị hạ giữa ngày?)');
  if(p.vip&&!(sln>0))add('warn','E2',p.ten+': tích VIP nhưng chưa nhập "số ra trong ngày" → thực tế KHÔNG giới hạn');
  if(!p.vip&&sln>0)add('warn','E3',p.ten+': có nhập số ra/ngày = '+sln+' nhưng KHÔNG tích VIP → hệ thống KHÔNG áp dụng giới hạn này')});
 var capped=A.rows.filter(function(r){return r.p.vip&&rkNum(r.p.sln)>0});
 if(capped.length&&!A.it.some(function(x){return x.id=='E1'||x.id=='E2'||x.id=='E3'}))add('ok','E1','Giới hạn/ngày: '+capped.map(function(r){return r.p.ten+' '+rkNum(r.p.td)+'/'+rkNum(r.p.sln)}).join(', '));
 /* I1 – lượt treo (từ lịch sử 500 lượt gần nhất) */
 if(H){var mine=H.filter(function(r){return r.ch==s}),stale=0,wait=0,n60=0;
  mine.forEach(function(r){var a=rkAge(r.t);if(a==null)return;if(a<=60)n60++;if(r.tt=='Chờ nhập thông tin'&&a>RK_STALE)stale++;if(r.tt=='Chưa trao'&&a>RK_WAIT)wait++});
  A.n60=n60;
  if(stale)add('warn','I1',stale+' lượt đua xong nhưng khách CHƯA nhập thông tin quá '+RK_STALE+' phút – đang giữ chỗ kho, hệ thống không tự nhả');
  if(wait)add('warn','I1',wait+' lượt đã nhập thông tin nhưng CHƯA TRAO quá 24 giờ – đang giữ chỗ kho');
  if(!stale&&!wait)add('ok','I1','Không có lượt treo quá hạn (trên '+mine.length+' lượt gần nhất)')
 }else A.nh=1;
 return A
}

/* ---------- Giao diện ---------- */
function rkLv(l){return l=='bad'?'hi':l=='warn'?'mid':''}
function rkIc(l){return l=='bad'?'❌':l=='warn'?'⚠️':'✅'}
function rkGlobal(){
 var c=AD.cfg||{},g=[],mgrFix=false;
 if(!(AD.v>=2))g.push(['warn','Máy chủ chưa cập nhật Code.gs mới (thiếu dữ liệu VIP/giới hạn ngày) – các kiểm tra E1–E3 và "hôm nay đã ra" chưa chính xác']);
 if(rkn(c.TieuDe)==rkn(RK_NAME))g.push(['ok','A1 Tiêu đề trang trong Cài đặt khớp tên chương trình']);
 else{g.push(['warn','A1 Cài đặt đang ghi tiêu đề "'+esc(c.TieuDe||'')+'" ≠ tên chương trình "'+RK_NAME+'" (game không đọc giá trị này, nhưng nên thống nhất)']);mgrFix=true}
 if(rkNum(c.MinTien)==RK_MIN)g.push(['ok','A2 Mức hóa đơn trong Cài đặt = '+RK_MIN.toLocaleString('vi-VN')+'đ']);
 else{g.push(['warn','A2 Cài đặt đang ghi mức hóa đơn '+rkNum(c.MinTien).toLocaleString('vi-VN')+'đ ≠ '+RK_MIN.toLocaleString('vi-VN')+'đ (game luôn hiển thị 159.000đ, không đọc giá trị này)']);mgrFix=true}
 g.push(['info','A2 Hệ thống KHÔNG kiểm số tiền hóa đơn (không có ô nhập tiền): nhân viên quầy phải kiểm hóa đơn từ trên 159.000đ (hoặc từ 159k theo quy định quầy) trước khi cho khách đua']);
 return '<div class=alb>'+g.map(function(x){return '<div class="al '+(x[0]=='warn'?'mid':'')+'">'+(x[0]=='ok'?'✅':x[0]=='warn'?'⚠️':'ℹ️')+' '+x[1]+'</div>'}).join('')+'</div>'
  +(mgrFix&&U.mgr?'<button class=sm data-a="rkSync">🔧 Đồng bộ tên + mức 159.000đ vào Cài đặt</button>':'')
}
function rkRules(){
 var L=['<b>A1</b> Tên chương trình thống nhất: “'+RK_NAME+'”.','<b>A2</b> Điều kiện đủ: hóa đơn mua sắm tại 9 Sạch từ trên 159.000đ (hoặc từ 159k theo quy định quầy); nhân viên kiểm, hệ thống không kiểm số tiền.','<b>A3</b> Mỗi số hóa đơn đua 1 lần (chặn trùng trên toàn hệ thống, không phân biệt hoa/thường).','<b>B1</b> 6 giải: '+RK_PRIZES.map(function(n,i){return(i+1)+'. '+n}).join(' · ')+'. Mỗi cửa hàng đủ 6 dòng đúng tên, không trùng, không quà ngoài cơ cấu.','<b>B2</b> Mỗi giải có ảnh (ảnh gắn theo TÊN quà).','<b>C1</b> Máy chủ quyết định quà trúng; game chỉ dàn cảnh.','<b>C2</b> “Tỷ lệ” là trọng số; xác suất thật = trọng số ÷ tổng trọng số các quà ĐANG MỞ.','<b>C3</b> Quà đóng (tắt, tỷ lệ 0, hết kho, VIP ngoài thời gian hoặc đủ số trong ngày) = 0%, không bao giờ trúng; phần còn lại tự chia lại.','<b>D1–D3</b> Kho chỉ trừ khi bấm TRAO QUÀ; lượt trúng chưa trao giữ chỗ; còn quay được = kho − giữ chỗ; không phát lố.','<b>E1</b> Giới hạn “số ra trong ngày” chỉ áp dụng cho quà tích VIP (giờ Việt Nam; đếm mọi lượt trúng kể cả chưa trao); đủ số → 0% đến hết ngày.','<b>F1–F3</b> Quà hết kho vẫn hiện trên đường đua nhưng không trúng; cửa hàng hết quà hiện “(hết quà)” và không đua được; cảnh báo khi còn ≤'+RK_LOW+'.','<b>G1–G3</b> Chỉ trao khi khách đã nhập thông tin; nhân viên đối chiếu số hóa đơn; trao 1 lần; lịch sử không xóa.','<b>H1</b> Quản lý tổng xem mọi cửa hàng; admin cửa hàng chỉ cửa hàng mình.','<b>I1</b> Lượt đua xong mà khách không nhập thông tin KHÔNG tự hết hạn (giữ chỗ kho) – nhân viên theo dõi ở mục này.'];
 return '<details class=rkd><summary>📜 Bộ quy tắc vận hành (bản đầy đủ: QUY-TAC-VAN-HANH.md)</summary><ol>'+L.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol></details>'
}
function rkTable(A){
 var td=AD.today||'';
 return '<div class=tbl><table class=rkt><tr><th>Giải</th><th class=n>Trọng số</th><th class=n>Xác suất thật</th><th class=n>Kho</th><th class=n>Giữ chỗ</th><th class=n>Còn quay được</th><th class=n>Hôm nay đã ra</th><th>Trạng thái</th></tr>'
 +(A.rows.map(function(r){var p=r.p;return '<tr class="'+(r.off?'off':'')+'"><td>'+(r.io>=0?(r.io+1)+'. ':'')+esc(p.ten)+(p.vip?' 👑':'')+(r.io<0?' <small>(ngoài cơ cấu)</small>':'')+'</td><td class=n>'+rkNum(p.tyle)+'</td><td class=n>'+(r.off?'0%':rkF(rkNum(p.tyle)/A.W*100,1)+'%')+'</td><td class=n>'+rkNum(p.sl)+'</td><td class=n>'+rkPend(p)+'</td><td class=n>'+(r.av<=0?'<b class=err>'+r.av+'</b>':r.av)+'</td><td class=n>'+rkNum(p.td)+(p.vip&&rkNum(p.sln)>0?' / '+rkNum(p.sln):'')+'</td><td>'+(r.off?'⛔ '+esc(r.why):'✅ Đang mở')+'</td></tr>'}).join('')||'<tr><td colspan=8 class=hint>Chưa có quà nào</td></tr>')
 +'</table></div><p class=hint>Xác suất thật = trọng số ÷ tổng trọng số các quà đang mở (tổng đang mở: '+rkNum(A.W)+'). Quà đóng = 0% và các quà còn lại tự chia lại. Số liệu "hôm nay" theo ngày '+esc(td)+' (giờ Việt Nam).</p>'
}
function vR(){
 if(!AD){ld();ensureA();return}
 if(!H&&!HL&&!RK.ht){RK.ht=1;loadH().then(function(){if(T=='r')vR()},function(){})}
 var h='<h3 style="margin-top:0">🛡️ Kiểm tra quy tắc vận hành</h3>'+rkGlobal()
  +'<button class=sm data-a="rkRefresh">🔄 Làm mới dữ liệu</button>';
 var names=AD.stores.map(function(s){return s.ten});
 if(!ST){
  var all=names.map(rkAn),tb=all.reduce(function(a,x){return a+x.bad},0),tw=all.reduce(function(a,x){return a+x.warn},0);
  h+='<div class=rkk><span class=b>❌ '+tb+' lỗi</span><span class=w>⚠️ '+tw+' cảnh báo</span><span class=o>🏬 '+names.length+' cửa hàng</span></div>'
   +(U.mgr&&all.some(function(x){return x.miss.length})?'<button class=sm data-a="rkAdd" data-i="*">➕ Thêm giải còn thiếu cho TẤT CẢ cửa hàng (ở trạng thái TẮT, kho 0)</button>':'')
   +'<div class=tbl><table class=rkt><tr><th>Cửa hàng</th><th class=c>Đủ 6 giải</th><th class=c>Giải đang mở</th><th class=c>❌</th><th class=c>⚠️</th></tr>'
   +all.map(function(x){return '<tr><td><span class=rkc data-a="pickS" data-i="'+esc(x.s)+'">🏬 '+esc(x.s)+'</span></td><td class=c>'+(x.miss.length?'❌ thiếu '+x.miss.length:'✅')+'</td><td class=c>'+(x.bat?(x.open?x.open:'<b class=err>Hết quà</b>'):'ẩn')+'</td><td class=c>'+(x.bad||'')+'</td><td class=c>'+(x.warn||'')+'</td></tr>'}).join('')
   +'</table></div><p class=hint>Bấm tên cửa hàng để xem chi tiết từng quy tắc, bảng tỷ lệ + số lượng và dự báo kho.</p>'
 }else{
  var A=rkAn(ST);
  h+='<h3>🏬 '+esc(ST)+'</h3><div class=rkk><span class=b>❌ '+A.bad+' lỗi</span><span class=w>⚠️ '+A.warn+' cảnh báo</span><span class=o>✅ '+A.ok+' đạt</span>'+(A.n60!=null?'<span class=o>⏱️ '+A.n60+' lượt đua / 60 phút qua</span>':'')+'</div>'
   +'<div class=alb>'+A.it.map(function(x){return '<div class="al '+rkLv(x.lv)+'"><span class=rkr>'+x.id+'</span>'+rkIc(x.lv)+' '+esc(x.m)+'</div>'}).join('')+'</div>'
   +(A.nh?'<p class=hint>⏳ Đang tải lịch sử lượt đua để kiểm tra lượt treo (I1)…</p>':'')
   +(A.miss.length?'<button class=sm data-a="rkAdd" data-i="'+esc(ST)+'">➕ Thêm '+A.miss.length+' giải còn thiếu (TẮT, kho 0)</button>':'')
   +'<h3>🎯 Tỷ lệ trúng &amp; số lượng</h3>'+rkTable(A)
   +'<button class=sm data-a="rkFc" data-i="'+esc(ST)+'">🎲 Dự báo kho: giải nào hết trước</button><div id=rkfc>'+(RK.fcs==ST?RK.fc:'')+'</div>'
 }
 $('v').innerHTML=h+rkRules()
}
function rkRefresh(){AD=null;H=null;HL=0;RK.ht=0;RK.fc='';RK.fcs='';ld();loadA()}

/* ---------- Dự báo kho (mô phỏng 200 lần, KHÔNG ghi gì) ---------- */
function rkFc(s){
 RK.fcs=s;var A=rkAn(s),it=A.rows.filter(function(r){return!r.off}).map(function(r){return{n:r.p.ten,w:rkNum(r.p.tyle),a:r.av,io:r.io}});
 if(!it.length){RK.fc='<p class=hint>Không có giải nào đang mở để dự báo.</p>';$('rkfc').innerHTML=RK.fc;return}
 var tot=it.reduce(function(a,x){return a+x.a},0);
 if(tot>20000){RK.fc='<p class=hint>Kho quá lớn ('+tot+' suất) – bỏ qua dự báo.</p>';$('rkfc').innerHTML=RK.fc;return}
 var NT=200,cl=it.map(function(){return[]}),t,i,a,st,W,r,k,last;
 for(t=0;t<NT;t++){a=it.map(function(x){return x.a});st=0;
  for(;;){W=0;for(i=0;i<a.length;i++)if(a[i]>0)W+=it[i].w;if(W<=0)break;r=Math.random()*W;k=-1;last=-1;
   for(i=0;i<a.length;i++)if(a[i]>0){last=i;r-=it[i].w;if(r<0){k=i;break}}
   if(k<0)k=last;a[k]--;st++;if(a[k]==0)cl[k].push(st)}}
 var q=function(v,p){v.sort(function(x,y){return x-y});return v[Math.min(v.length-1,Math.floor(p*v.length))]};
 var o=it.map(function(x,j){return{n:x.n,a:x.a,m:q(cl[j],.5),lo:q(cl[j],.1),hi:q(cl[j],.9),pc:rkNum(A.rows.filter(function(r){return r.p.ten==x.n})[0].p.tyle)/A.W*100}}).sort(function(x,y){return x.m-y.m});
 RK.fc='<div class=tbl><table class=rkt><tr><th>Giải (theo thứ tự dự kiến hết)</th><th class=n>Còn quay được</th><th class=n>Xác suất thật bây giờ</th><th class=n>Dự kiến hết ở lượt đua thứ</th></tr>'
  +o.map(function(x){return '<tr><td>'+esc(x.n)+'</td><td class=n>'+x.a+'</td><td class=n>'+rkF(x.pc,1)+'%</td><td class=n>~'+x.m+' <small>('+x.lo+'–'+x.hi+')</small></td></tr>'}).join('')+'</table></div>'
  +'<p class=hint>Cửa hàng còn đủ quà cho đúng <b>'+tot+'</b> lượt đua. Dự báo mô phỏng 200 lần theo tỷ lệ hiện tại (trong ngoặc: khoảng 10%–90%). Chưa tính giới hạn ngày của quà VIP và coi mọi lượt trúng đều được trao. Nếu một giải hết rất sớm trong khi giải khác còn nhiều, hãy chỉnh trọng số hoặc bổ sung kho.</p>';
 $('rkfc').innerHTML=RK.fc
}

/* ---------- Sửa nhanh ---------- */
async function rkSync(){
 if(!U.mgr)return;
 if(!confirm('Ghi vào Cài đặt: tiêu đề "'+RK_NAME+'", mức hóa đơn '+RK_MIN.toLocaleString('vi-VN')+'đ?'))return;
 try{await call('saveCfg',{k:'TieuDe',v:RK_NAME});await call('saveCfg',{k:'MinTien',v:RK_MIN});AD.cfg.TieuDe=RK_NAME;AD.cfg.MinTien=RK_MIN;vR()}catch(e){alert(e.message)}
}
async function rkAdd(i){
 var stores=i=='*'?AD.stores.map(function(x){return x.ten}):[i],todo=[];
 stores.forEach(function(s){var have={};AD.prizes.filter(function(p){return p.store==s}).forEach(function(p){have[rkn(p.ten)]=1});RK_PRIZES.forEach(function(n){if(!have[rkn(n)])todo.push([s,n])})});
 if(!todo.length){alert('Không thiếu giải nào');return}
 if(!confirm('Thêm '+todo.length+' dòng quà còn thiếu. Các dòng mới ở trạng thái TẮT, tỷ lệ 0, kho 0 → chưa ra quà cho tới khi bạn nhập số lượng + tỷ lệ và bật ở mục 🎄 Quà tặng. Tiếp tục?'))return;
 var b=document.querySelector('[data-a=rkAdd]'),k;
 for(k=0;k<todo.length;k++){
  if(b)b.textContent='⏳ Đang thêm '+(k+1)+'/'+todo.length+'…';
  try{var r=await call('savePrize',{store:todo[k][0],id:'',ten:todo[k][1],tyle:0,sl:0,bat:false});AD.prizes.push(r)}
  catch(e){alert('Dừng ở '+todo[k][0]+' – '+todo[k][1]+': '+e.message);break}
 }
 vR()
}
