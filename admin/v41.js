/* admin/v41.js – nạp SAU rules.js. (1) Cột "Tỷ lệ thực" ở 🎄 Quà tặng (quà tồn = 0 hiện 0% + lý do). (2) TRAO QUÀ hiện "Đã trao" ngay, lỗi thì hoàn lại. (3) Nút phản hồi nhanh. (4) Poster mới 1810x2560 (tự nhận theo bề rộng ảnh; ảnh cũ thì dùng cách dựng cũ). (5) Cảnh báo quà trùng/trống mã (gây lỗi Lưu từ dòng 2 trở đi). */
(function(){var t=document.createElement('style');t.textContent='button,.btn,.sm,.go,a,input,select,label,[data-a]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}button:active{transform:translateY(1px);transition:none}';document.head.appendChild(t)})();
var _v41VG=vG;
vG=function(){_v41VG();try{v41Rate()}catch(e){}try{v41Dup()}catch(e){}};
function v41Dup(){
 if(!ST||!AD)return;var P=AD.prizes.filter(function(p){return p.store==ST}),seen={},bad=0;
 P.forEach(function(p){var k=String(p.id==null?'':p.id);if(!k||seen[k])bad++;seen[k]=1});
 if(!bad)return;var d=document.createElement('div');d.className='warn';
 d.innerHTML='⚠️ Có '+bad+' quà bị trùng hoặc trống mã nên bấm Lưu ở dòng thứ 2 trở đi không ăn. Hãy dán Code.gs mới vào Apps Script, triển khai phiên bản mới rồi tải lại trang (hệ thống sẽ tự sửa mã).';
 var v=$('v');v.insertBefore(d,v.firstChild)
}
function v41Rate(){
 if(!ST||!AD)return;var tb=document.querySelector('#v .tbl table');if(!tb||tb.getAttribute('data-v41'))return;tb.setAttribute('data-v41','1');
 var P=AD.prizes.filter(function(p){return p.store==ST}),today=AD.today||'',why=P.map(function(p){return rkWhy(p,today)}),W=0,i,rows=tb.rows;
 P.forEach(function(p,k){if(!why[k])W+=rkNum(p.tyle)});
 var th=document.createElement('th');th.textContent='Tỷ lệ thực';rows[0].insertBefore(th,rows[0].lastElementChild);
 for(i=1;i<rows.length;i++){var td=document.createElement('td'),k=i-1;
  if(k<P.length)td.innerHTML=why[k]?'<b style="color:#9b1c1c">0%</b><br><small>'+esc(why[k])+'</small>':'<b style="color:#14732b">'+rkF(rkNum(P[k].tyle)/W*100,1)+'%</b>';
  rows[i].insertBefore(td,rows[i].lastElementChild)}
}
cf=async function(r){
 var x=H.find(function(y){return y.r==r});if(!x)return;
 if(!confirm('Đối chiếu hóa đơn '+x.hd+' - quà: '+x.qua+'. Xác nhận ĐÃ TRAO QUÀ (quà sẽ bị trừ khỏi kho cửa hàng)?'))return;
 var o1=x.tt,o2=x.ng;x.tt='Đã trao';x.ng=U.ten;hr();
 try{await call('confirm',{r:+r,hd:x.hd});PN=-1;poll()}
 catch(e){x.tt=o1;x.ng=o2;hr();alert(e.message)}
};
var _v41Poster=mkPoster;
mkPoster=async function(store,sc){
 sc=sc||1;var img;try{img=await loadImg('poster-base.jpg?v=2')}catch(e){throw new Error('NOBASE')}
 if(img.naturalWidth!=1810)return _v41Poster(store,sc);
 try{await document.fonts.load('900 100px FiraBlack')}catch(e){}
 var W=img.naturalWidth,Hh=img.naturalHeight,k=W/1810,c=document.createElement('canvas');c.width=Math.round(W*sc);c.height=Math.round(Hh*sc);
 var x=c.getContext('2d');x.setTransform(sc,0,0,sc,0,0);x.drawImage(img,0,0);
 var qi=await loadImg(qrData(custLink(store),820));
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(1255*k,2061*k,330*k,331*k);x.drawImage(qi,1266*k,2072*k,308*k,308*k);
 var nm=String(store),fs=78*k,F=function(){x.font='900 '+fs+'px FiraBlack,"Fira Sans",Arial,sans-serif'};F();
 var mx=1000*k,w=x.measureText(nm).width;while(w>mx&&fs>34*k){fs-=2*k;F();w=x.measureText(nm).width}
 var pw=w+110*k,ph=fs+56*k,cx=905*k,cy=800*k;
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=16*k;x.shadowOffsetY=6*k;
 var g=x.createLinearGradient(0,cy-ph/2,0,cy+ph/2);g.addColorStop(0,'#26b04a');g.addColorStop(1,'#0b6b2a');
 rr(x,cx-pw/2,cy-ph/2,pw,ph,ph/2);x.fillStyle=g;x.fill();x.restore();
 rr(x,cx-pw/2,cy-ph/2,pw,ph,ph/2);x.lineWidth=8*k;x.strokeStyle='#fff';x.stroke();
 x.textAlign='center';x.textBaseline='middle';F();x.lineJoin='round';x.lineWidth=7*k;x.strokeStyle='#0a4d1e';x.strokeText(nm,cx,cy+fs*.04);x.fillStyle='#fff';x.fillText(nm,cx,cy+fs*.04);
 return c
};
