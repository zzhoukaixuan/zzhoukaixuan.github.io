const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const paths={
globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
moon:'<path d="M21 13a9 9 0 1 1-10-10 7.5 7.5 0 0 0 10 10Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',x:'<path d="m5 5 14 14M5 19 19 5"/>',
cap:'<path d="m2 9 10-5 10 5-10 5ZM6 11v6q6 5 12 0v-6m4-2v7"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 8 6q1 1 2 0l8-6"/>',
github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.63 22.41c.58.11.79-.25.79-.55l-.01-2.15c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.14l-.02 3.17c0 .3.21.67.8.55A11.5 11.5 0 0 0 12 .8Z"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
paper:'<path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 5h6"/>',
quote:'<path d="M3 18v-7c0-3 2-5 6-6v3c-2 .5-3 1.5-3 3h4v7Zm11 0v-7c0-3 2-5 6-6v3c-2 .5-3 1.5-3 3h4v7Z"/>',
book:'<path d="M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14"/>',
nodes:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/>',
terminal:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="m6 8 4 4-4 4m7 0h5"/>',
layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>';
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const root=document.documentElement;
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
let en=read('language')==='en',dark=read('theme')==='dark',paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tr=(c,e)=>en?e:c;
const bilingual=all('[data-en]').map(el=>[el,el.innerHTML]);
function setLabel(s,t){const el=$(s);el.setAttribute('aria-label',t);el.title=t}
function pauseUI(){
$('#pause').innerHTML=icon(paused?'play':'pause');
setLabel('#pause',paused?tr('播放动画','Play animation'):tr('暂停动画','Pause animation'))
}
function update(){
root.lang=en?'en':'zh-CN';root.classList.toggle('dark',dark);
document.title=tr('周凯旋 · Kaixuan Zhou | 北京交通大学','Kaixuan Zhou | Beijing Jiaotong University');
for(const [el,cn] of bilingual)el.innerHTML=tr(cn,el.dataset.en);
$('#language span').textContent=tr('EN','中文');
$('#mode').innerHTML=icon(dark?'sun':'moon');
setLabel('#language',tr('Switch to English','切换至中文'));
setLabel('#mode',dark?tr('浅色模式','Light mode'):tr('深色模式','Dark mode'));
setLabel('#menu',tr('菜单','Menu'));setLabel('nav',tr('页面导航','Navigation'));setLabel('#close',tr('关闭','Close'));
setLabel('#figure',tr('放大 HAMVC 框架图','Enlarge HAMVC framework'));
setLabel('canvas',tr('三维粒子曲面 · 拖动旋转','3D particle surface · Drag to rotate'));
$('canvas').removeAttribute('title');
pauseUI();window.dispatchEvent(new Event('renderplot'));
}
update();
$('#language').onclick=()=>{en=!en;save('language',en?'en':'zh');update();highlight()};
$('#mode').onclick=()=>{dark=!dark;save('theme',dark?'dark':'light');update()};
$('#pause').onclick=()=>{paused=!paused;pauseUI();window.dispatchEvent(new Event('renderplot'))};
function menu(open){$('#menu').innerHTML=icon(open?'x':'menu');$('#menu').setAttribute('aria-expanded',open);$('nav').classList.toggle('open',open)}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const links=all('nav a');function highlight(){
let id='#home';
for(let a of links)if($(a.hash).getBoundingClientRect().top<=135)id=a.hash;
if(window.innerHeight+scrollY>=root.scrollHeight-4)id=['#education','#honors'].includes(location.hash)?location.hash:'#honors';
for(let a of links){a.classList.toggle('active',id===a.hash);if(id===a.hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
['scroll','hashchange','resize','load'].forEach(k=>window.addEventListener(k,highlight,{passive:true}));
const modal=$('#popup');
modal.setAttribute('aria-labelledby','dialogtitle');
function show(title,markup,big=false){modal.classList.toggle('large',big);$('#dialogtitle').textContent=title;$('#content').innerHTML=markup;modal.showModal()}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{let b=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()};
function copyable(value){
const btn=$('#copy');
btn.onclick=async()=>{
try{await navigator.clipboard.writeText(value);btn.textContent=tr('已复制','Copied')}
catch{const range=document.createRange();range.selectNodeContents($('.value'));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent=tr('已选中，请复制','Selected. Copy manually')}
}
}
const email='24120309@bjtu.edu.cn';
$('#mail').onclick=()=>{show(tr('联系我','Contact me'),'<p class="email value">'+email+'</p><div class="actions"><a class="primary" href="mailto:'+email+'">'+icon('mail')+tr('撰写邮件','Compose email')+'</a><button id="copy">'+icon('copy')+tr('复制邮箱','Copy address')+'</button></div>');copyable(email)};
$('#figure').onclick=()=>show(tr('HAMVC 模型框架','HAMVC framework'),'<img src="hamvc.png" alt="HAMVC framework">',true);
$('#abstract').onclick=()=>{let s=$('#summary');s.hidden=!s.hidden;$('#abstract').setAttribute('aria-expanded',!s.hidden)};
const bib=`@article{zhou2026hamvc,
  author = {Zhou, Kaixuan and Li, Pengyuan and Zhang, Jiahui and Chang, Dongxia and Wang, Yiming and Zhao, Yao},
  title = {Beyond One-Layer Decision: Hierarchical Multi-View Clustering With Progressive Cross-Layer Fusion},
  journal = {IEEE Transactions on Circuits and Systems for Video Technology},
  year = {2026},
  volume = {36},
  number = {9},
  pages = {14240--14251},
  doi = {10.1109/TCSVT.2026.3700140}
}`;
$('#cite').onclick=()=>{show('BibTeX','<pre class="value">'+bib+'</pre><div class="actions"><button class="primary" id="copy">'+icon('copy')+tr('复制引用','Copy citation')+'</button><a download="zhou2026hamvc.bib" href="data:text/plain;charset=utf-8,'+encodeURIComponent(bib)+'">'+tr('下载 .bib','Download .bib')+'</a></div>');copyable(bib)};
$('#method').onclick=()=>show(tr('不完整多视图聚类','Incomplete multi-view clustering'),[
[tr('视图之间的联系','Relationships across views'),tr('给定一个样本的部分观测，能否推断其他视图中与类别相关的信息？','Which clues about the other views can we infer from the available observations?')],
[tr('样本之间的联系','Relationships across samples'),tr('两个样本拥有的视图不完全相同时，怎样衡量它们的相似程度？','How can we compare two samples when their sets of observed views differ?')],
[tr('聚类的稳定性','Clustering stability'),tr('当缺失比例和缺失模式改变时，哪些样本仍能稳定地聚在一起？','Which groups remain consistent as the rate and pattern of missing views change?')]
].map(([h,p])=>'<h4>'+h+'</h4><p>'+p+'</p>').join(''));
