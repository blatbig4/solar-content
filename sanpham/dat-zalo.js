/* Nút "Đặt hàng qua Zalo": bấm vào thì chép sẵn tin nhắn đặt hàng, hiện bảng nhỏ rồi mở Zalo để khách dán và gửi.
   Zalo cá nhân không có cách chính thức để điền sẵn tin nhắn bằng link, nên dùng chép + dán.
   Dùng: <a class="zbtn" data-dat="Tên sản phẩm" href="https://zalo.me/..."> + nạp tệp này cuối trang. Hỏng JS thì nút vẫn mở Zalo như thường.
   Đổi tệp này thì tăng ?v= ở mọi trang dùng. */
(function(){
  var nut=document.querySelectorAll('a.zbtn[data-dat]');
  if(!nut.length||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
  var st=document.createElement('style');
  st.textContent='.dz{border:0;padding:0;margin:auto;width:min(440px,calc(100vw - 28px));max-height:calc(100dvh - 28px);border-radius:18px;background:#fff;color:#12221d;box-shadow:0 24px 70px rgba(6,40,31,.35);font-family:inherit}'
    +'.dz::backdrop{background:rgba(6,30,24,.55)}.dz[open]{animation:dz-len .22s cubic-bezier(.2,.8,.2,1)}@keyframes dz-len{from{opacity:0;transform:translateY(14px)}}'
    +'.dz .dz-in{padding:20px}.dz h2{margin:0 40px 0 0;font-size:19px;line-height:1.3;font-weight:750;color:#0b3d31;letter-spacing:0}'
    +'.dz .dz-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:12px;background:none;color:#4a5f58;font-size:26px;line-height:1;cursor:pointer}.dz .dz-x:hover{background:#eef4f2}'
    +'.dz .dz-tin{margin:14px 0 0;padding:14px 16px;border-radius:14px;background:#e6f1ff;color:#0f2742;font-size:15.5px;line-height:1.55;white-space:pre-line;-webkit-user-select:text;user-select:text;overflow-wrap:anywhere}'
    +'.dz .dz-ok{display:flex;gap:8px;align-items:center;margin:10px 0 0;font-size:14.5px;font-weight:650;color:#0e775e}.dz .dz-ok svg{width:18px;height:18px;flex:0 0 auto}.dz .dz-ok.hong{color:#9a4a00}.dz .dz-ok.hong svg{display:none}'
    +'.dz .dz-cach{margin:12px 0 0;font-size:15.5px;line-height:1.55;color:#2b3f38}'
    +'.dz .dz-mo{display:flex;align-items:center;justify-content:center;margin:16px 0 0;min-height:50px;border-radius:13px;background:#0068ff;color:#fff;font-size:17px;font-weight:750;text-decoration:none}.dz .dz-mo:hover{background:#0057d6}'
    +'.dz :focus-visible{outline:3px solid #7db4ff;outline-offset:2px}@media (prefers-reduced-motion:reduce){.dz[open]{animation:none}}';
  document.head.appendChild(st);
  var d=document.createElement('dialog');d.className='dz';d.setAttribute('aria-labelledby','dz-t');
  d.innerHTML='<div class="dz-in"><button type="button" class="dz-x" aria-label="Đóng">×</button><h2 id="dz-t">Đặt hàng qua Zalo</h2><div class="dz-tin"></div>'
    +'<div class="dz-ok" role="status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span></span></div>'
    +'<p class="dz-cach"></p><a class="dz-mo" target="_blank" rel="noopener">Mở Zalo</a></div>';
  document.body.appendChild(d);
  var tin=d.querySelector('.dz-tin'),ok=d.querySelector('.dz-ok'),cach=d.querySelector('.dz-cach'),mo=d.querySelector('.dz-mo'),
      may=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
  function chepCu(s){ // cách cũ, chạy được cả khi trình duyệt không cho dùng navigator.clipboard
    var t=document.createElement('textarea'),r=false,f=document.activeElement;t.value=s;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
    (d.open?d:document.body).appendChild(t);t.select();t.setSelectionRange(0,s.length);
    try{r=document.execCommand('copy')}catch(e){}t.remove();if(f&&f.focus)f.focus({preventScroll:true});return r}
  function bao(r){ok.className='dz-ok'+(r?'':' hong');ok.lastElementChild.textContent=r?'Đã chép sẵn tin nhắn':'Chưa chép được, hãy giữ vào tin nhắn ở trên để chép';}
  function chep(){var s=tin.textContent;
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(function(){bao(true)},function(){bao(chepCu(s))});
    else bao(chepCu(s))}
  [].forEach.call(nut,function(a){a.addEventListener('click',function(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    tin.textContent='Chào shop, mình muốn đặt '+a.getAttribute('data-dat')+'.\nSố lượng: 1\nTên người nhận:\nSố điện thoại:\nĐịa chỉ nhận hàng:';
    cach.textContent=may?'Vào Zalo, bấm vào ô nhắn tin, nhấn Ctrl + V để dán rồi gửi.':'Vào Zalo, giữ ô nhắn tin, chọn Dán rồi gửi.';
    mo.href=a.href;d.showModal();mo.focus({preventScroll:true});chep();
  })});
  mo.addEventListener('click',function(){chep();setTimeout(function(){d.close()},600)});
  d.querySelector('.dz-x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
})();
