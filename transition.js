/* Page change through grain: leaving, the screen fills with warm grain; arriving, the grain clears into the new page.
   window.goNoise(url) leaves; any link with data-noise does the same. */
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,K='nt';
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:2147483600;pointer-events:none;image-rendering:pixelated;display:none';
const x=cv.getContext('2d');let W=0,H=0,rank=null,img=null;
function size(){const s=4;W=Math.ceil(innerWidth/s);H=Math.ceil(innerHeight/s);cv.width=W;cv.height=H;img=x.createImageData(W,H);
 rank=new Float32Array(W*H);for(let i=0;i<rank.length;i++){const xx=i%W,yy=i/W|0;rank[i]=Math.random()*.7+.3*(1-yy/H)}}   // clears top first, like the hero
function draw(p){const d=img.data;for(let i=0,j=0;i<rank.length;i++,j+=4){if(rank[i]<p){d[j+3]=0;continue}
 const v=Math.random();const g=v<.5?8:v<.85?40+v*60|0:180+v*70|0;d[j]=g;d[j+1]=g*.9|0;d[j+2]=g*.74|0;d[j+3]=255}x.putImageData(img,0,0)}
function run(from,to,ms,done){if(RM){done&&done();return}cv.style.display='block';const t0=performance.now();
 const f=now=>{const k=Math.min(1,(now-t0)/ms),e=k*k*(3-2*k);draw(from+(to-from)*e);if(k<1)requestAnimationFrame(f);else done&&done()};requestAnimationFrame(f)}
window.goNoise=url=>{try{sessionStorage.setItem(K,'1')}catch(e){}if(!cv.isConnected)document.body.appendChild(cv);size();run(1,0,520,()=>location.href=url)};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-noise]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;e.preventDefault();goNoise(a.href)});
let arrive=false;try{arrive=sessionStorage.getItem(K)==='1';sessionStorage.removeItem(K)}catch(e){}
if(arrive&&!RM){const go=()=>{document.body.appendChild(cv);size();draw(0);run(0,1,900,()=>cv.style.display='none')};document.body?go():addEventListener('DOMContentLoaded',go)}
addEventListener('pageshow',e=>{if(e.persisted)cv.style.display='none'});
})();
