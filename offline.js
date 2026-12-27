/* 오프라인 저장을 켜고, 게임 첫 화면에 목록 버튼과 다시 시작 버튼을 넣는다 */
(()=>{
  const root=new URL('./',document.currentScript.src);
  const pill=document.getElementById('off'),app=document.getElementById('app');
  const tell=(t,ok)=>{if(pill){pill.textContent=t;pill.className=ok?'ok':'';pill.hidden=false}};
  /* 저장된 게임, 점수, 퀴즈를 지우고 처음부터. 실수로 지우지 않게 두 번 눌러야 한다 */
  const KEYS={'sweet-workshop':'gem-workshop-v1','number-stairs':'number-stairs-v1','wild-patch':'wild-patch-v2','tile-trail':'tile-trail-v1'};
  const twice=(b,keys,done)=>{const label=b.textContent;let t=0;b.addEventListener('click',e=>{e.stopPropagation();
    if(!t){b.textContent='Tap again to erase';b.style.background='#ffe9b8';t=setTimeout(()=>{t=0;b.textContent=label;b.style.background='#fff'},4000);return}
    clearTimeout(t);t=0;const wipe=()=>keys.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});wipe();done(b,label,wipe)})};
  if(app){
    const css='display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:0;border-radius:14px;background:#fff;color:inherit;text-decoration:none;font:17px Fredoka,sans-serif;box-shadow:0 2px 0 rgba(0,0,0,.12);cursor:pointer';
    const key=KEYS[location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop()];
    const add=()=>{const h=app.querySelector('.home')||app.querySelector('.hero');if(!h||app.querySelector('.allg'))return;
      const bar=document.createElement('div');bar.style.cssText='display:flex;justify-content:space-between;gap:10px;margin-bottom:14px;grid-column:1/-1;width:100%';
      const a=document.createElement('a');a.className='allg';a.href=root.href;a.textContent='‹ All games';a.style.cssText=css;
      const b=document.createElement('button');b.type='button';b.className='again';b.textContent='↺ Start over';b.style.cssText=css;
      twice(b,[key],(_,__,wipe)=>{addEventListener('pagehide',wipe);location.reload()});
      bar.append(a,b);h.prepend(bar)};
    new MutationObserver(add).observe(app,{childList:true});add();
  }
  const all=document.getElementById('again');
  if(all)twice(all,Object.values(KEYS),(b)=>{b.style.background='#dff5e4';b.textContent='✓ All fresh. Have fun!';setTimeout(()=>{b.style.background='#fff';b.textContent='↺ Start over on every game'},2500)});
  if(!('serviceWorker' in navigator))return;
  if(!navigator.serviceWorker.controller)tell('Saving the games…');
  navigator.serviceWorker.register(new URL('sw.js',root)).then(()=>navigator.serviceWorker.ready).then(async()=>{
    await navigator.storage?.persist?.().catch(()=>{});
    tell('✓ Ready to play offline',true);
  }).catch(()=>{navigator.serviceWorker.controller?tell('✓ Ready to play offline',true):tell('Not saved yet. Open this page again with the internet on.')});
})();
