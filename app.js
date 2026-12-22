'use strict';
const publicURL=/^https?:$/.test(location.protocol)&&!/(^localhost$|\.localhost$|\.local$|^127\.|^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\.|^0\.|^\[)/i.test(location.hostname)
 ?location.origin+location.pathname.replace(/\/index\.html$/,'/'):'';
if(publicURL){
 const preview=document.querySelector('[property="og:image"]');
 preview.content=new URL(preview.content,document.baseURI).href;
}
function drawCode(ctx){
 if(!publicURL)return false;
 try{
 const q=new TicketQR(0,0);q.addData(publicURL);q.make();
 const n=q.getModuleCount(),step=Math.floor(306/(n+8));
 if(step<2)return false;
 const startX=834-Math.floor(n*step/2),startY=1383-Math.floor(n*step/2);
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#fff';ctx.fillRect(681,1230,306,306);
 ctx.fillStyle='#102747';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))ctx.fillRect(startX+x*step,startY+y*step,step,step);
 ctx.restore();return true
 }catch{return false}
}
const measure=publicURL&&typeof goatSite==='string'&&/^[a-z0-9-]+$/.test(goatSite)&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
function metric(name){
 if(!measure)return;
 const pixel=new Image();pixel.referrerPolicy='no-referrer';
 pixel.src='https://'+goatSite+'.goatcounter.com/count?p='+name+'&e='+(name==='/'?0:1)+'&rnd='+Date.now()
}
if(measure){
 document.getElementById('privacy').textContent+=' 使用 GoatCounter 统计访问、首次答题和完成次数，不发送答案或职业。';
 metric('/')
}

