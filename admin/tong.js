/* admin/tong.js v56 – nạp SAU manual.js. CHỈ QUẢN LÝ TỔNG (U.mgr): xóa lượt quay (nhập mật khẩu, lưu sang mục "Lịch sử đã xóa" để đối soát) và thêm lịch sử quay thủ công (mật khẩu + cửa hàng + quà + mã hóa đơn).
   Mật khẩu được máy chủ kiểm (FlowV2.gs v56). Admin cửa hàng không thấy các nút này. */
TN.z='da-xoa';TR['da-xoa']='z';
var _tgAllowed=allowed;allowed=function(t){return t=='z'?!!(U&&U.mgr):_tgAllowed(t)};
var _tgR=R;R=function(){
 if(T!='z')return _tgR();
 document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t==T)});
 vZ()
};
var ZD=null;
function dlg(title,body,ok,submit){
 var ov=document.createElement('div');
 ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
 ov.innerHTML='<div role="dialog" aria-modal="true" style="background:#fff;border-radius:14px;padding:18px;max-width:380px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.3)"><h3 style="margin:0 0 8px">'+title+'</h3>'+body+'<p id="dgE" role="alert" style="min-height:20px;margin:8px 0;color:#b00020;font-weight:700;font-size:14px"></p><div style="display:flex;gap:8px"><button type="button" id="dgN" class="sm" style="flex:1;margin:0">Hủy</button><button type="button" id="dgO" class="go" style="flex:1;margin:0">'+ok+'</button></div></div>';
 document.body.appendChild(ov);
 var e=ov.querySelector('#dgE'),b=ov.querySelector('#dgO'),busy=false;
 ov.querySelector('#dgN').onclick=function(){ov.remove()};
 b.onclick=async function(){
  if(busy)return;busy=true;b.disabled=true;e.textContent='';
  try{await submit(ov);ov.remove()}catch(x){e.textContent=x.message=='Yêu cầu không hợp lệ'?'Apps Script chưa cập nhật bản mới (dán đè FlowV2.gs rồi triển khai phiên bản mới).':x.message;b.disabled=false;busy=false}
 };
 var f=ov.querySelector('input');if(f)setTimeout(function(){f.focus()},0);
 return ov
}
var PWF='<label>Mật khẩu</label><input id="dgP" type="password" inputmode="numeric" autocomplete="off" placeholder="Mật khẩu" style="font-size:20px;letter-spacing:5px;text-align:center">';
function xoaL(i){
 var x=H.find(function(y){return y.r==i});if(!x)return;
 dlg('🗑️ Xóa lịch sử quay','<p style="margin:0 0 6px">🎁 <b>'+esc(x.qua)+'</b> · '+esc(x.ch)+'<br>🧾 '+esc(x.hd||'(chưa có hóa đơn)')+' · '+esc(x.tt)+'</p><p class="hint" style="margin:0 0 6px">Lượt sẽ được chuyển sang mục “Lịch sử đã xóa” để đối soát. Xóa KHÔNG hoàn lại kho quà'+(x.tt=='Đã trao'?' (lượt này đã trao, kho đã trừ)':'')+'.</p>'+PWF+'<label>Lý do (không bắt buộc)</label><input id="dgL" maxlength="200">','🗑️ XÓA',async function(ov){
  await call('xoaLuot',{r:+i,hd:x.hd,qua:x.qua,pw:ov.querySelector('#dgP').value,ly:ov.querySelector('#dgL').value});
  ZD=null;HL=0;await loadH();PN=-1;poll()})
}
function hom(){var d=new Date(Date.now()+7*36e5);return d.toISOString().slice(0,10)}
async function themL(){
 if(!AD){try{AD=await call('adminAll')}catch(e){alert(e.message);return}}
 var stores=U.stores.slice();if(!stores.length){alert('Chưa có cửa hàng');return}
 var cur=stores.indexOf(ST)>=0?ST:stores[0];
 var ov=dlg('➕ Thêm lịch sử quay','<label>Cửa hàng</label><select id="dgS">'+stores.map(function(s){return'<option'+(s==cur?' selected':'')+' value="'+esc(s)+'">'+esc(s)+'</option>'}).join('')+'</select><label>Quà</label><select id="dgQ"></select><label>Mã hóa đơn</label><input id="dgH" autocomplete="off" placeholder="Mã hóa đơn"><label>Ngày quay</label><input id="dgD" type="date" value="'+hom()+'" max="'+hom()+'"><label>Ghi chú (không bắt buộc)</label><textarea id="dgG" rows="2" maxlength="300" placeholder="Ví dụ: khách quay hôm qua, bill bị lỗi máy in" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border:2px solid #cfd8d3;border-radius:10px"></textarea>'+PWF,'➕ THÊM',async function(o){
  var hd=o.querySelector('#dgH').value.trim();if(!hd)throw new Error('Vui lòng nhập mã hóa đơn');
  await call('themLuot',{store:o.querySelector('#dgS').value,qua:o.querySelector('#dgQ').value,hd:hd,ngay:o.querySelector('#dgD').value||hom(),gc:o.querySelector('#dgG').value,pw:o.querySelector('#dgP').value});
  FT='p';FQ='';HL=0;await loadH();PN=-1;poll()});
 function fq(){var s=ov.querySelector('#dgS').value,l=AD.prizes.filter(function(p){return p.store==s});ov.querySelector('#dgQ').innerHTML=l.length?l.map(function(p){return'<option value="'+esc(p.ten)+'">'+esc(p.ten)+' (tồn '+p.sl+')</option>'}).join(''):'<option value="">(cửa hàng chưa có quà)</option>'}
 ov.querySelector('#dgS').onchange=fq;fq()
}
var _tgVH=vH;
vH=function(){_tgVH();if(U&&U.mgr&&H&&!$('addH')){var b=document.createElement('button');b.id='addH';b.className='sm';b.dataset.a='themL';b.textContent='➕ Thêm lịch sử quay';var v=$('v');v.insertBefore(b,v.firstChild)}};
var _tgCard=card;
card=function(r){return _tgCard(r).replace(/<\/div>$/,function(){return(r.gc?"<div class='hint'>📝 "+esc(r.gc)+'</div>':'')+(U&&U.mgr?"<button class='sm' data-a='xoaL' data-i='"+r.r+"' style='color:#b00020;border-color:#b00020'>🗑️ Xóa</button>":'')+'</div>'})};
async function vZ(){
 $('v').innerHTML='<p>⏳ Đang tải lịch sử đã xóa...</p>';
 try{ZD=await call('histXoa')}catch(e){if(T=='z')er(e);return}
 if(T!='z')return;
 $('v').innerHTML='<h3 style="margin-top:0">🗑️ Lịch sử quay đã xóa ('+ZD.length+')</h3><p class=hint>Lưu để đối soát, không thể xóa. Xóa lượt không hoàn lại kho quà.</p>'
  +(ZD.map(function(r){return "<div class='rc'><div class='rt'><b>🎁 "+esc(r.qua)+'</b><span>Quay: '+esc(r.t)+'</span></div><div>🏬 '+esc(r.ch)+'</div><div>👤 '+esc(r.ten)+' · '+esc(r.sdt)+'</div><div>🧾 Hóa đơn: <b>'+esc(r.hd||'(chưa có)')+'</b> · '+esc(r.tt)+(r.ng?' – '+esc(r.ng):'')+"</div><div class=err>🗑️ Xóa lúc "+esc(r.tx)+' bởi '+esc(r.nx)+(r.ly?' – '+esc(r.ly):'')+'</div>'+(r.sua?"<div class='hint'>✏️ "+esc(r.sua)+'</div>':'')+(r.gc?"<div class='hint'>📝 "+esc(r.gc)+'</div>':'')+'</div>'}).join('')||'<p class=hint>Chưa có lượt nào bị xóa.</p>')
}
