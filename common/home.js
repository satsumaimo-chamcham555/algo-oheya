/* =========================================================
   「ホームへ」ボタン（全ページ共通）
   ・画面の右下に固定。最初はかくれていて、下にスクロールするとピョコっと出てくる
   ・上にもどると、すっと縮んで消える
   ・おへやでは玄関（トップページ）へ。玄関では、いちばん上までもどる
   各ページで <script src="../common/home.js"> を読み込むだけで出てくる
   ========================================================= */
(()=>{
  const me=document.currentScript; if(!me) return;
  const base=new URL('./',me.src);                 // …/common/
  const root=new URL('../',base);                  // サイトのいちばん上（玄関）
  const homeHref=root.protocol==='file:'?root.href+'index.html':root.href;
  const atHome=new URL(location.href).pathname.replace(/index\.html$/,'')===root.pathname;

  const css=`
  .home-btn{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;
    width:112px;display:block;line-height:0;text-decoration:none;
    transform-origin:50% 100%;transform:scale(0);opacity:0;visibility:hidden;pointer-events:none;
    transition:transform .22s ease-in,opacity .22s ease-in,visibility 0s .22s;
    filter:drop-shadow(0 4px 6px rgba(120,40,70,.18))}
  .home-btn img{width:100%;height:auto;display:block}
  .home-btn.show{transform:scale(1);opacity:1;visibility:visible;pointer-events:auto;
    transition:transform .5s cubic-bezier(.34,1.9,.5,1),opacity .2s ease-out,visibility 0s}
  .home-btn.show:hover,.home-btn.show:focus-visible{transform:translateY(-4px) scale(1);transition:transform .15s ease-out}
  .home-btn:focus-visible{outline:3px solid #ff6fa3;outline-offset:4px;border-radius:24px}
  @media(max-width:600px){.home-btn{width:84px}}
  @media(prefers-reduced-motion:reduce){.home-btn,.home-btn.show{transition:none}}`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  const a=document.createElement('a');
  a.className='home-btn'; a.href=homeHref; a.setAttribute('tabindex','-1'); a.setAttribute('aria-hidden','true');
  a.innerHTML=`<img src="${new URL('img/home-button.png',base).href}" alt="ホームへ" width="280" height="270">`;
  if(atHome) a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
  document.body.appendChild(a);

  let shown=false;
  function update(){
    const room=document.documentElement.scrollHeight-innerHeight;   // スクロールできる長さ
    const want=room>0&&scrollY>Math.min(240,room*.5);
    if(want===shown) return; shown=want;
    a.classList.toggle('show',want);
    a.setAttribute('aria-hidden',want?'false':'true');
    a.setAttribute('tabindex',want?'0':'-1');
  }
  addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update();
})();