const $=id=>document.getElementById(id),d=WanqiData,Q=d.questions,key='wanqi-v15',letters='ABCD', ext=d.modules.extra;
let a=Array(61).fill(''),b=Array(12).fill(''),issued=false,tracked=false;
try{
 const x=JSON.parse(localStorage.getItem(key));
 if(!x?.random&&x?.a?.length===61&&Q.every((q,i)=>['',...letters,...(q.kind==='task'?['X']:[])].includes(x.a[i]))&&x.b.length===12&&x.b.every(s=>['',...'ABCDE'].includes(s))){
 a=x.a;b=x.b;issued=x.issued;tracked=x.tracked??issued}
}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify({a,b,issued,tracked}))}catch{}};
const coords=[[24,23,520,254],[545,24,524,255],[22,285,520,240],[545,286,520,244],[503,534,574,405],[24,947,516,75],[550,955,521,471],[18,542,460,194]];
function pic(i){
 const [x,y,w,h]=coords[i];
 return '<span aria-hidden="true" class="pic" style="aspect-ratio:'+w+'/'+h+'"><img loading="lazy" decoding="async" alt="" src="images/items.webp" style="width:'+108900/w+'%;left:-'+100*x/w+'%;top:-'+100*y/h+'%"></span>'
}
function go(id){$(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'})}
function zoomOut(){$('zoom').close()}
function openReport(){$('zoom').showModal();$('zoom').scrollTo(0,0)}
const num=i=>String(i).padStart(2,'0');
function banner(j){
 if(j===1)return pic(7);
 if(j===0)return '';
 if(j===5)return pic(2);
 const bg=['','','#284366','#81a9ac','#d97849'][j];
 let art='<circle cx="310" cy="48" r="34" fill="#ffd078"/><path d="M0 125Q90 95 180 130T400 114V180H0Z" fill="#193450"/>';
 if(j===2){
 for(let x=-10;x<450;x+=17)art+='<path d="M'+x+' 0l-48 125" stroke="#fff7dc" opacity=".35"/>';
 for(let k=0;k<5;k++)art+='<g transform="translate('+(40+80*k)+' '+(65+k%2*16)+') rotate(18)"><path d="M0 -6V60q0 18 11 7" stroke="#efce91" fill="none" stroke-width="4"/><path d="M-48 22Q0 -32 48 22Q25 15 18 24Q0 16 -18 24Q-35 15 -48 22" fill="'+(k===2?'#de6034':'#101f35')+'"/></g>';
 }else if(j===3){
 for(let i=0;i<4;i++)art+='<g transform="translate('+(49+i*96)+' '+(93+12*(i%2))+')"><path d="M-22 0v39M10 0v39" stroke="#10243e" stroke-width="7"/><path d="M-37 0Q-50 -23 -28 -24Q-17 -47 2 -32Q25 -41 27 -22Q49 -5 30 9Q20 25 0 14Q-23 28 -37 0" fill="#fff1cd"/><ellipse cx="25" cy="-1" rx="14" ry="17" fill="#24314c"/><path d="M16 -3q4 5 7 0m4 0q4 5 7 0" fill="none" stroke="#ffedcb"/>'+(i===0?'<g stroke="#ef9b40" stroke-width="2" fill="none"><circle cx="19" cy="-3" r="7"/><circle cx="33" cy="0" r="7"/></g>':'')+'</g>';
 }else{
 for(let i=0;i<14;i++)art+='<path transform="translate('+(30*i)+' '+(8+27*Math.sin(i/13*Math.PI))+')" d="M0 0h28L14 24Z" fill="'+['#ffd078','#13365b','#ffefd4'][i%3]+'"/>';
 art+='<path d="M70 136Q180 133 236 114Q265 102 271 85Q304 82 290 112Q272 149 204 149H70Z" fill="#f5daa4"/><path d="M272 90l-4 -21m17 21l10 -19" stroke="#162745" stroke-width="4"/><circle cx="268" cy="69" r="5"/><circle cx="295" cy="71" r="5"/><circle cx="190" cy="94" r="48" fill="#173551"/><path d="M190 94q10 -10 14 3q1 19 -20 14q-31 -9 -13 -34q28 -29 49 5q18 35 -22 47" fill="none" stroke="#e49957" stroke-width="7"/>';
 }
 return '<svg class="sky" viewBox="0 0 400 165" aria-hidden="true"><defs><filter id="g'+j+'"><feTurbulence baseFrequency=".5" numOctaves="3"/></filter></defs><rect width="400" height="165" fill="'+bg+'"/>'+art+'<rect width="400" height="165" opacity=".31" filter="url(#g'+j+')"/></svg>'
}
const chapter=n=>n===61||n%10===1;
const anchor=n=>chapter(n)?'day'+n:d.transitions[n]?'pre'+n:'q'+n;
const missing=()=>a.indexOf('')+1;
function option(c,t,icon=''){return '<button class="opt'+(c==='X'?' skip':'')+'" data-c="'+c+'" aria-pressed="false">'+icon+'<b>'+c+'</b> '+t+'</button>'}
$('story').innerHTML=Q.map(q=>{
 const n=q.id,j=(n-1)/10,day=d.chapters[j];
 let h=day?'<section id="day'+n+'">'+banner(j)+'<small>'+day.name.split('｜')[0]+'　✦　DAY '+num(j+1)+'</small><h2>'+day.name.split('｜')[1]+'</h2><p>'+(j===0?'船靠岸了。</p><p>来接站的小哥举着一块硬纸板，<br>上头就一个字：</p><img loading="lazy" decoding="async" alt="两只手举着一块写着「你」的硬纸板" src="images/sign.webp"><p>你指了指自己。</p><p>他点点头，又冲你身后的三个人点了点头。':day.intro)+'</p></section>':n===61?'<section id="day61"><small>尾声</small><h2>船刚离开晚起镇</h2></section>':'';
 if(d.transitions[n])h+='<section id="pre'+n+'"><p>'+d.transitions[n]+'</p></section>';
 const task=q.kind==='task';
 return h+'<article id="q'+n+'" data-i="'+(n-1)+'"><label>'+num(n)+' / 61　'+(task?'票根 · 可跳过':'')+'</label>'+(n===20?pic(4):'')+'<h3>'+q.prompt+'</h3>'+(n===36?'<button class="report" onclick="openReport()"><img loading="lazy" decoding="async" src="images/report.svg" alt="'+q.material+'">点开看大图　＋</button>':q.material?'<blockquote>'+q.material+'</blockquote>':'')+'<div class="'+(n===3?'tickets':'')+'">'+Object.entries(q.options).map(([c,t],i)=>option(c,t,n===3?pic(i):'')).join('')+(task?option('X','这张票根先跳过'):'')+'</div><div class="reply"></div></article>'
}).join('');
$('grid').innerHTML=Q.map(q=>'<button data-j="'+q.id+'">'+num(q.id)+'</button>').join('');
function mark(el,c){el.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o.dataset.c===c))}
function paint(i){
 const el=$('q'+(i+1));mark(el,a[i]);el.querySelector('.reply').textContent=Q[i].reply?.[a[i]]||'';
 const reply=el.querySelector('.reply');
 if(reply.textContent){
 const btn=document.createElement('button');btn.textContent='下滑继续　↓';btn.onclick=()=>go(anchor(i+2));reply.append(btn)
 }
 $('grid').children[i].className=a[i]?'done':''
}
function progress(){
 const n=a.filter(Boolean).length;
 $('count').textContent=n+' / 61';$('bar').style.width=n*100/61+'%';
 $('resume').textContent=n===61?'看结果 ↓':'继续答题 ↓';
 $('status').textContent=n<61?'还有 '+(61-n)+' 个空位，票根也可以选跳过。':'61 个选择，都记在船票背面了。';
 $('submit').textContent=n<61?'回到第 '+missing()+' 题':'领取回程票 →';
 $('begin').textContent=n?(issued?'查看回程票　↓':'继续旅行　↓'):'登船出发　↓';
 $('finish').hidden=issued; save()
}
function refresh(){a.forEach((_,i)=>paint(i));progress()}
function next(){if(missing())go(anchor(missing()));else issue()}
$('resume').onclick=next;$('begin').onclick=()=>a.some(Boolean)?next():go('sea');
$('submit').onclick=next;$('menu').onclick=()=>$('mapbox').showModal();
$('grid').onclick=e=>{const n=e.target.dataset.j;if(n){$('mapbox').close();go('q'+n)}};
$('story').onclick=e=>{
 const el=e.target.closest('.opt');if(!el)return;
 const box=el.closest('article'),i=+box.dataset.i;
 if(!a.some(Boolean))metric('board');
 a[i]=el.dataset.c;issued=false;$('result').innerHTML='';$('extra').hidden=true;paint(i);progress();
 const reply=box.querySelector('.reply');
 if(reply.textContent){
 const ms=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1100;
 reply.animate([{clipPath:'inset(0 0 100% 0)',opacity:0},{clipPath:'inset(0)',opacity:1}],{duration:ms,easing:'ease-in-out'});
 reply.lastChild.animate([{opacity:0},{opacity:1}],{duration:ms/3,delay:ms,fill:'backwards'});
 reply.scrollIntoView({block:'nearest',behavior:ms?'smooth':'instant'})
 }
 else go(i===60?'finish':anchor(i+2))
};
function replace(){
 if(a.some(Boolean)&&!confirm('清空本次答卷，重新登船？'))return;
 $('mapbox').close();a.fill('');b.fill('');issued=false;tracked=false;$('extra').hidden=true;$('result').innerHTML='';refresh();window.scrollTo(0,0)
}
$('reset').onclick=replace;
function card(c){
 const f=c.record,code=f.occupationCode||f.relatedCode;
 const row=(label,value)=>'<div><span>'+label+'</span><b>'+value+'</b></div>';
 return '<p>'+c.text+'</p><div class="archive"><header>晚起镇职业档案 <code>№ '+c.id+'</code></header>'+
 (code?row(({相关:'相关职业',细分:'对应职业',同名:'正式名称'})[f.relation],f.occupation||f.relatedOccupation)+row(f.relatedCode?'相关职业编码':'国家职业编码','<code>'+code+'</code>'):row('国家职业编码','暂无可确认的独立编码'))+
 row('所属行业',f.division+'<br>'+f.industry+'　<code>'+f.industryCode+'</code>')+
 '<footer>'+f.scope+'</footer></div><h3>也有这样的日子</h3><p>'+c.cost+'</p>'
}
function poster(r){
 const target=$('poster'),btn=$('png'),img=new Image(),m=r.main,stamp=r.stamp||r.ending;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=1080;canvas.height=1620;ctx.scale(3,3);
 const ink='#163452',red='#b24329',paper='#ffedc6';
 function line(t,x,y,size,col=ink,font='sans-serif',w=284){
 ctx.fillStyle=col;ctx.font='bold '+size+'px '+font;ctx.fillText(t,x,y,w)
 }
 btn.disabled=true;
 img.onload=()=>{
 ctx.fillStyle=ink;ctx.fillRect(0,0,360,540);
 ctx.save();ctx.beginPath();ctx.roundRect(15,15,330,510,7);ctx.clip();
 ctx.fillStyle=paper;ctx.fillRect(15,15,330,510);
 const h=img.width*207/330;
 ctx.drawImage(img,0,Math.max(0,(img.height-h)/2),img.width,Math.min(h,img.height),15,15,330,207);
 ctx.restore();
 line('晚 起 镇   →   现 实 世 界',35,251,12);
 line('NO. '+(m?.id||'PASS'),252,251,12,red,'monospace');
 ctx.fillStyle=ink;ctx.fillRect(35,264,290,1);
 line(r.mode==='net'?'船又开回了公司楼下':m?'我在岛上的另一份工作':'我领到了一张',35,294,13,red);
 line(m?.name||'全岛通票',33,341,38,ink,'"Songti SC",serif',287);
 line(m?.title||r.alternatives.map(x=>x.name).join(' · '),35,371,16);
 ctx.strokeStyle='#977351';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(15,397);ctx.lineTo(345,397);ctx.stroke();ctx.setLineDash([]);
 for(const x of [15,345]){ctx.beginPath();ctx.arc(x,397,10,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill()}
 line('回 程 票    /    DAY 07',35,429,12,red);
 line(stamp.title,35,458,19,ink,'"Songti SC",serif',195);
 line('收件人　七天前的我',35,498,13);
 if(drawCode(ctx)){
 line('扫码登船  →',158,498,11,red);
 }else{
 ctx.translate(280,463);ctx.rotate(-.24);ctx.strokeStyle=red;
 for(const rad of [42,38]){ctx.beginPath();ctx.arc(0,0,rad,0,Math.PI*2);ctx.stroke()}
 ctx.textAlign='center';line('✦',0,-15,12,red);line('晚起镇',0,6,17,red,'serif');line('已 登 船',0,24,10,red);
 }
 target.src=canvas.toDataURL('image/png');btn.disabled=false;
 btn.onclick=()=>{const link=document.createElement('a');link.href=target.src;link.download='晚起镇 · '+(m?.name||'通票')+'.png';link.click()}
 };
 img.src='images/return.webp'
}
function issue(scroll=true){
 const r=Wanqi.settle(a.join(''),b.every(Boolean)?b.join(''):''),m=r.main,egg=r.ending;
 if(scroll&&!tracked){metric('finish');tracked=true}
 issued=true;progress();$('extra').hidden=true;
 $('result').innerHTML='<small>晚起镇　✦　'+'回程票'+'</small><img id="poster" alt="晚起镇回程票"><button class="cta" id="png">保存回程票图片</button><p>'+r.heading+'</p>'+(m?'<h1>'+m.name+'</h1><h3>'+m.title+'</h3>'+card(m)+'<p>'+r.aside+'</p>':'')+(r.stamp?'<aside>性格印章<h2>'+r.stamp.title+'</h2>'+r.stamp.text+'</aside>':'')+r.pairs.map(p=>'<h3>'+p.title+'</h3><small>'+p.degree+'</small><p>'+p.text+'</p>').join('')+'<h3>'+r.altHeading+'</h3>'+r.alternatives.map(c=>'<details><summary>'+c.name+' · '+c.title+'</summary>'+card(c)+'</details>').join('')+'<p>'+r.coda+'</p><aside>随票附赠<h2>'+egg.title+'</h2><b>'+egg.subtitle+'</b><p>'+egg.text+'</p>'+egg.closing+'</aside><p class="fine">'+r.notice+'</p><details><summary>查看我的答卷</summary><p style="overflow-wrap:anywhere">'+a.join('').match(/.{1,10}/g).join(' ')+'</p></details><div class="buttons"><button class="cta" id="download">保存文字回程票</button><button class="link" id="more">明年还来吗？ · 选答 12 题</button><br><button class="link" id="again">重新测试</button></div>';
 poster(r);
 if(publicURL){
 const share=document.createElement('button');share.className='link';share.style.cssText='display:block;margin:0 auto 24px';share.textContent='邀请朋友上船';
 $('png').after(share);share.onclick=async()=>{
 try{
 if(navigator.share)await navigator.share({url:publicURL,title:document.title,text:'七天后的你寄来一张船票。'});
 else{await navigator.clipboard.writeText(publicURL);share.textContent='登船链接已复制'}
 }catch(e){if(e.name!=='AbortError')prompt('复制登船链接',publicURL)}
 }}
 $('again').onclick=()=>replace();$('more').onclick=extra;
 $('download').onclick=()=>{let t=document.createElement('a');t.href=URL.createObjectURL(new Blob([Wanqi.render(r)],{type:'text/plain;charset=utf-8'}));t.download='晚起镇回程票.txt';t.click();setTimeout(()=>URL.revokeObjectURL(t.href),5000)};
 if(scroll)go('result')
}
function extra(){
 const el=$('extra');el.hidden=false;
 el.innerHTML='<h2>明年还来吗？</h2><p style="white-space:pre-line">'+ext.intro.split('##')[0].split('\n').slice(1).join('\n')+'</p><p>只补充性格解读，不改变职业推荐。</p>'+ext.questions.map((q,i)=>'<article id="e'+i+'" data-i="'+i+'"><small>选答 '+(i+1)+' / 12</small><h3>'+q.prompt+'</h3><p>① '+q.left+'</p><p>② '+q.right+'</p>'+['肯定选①','偏向①','两边都行','偏向②','肯定选②'].map((t,j)=>option('ABCDE'[j],t)).join('')+'</article>').join('')+'<button class="cta" id="extraDone">更新回程票</button>';
 b.forEach((x,i)=>mark($('e'+i),x));
 el.onclick=e=>{let o=e.target.closest('.opt');if(!o)return;let i=+o.closest('article').dataset.i;b[i]=o.dataset.c;mark($('e'+i),b[i]);save();go(i<11?'e'+(i+1):'extraDone')};
 $('extraDone').onclick=()=>b.every(Boolean)?issue():go('e'+b.indexOf(''));go('extra')
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
refresh();if(issued&&!missing())issue(false);
