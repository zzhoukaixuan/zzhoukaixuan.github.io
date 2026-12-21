(()=>{
const cv=document.getElementById('surface'),ctx=cv.getContext('2d');
const {sin,cos,PI}=Math,T=PI*2;
let seed=826;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dots=[],cloud=[],edges=[];
const n=198,m=56;
for(let j=0;j<m;j++)for(let i=0;i<n;i++){
const u=T*(i+.22*sin(j*.55))/n,v=T*j/m;
dots.push({u,v,cu:cos(u),su:sin(u),c2:cos(u*2),s2:sin(u*2),cv:cos(v),sv:sin(v),r:.65+rand()*.64,jitter:rand()*.008});
}
for(let i=0;i<810;i++){
const u=rand()*T,r=.38+rand()*.61;
cloud.push({x:r*1.96*cos(u),y:r*1.38*sin(u),z:rand()*2-1,r:.45+rand()**3*2.2,k:rand()})
}
for(let i=0;i<cloud.length;i++)for(let j=0;j<i;j++){
let a=cloud[i],b=cloud[j],l=(a.x-b.x)**2+(a.y-b.y)**2;
if(l<.057&&a.r+b.r>3.25&&rand()<.44)edges.push([a,b]);
}
let width,height,dx=0,dy=0,drag=false,phase=0,prev=0,active=true,last=0,frame=0,angle=0;
const colors=['#00abbf','#00a3da','#008df5','#0072fb','#1756f7','#3047f4','#4c42f3','#6242ed','#813ff1','#993ce3'];
const night=['#44ecff','#43ddff','#39c7ff','#439cff','#6585ff','#887bff','#987aff','#ae73ff','#c788ff','#df8fff'];
function paint(){
const palette=dark?night:colors;
ctx.clearRect(0,0,width,height);
const sc=Math.min(width/4.02,height/2.98),ox=width*.5,oy=height*.51;
const ax=angle+.12*sin(phase*.85),tilt=.83+dy+.09*sin(phase*.78),ct=cos(tilt),st=sin(tilt),s=sin(ax),c=cos(ax);
const a=cos(.21),b=sin(.21);
const wave=.44*sin(phase*.72)-.4,ca=cos(wave),sa=sin(wave);
const sx=.15*sin(phase*.55),cy=cos(sx),sy=sin(sx);
for(let p of cloud){
p.px=ox+sc*(p.x*cy-p.z*sy+.031*sin(phase+p.k*10));
p.py=oy+sc*(p.y+.035*cos(phase*.8+p.x*4));
}
ctx.beginPath();ctx.strokeStyle=palette[4];ctx.lineWidth=.7;ctx.globalAlpha=dark?.28:.19;
for(let [p,q] of edges){ctx.moveTo(p.px,p.py);ctx.lineTo(q.px,q.py)}ctx.stroke();
for(let p of cloud){
ctx.fillStyle=palette[Math.min(9,Math.max(0,Math.floor(4.6+p.x*2+p.z*2)))];
ctx.globalAlpha=.15+.6*p.k;ctx.beginPath();ctx.arc(p.px,p.py,p.r*Math.min(1,sc/150),0,T);ctx.fill()
}
for(let p of dots){
let size=.392+.092*p.c2+.046*p.su;
let radius=1+p.cv*size+.093*p.s2+p.jitter;
let x=radius*p.cu,y=radius*p.su;
let z=.54*(p.s2*ca+p.c2*sa)+p.sv*(size+.053)+.095*p.cu;
let x1=x*c-z*s, z1=z*c+x*s;
let y1=y*ct-z1*st;
p.depth=y*st+z1*ct;
let k=1+.052*p.depth;
p.px=ox+sc*k*(x1*a+y1*b)*1.13;
p.py=oy+sc*k*(y1*a-x1*b);
p.tone=Math.min(9,Math.max(0,Math.floor(4.5+2.8*x1+2.2*y1+1.25*p.sv)));
}
ctx.lineWidth=Math.min(.83,sc*.0044);
for(let j=0;j<m;j++){
ctx.globalAlpha=(j%4===0?.37:.2)*(dark?1.35:1);
for(let f=0;f<n;f+=18){
ctx.strokeStyle=palette[dots[j*n+f+9].tone];ctx.beginPath();
for(let i=f;i<=f+18;i++){let p=dots[j*n+(i%n)];if(i===f)ctx.moveTo(p.px,p.py);else ctx.lineTo(p.px,p.py)}
ctx.stroke()
}
}
ctx.globalAlpha=dark?.19:.12;
for(let i=0;i<n;i+=2){
ctx.strokeStyle=palette[dots[i].tone];ctx.beginPath();
for(let j=0;j<=m;j++){let p=dots[(j%m)*n+i];if(j===0)ctx.moveTo(p.px,p.py);else ctx.lineTo(p.px,p.py)}ctx.stroke()
}
const fac=Math.min(1.25,sc/178);
for(let p of dots){
ctx.fillStyle=palette[p.tone];ctx.globalAlpha=Math.min(.99,.75+.23*p.depth);
let radius=p.r*fac*(1.05+.29*p.depth);
ctx.beginPath();ctx.arc(p.px,p.py,radius,0,T);ctx.fill()
}
ctx.globalAlpha=1;
}
function loop(t){
frame=0;if(!active||paused||drag||document.hidden)return;
if(t-last>=48){phase+=Math.min(.08,(t-last)*.001)*.4;last=t;paint()}
frame=requestAnimationFrame(loop)
}
function refresh(){paint();if(!frame&&!paused&&active)frame=requestAnimationFrame(loop)}
new ResizeObserver(()=>{width=cv.clientWidth;height=cv.clientHeight;let dpr=Math.min(devicePixelRatio,2);cv.width=width*dpr;cv.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);refresh()}).observe(cv);
new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)refresh()}).observe(cv);
window.addEventListener('renderplot',refresh);document.addEventListener('visibilitychange',refresh);
cv.onpointerdown=e=>{drag=true;dx=e.clientX;prev=e.clientY;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;angle+=(e.clientX-dx)*.009;dy=Math.max(-.7,Math.min(.68,dy+(e.clientY-prev)*.006));prev=e.clientY;dx=e.clientX;paint()};
cv.onlostpointercapture=()=>{drag=false;refresh()};
cv.ondblclick=()=>{angle=0;dy=0;refresh()};
})();
