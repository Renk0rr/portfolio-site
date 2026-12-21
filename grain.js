/* Film grain over the whole site, after bymonolog.com: every pixel carries a grain, dark and light, at one low alpha,
   so it sits on black, on text and on pictures alike, like ink on paper. Warm, to match the gold. */
(()=>{if(document.querySelector('.grain'))return;
const S=400,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data;
for(let i=0;i<d.length;i+=4){const v=Math.random()<.42?0:(Math.random()*7|0)*40+15;d[i]=v;d[i+1]=v*.9|0;d[i+2]=v*.74|0;d[i+3]=20}
x.putImageData(im,0,0);
const st=document.createElement('style');st.textContent='.grain{position:fixed;inset:-50%;width:200%;height:200%;z-index:2147483000;pointer-events:none;will-change:transform;contain:strict;background-repeat:repeat;background-size:400px 400px;animation:grain .5s steps(6) infinite}@keyframes grain{0%{transform:translate(0,0)}17%{transform:translate(-7%,4%)}33%{transform:translate(5%,-6%)}50%{transform:translate(-4%,-3%)}67%{transform:translate(6%,5%)}83%{transform:translate(-6%,7%)}100%{transform:translate(0,0)}}@media (prefers-reduced-motion:reduce){.grain{animation:none}}html.lowfx .grain{animation:none}';
document.head.appendChild(st);
const g=document.createElement('div');g.className='grain';g.setAttribute('aria-hidden','true');g.style.backgroundImage=`url(${c.toDataURL()})`;document.body.appendChild(g)})();
