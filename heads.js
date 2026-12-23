/* 羊年．新希望：五隻水彩羊頭（共用資料） */
(function(){
  function rng(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
  // mouth：紅包咬著的位置；hang：木牌掛的位置（皆為圖片寬高的比例）
  const HEADS = [
    { key:'scarf',  name:'圍巾羊', src:'heads/scarf.webp',  burst:'burst/scarf.jpg',  bMouth:[.53,.55], bHang:[.80,.14], ar:626/640, mouth:[.53,.57], hang:[.90,.10] },
    { key:'flower', name:'梅花羊', src:'heads/flower.webp', burst:'burst/flower.jpg', bMouth:[.51,.62], bHang:[.77,.17], ar:635/640, mouth:[.53,.60], hang:[.90,.10] },
    { key:'bangs',  name:'長瀏海', src:'heads/bangs.webp',  burst:'burst/bangs.jpg',  bMouth:[.52,.68], bHang:[.74,.19], ar:1,       mouth:[.54,.63], hang:[.92,.12] },
    { key:'lamb',   name:'小羊',   src:'heads/lamb.webp',   burst:'burst/lamb.jpg',   bMouth:[.50,.58], bHang:[.62,.07], ar:620/640, mouth:[.50,.58], hang:[.64,.04] },
    { key:'sleepy', name:'瞌睡羊', src:'heads/sleepy.webp', burst:'burst/sleepy.jpg', bMouth:[.53,.67], bHang:[.79,.20], ar:623/640, mouth:[.61,.64], hang:[.93,.12] }
  ];
  // 破紙洞與紙片（viewBox -50..50）
  function tearSVG(seed){
    const R=rng(seed), n=13, pts=[];
    for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+R()*.25, k=.78+R()*.32; pts.push([Math.cos(a)*38*k, Math.sin(a)*30*k]); }
    const f=v=>v.toFixed(1);
    const hole='M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z';
    let back='', front='';
    for(let i=0;i<n;i++){
      if(R()<.25) continue;
      const a=pts[i], b=pts[(i+1)%n], mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2, L=1.22+R()*.3;
      const tip=[mx*L+(R()-.5)*6, my*L+(R()-.5)*6];
      const light = R()<.7;
      const s=`<path d="M${f(a[0])} ${f(a[1])}L${f(tip[0])} ${f(tip[1])}L${f(b[0])} ${f(b[1])}Z" fill="${light?'#EED7C2':'#C3352A'}" stroke="${light?'#C9A88E':'#8E241C'}" stroke-width=".6"/>`;
      if(my>14) front+=s; else back+=s;
    }
    return { hole, back, front };
  }
  window.SHEEPHEADS = { HEADS, tearSVG, rng };
})();
