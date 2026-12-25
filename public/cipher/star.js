/* ===== Сияющая звезда Cipher: лучи, галактика, раскрытие ===== */
{
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,TAU=Math.PI*2,rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const spr=(c)=>{const k=document.createElement("canvas");k.width=k.height=64;const x=k.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,250,235,1)");g.addColorStop(.18,`rgba(${c},.9)`);g.addColorStop(.45,`rgba(${c},.22)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);return k};
const GOLD=spr("255,190,98"),EMB=spr("255,140,52"),ICE=spr("255,232,176");
const HAZE=(()=>{const k=document.createElement("canvas");k.width=k.height=128;const x=k.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,150,60,.42)");g.addColorStop(.4,"rgba(230,120,40,.2)");g.addColorStop(1,"rgba(180,80,20,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return k})();
const dot=(x,s,X,Y,r,a)=>{if(a<=.01)return;x.globalAlpha=Math.min(1,a);x.drawImage(s,X-r,Y-r,r*2,r*2)};
const fit=c=>{const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}return d};

const VB=[372,342,186,176];
function starShape(k,rot,R,r){const p=new Path2D;for(let i=0;i<10;i++){const a=rot+i*Math.PI/5-Math.PI/2,q=i%2?r:R;p[i?"lineTo":"moveTo"](Math.cos(a)*q*k,Math.sin(a)*q*k)}p.closePath();return p}
function starFx(c,birth){const x=c.getContext("2d"),t0=performance.now()/1000;let base,bw=0;
 const N=birth?700:600,G=Array.from({length:N},(_,i)=>{const r=Math.pow(rnd(),1.35)*(birth?150:138)+5,arm=i%3;return{r,a:arm*TAU/3+r*.034+rnd(.5,-.5)*(1.25-r/180),z:rnd(3.1,.9)*(r<30?1.5:1),c:rnd()<.16?ICE:GOLD,v:.05+3.4/(r+22),p:rnd(TAU),X:rnd(300,-300),Y:rnd(380,-380)}});
 const RY=Array.from({length:44},()=>({i:Math.floor(rnd(5)),o:rnd(),s:rnd(.3,.12),j:rnd(1,-1),z:rnd(3.4,1.6)}));
 return t=>{const d=fit(c),w=c.clientWidth;if(!w)return;const k=w/VB[0]*d,e=birth?Math.min(1,(t-t0)/1.5):1,E=1-Math.pow(1-e,3);
  if(bw!==c.width){bw=c.width;base=document.createElement("canvas");base.width=c.width;base.height=c.height;const b=base.getContext("2d");b.translate(VB[2]*k,VB[3]*k);b.globalCompositeOperation="lighter";
   let g=b.createRadialGradient(0,0,0,0,0,165*k);g.addColorStop(0,"rgba(255,196,110,.5)");g.addColorStop(.3,"rgba(210,125,48,.16)");g.addColorStop(1,"rgba(120,60,20,0)");b.fillStyle=g;b.fillRect(-190*k,-190*k,380*k,380*k);
   const draw=(p,f,st,lw,bl)=>{g=b.createRadialGradient(0,0,0,0,0,170*k);g.addColorStop(0,`rgba(255,226,165,${f})`);g.addColorStop(1,`rgba(236,160,72,${f*.12})`);b.fillStyle=g;b.shadowColor="rgba(255,170,70,.95)";b.shadowBlur=bl*d;b.fill(p);b.strokeStyle=st;b.lineWidth=lw*d;b.stroke(p)};
   draw(starShape(k,Math.PI/5,104,34),.12,"rgba(236,190,120,.42)",.8,8);draw(starShape(k,0,172,42),.34,"rgba(255,220,155,.95)",1.2,16);
   b.shadowBlur=0;for(let i=0;i<5;i++){const a=i*TAU/5-Math.PI/2;b.strokeStyle="rgba(255,235,190,.6)";b.lineWidth=.8*d;b.beginPath();b.moveTo(0,0);b.lineTo(Math.cos(a)*170*k,Math.sin(a)*170*k);b.stroke()}}
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation="source-over";x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);
  x.globalAlpha=E*E*(.86+.14*Math.sin(t*1.6));x.drawImage(base,0,0);x.translate(VB[2]*k,VB[3]*k);x.globalCompositeOperation="lighter";
  for(const p of G){const a=p.a+t*p.v+(1-E)*5;let X=Math.cos(a)*p.r,Y=Math.sin(a)*p.r*.92;X+=(p.X-X)*(1-E);Y+=(p.Y-Y)*(1-E);dot(x,p.c,X*k,Y*k,p.z*2*k,(1.05-p.r/190)*(.6+.4*Math.sin(t*2.2+p.p)))}
  for(const p of RY){const q=(p.o+t*p.s)%1,a=p.i*TAU/5-Math.PI/2,R=20+q*152,W=p.j*(1-q)*15;dot(x,GOLD,(Math.cos(a)*R-Math.sin(a)*W)*k,(Math.sin(a)*R+Math.cos(a)*W)*k,p.z*2*k,Math.sin(q*Math.PI)*.95*E)}
  dot(x,GOLD,0,0,(46+5*Math.sin(t*1.6))*k,.75*E);const sel=+c.dataset.sel;if(sel>=0){const a=sel*TAU/5-Math.PI/2;dot(x,GOLD,Math.cos(a)*118*k,Math.sin(a)*118*k,(56+5*Math.sin(t*3))*k,.6)}
  /* блики вспыхивают на концах лучей, свет пробегает по граням */
  for(let i=0;i<5;i++){const a=i*TAU/5-Math.PI/2,q=Math.max(0,Math.sin(t*1.25+i*2.513)),s=q*q*q*E;if(s>.02){const X=Math.cos(a)*168*k,Y=Math.sin(a)*168*k,L=34*s*k;dot(x,GOLD,X,Y,20*s*k,s);x.globalAlpha=s;x.fillStyle="#fff6dc";x.beginPath();for(let j=0;j<8;j++){const b=j*TAU/8+.0,r=j%2?1.6*k:L*(j%4?.62:1);x[j?"lineTo":"moveTo"](X+Math.cos(b)*r,Y+Math.sin(b)*r)}x.fill()}}
  {const n=((t*.32)%1)*10,i=Math.floor(n),u=n-i,p=j=>{const a=j*Math.PI/5-Math.PI/2,r=j%2?42:172;return[Math.cos(a)*r*k,Math.sin(a)*r*k]},A=p(i),B=p(i+1);for(let z=0;z<7;z++){const v=u-z*.045;if(v>0)dot(x,GOLD,A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v,(11-z)*k,(.95-z*.12)*E)}}
  if(birth&&e>.75){const f=1-Math.min(1,(t-t0-1.12)/.75);dot(x,GOLD,0,0,168*k,f*.9)}}}

const live=new Map;
const mount=()=>document.querySelectorAll("canvas[data-fx]").forEach(c=>{if(live.has(c))return;const f=starFx(c,c.dataset.fx==="birth"&&!still);live.set(c,f);if(still)f(3)});
new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});mount();
let last=0;const tick=ms=>{requestAnimationFrame(tick);if(document.hidden||ms-last<15)return;last=ms;for(const[c,f]of live){if(!c.isConnected){live.delete(c);continue}const r=c.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)f(ms/1000)}};if(!still)requestAnimationFrame(tick);
}
