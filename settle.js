/* 晚起镇 · 文字结算器。可在浏览器里顺序载入 data.js、settle.js，或直接运行 node settle.js。
   纯函数 settle(main, extra?) 返回供玩家阅读的结构。不需要网络、随机数、日期或第三方包。 */
(function (root) {
  "use strict";
  const node = typeof module !== "undefined" && module.exports && typeof require === "function";
  const data = node ? require("./data.js") : root.WanqiData;
  if (!data) throw Error("请先加载 data.js");
  const {questions, jobs, endings, scoring: rules, modules: m} = data;
  const clean = s => String(s ?? "").replace(/\s/g, "").toUpperCase();
  const compare = (a,b) => {
    for (let i=0; i<a.length; i++) if (a[i]!==b[i]) return b[i]-a[i];
    return 0;
  };
  // 固定校准分只参与线下排序。互联网门槛使用原始最高分。
  const offsets = {
    "J007": -7,
    "J008": 13,
    "J012": 1,
    "J022": 10,
    "J024": -4,
    "J037": 6,
    "J040": 2,
    "J044": 3,
    "J046": 7,
    "J051": 4,
    "J053": 12,
    "J056": 1,
    "J057": -3,
    "J062": 5,
    "J066": 6,
    "J068": -15,
    "J070": 1,
    "J071": 7,
    "J072": -1,
    "J073": -7,
    "J075": 8,
    "J076": 14,
    "J082": 4,
    "J084": 2,
    "J095": -11,
    "J097": -9,
    "J098": -1,
    "J099": -15,
    "J100": -3,
    "J101": -4,
    "J103": 5,
    "J113": -10,
    "J116": -2,
    "J117": 1,
    "J120": 10,
    "J125": -6,
    "J126": -11,
    "J127": 8,
    "J128": 17,
    "J130": -18,
    "J131": -17,
    "J133": -15,
    "J137": 6,
    "J141": 8,
    "J150": -11,
    "J155": 7,
    "J157": -21,
    "J158": -3,
    "J159": 5,
    "J162": -4,
    "J164": -9,
    "J166": -3,
    "J168": -4
};
  function evaluate(input) {
    const s = clean(input);
    if(s.length!==questions.length) throw Error("主卷需要 61 个答案，跳过的票根填 X。");
    const dims=data.traits.map(t=>t.id);
    const counts=Object.fromEntries(dims.map(k=>[k,0]));
    const delta={...counts}, pos={A:0,B:0,C:0,D:0};
    for(const q of questions) {
      const a=s[q.id-1];
      if(q.kind==="task" && a==="X") continue;
      if(!Object.hasOwn(q.options,a)) throw Error("第 "+q.id+" 题的答案无效。");
      if(q.kind==="story") { counts[q.axes[a]]++; pos[a]++; }
      if(q.kind==="task") delta[q.axis]+=a===q.answer?1:-1;
    }
    const units=Object.fromEntries(dims.map(k=>[k,counts[k]*rules.story_unit+delta[k]]));
    const top=dims.slice().sort((a,b)=>units[b]-units[a] || counts[b]-counts[a]);
    const ranked=jobs.map(j=>{
      const values=[...j.profile.replace("/","")].map(k=>units[k]);
      const total=values.reduce((v,x,i)=>v+x*rules.role_weights[i],0);
      return {j,key:[total,...values]};
    }).sort((a,b)=>compare(a.key,b.key));
    const local=ranked.filter(x=>!x.j.internet), online=ranked.filter(x=>x.j.internet);
    const vals=Object.values(counts);
    const pass=Math.max(...vals)-Math.min(...vals)<=rules.flat_spread ||
        Math.max(...Object.values(pos))>=rules.position_limit;
    const net=!pass && online[0].key[0]-local[0].key[0]>=rules.internet_gap &&
        [...online[0].j.profile.slice(0,2)].every(k=>counts[k]>=rules.internet_min);
    for(const item of local) item.key[0]+=offsets[item.j.id]||0;
    local.sort((a,b)=>compare(a.key,b.key) || jobs.indexOf(a.j)-jobs.indexOf(b.j));
    const best=net?online:local;
    const near=!pass&&!net&&local[0].key[0]-local[1].key[0]<=rules.near_gap;
    const tied=!pass&&best[0].key[0]===best[1].key[0];
    const main=pass?null:best[0].j;
    let routes=[local[0].j];
    if (near) routes.push(local[1].j);
    for(const {j} of local.slice(1)){
      if(routes.every(p=>p.family!==j.family)) routes.push(j);
      if(routes.length===3) break;
    }
    if(pass) routes=rules.samples.map(n=>jobs.find(j=>j.name===n));
    const ending=endings.find(e=>{
      if(pass&&!["E02","E12"].includes(e.id)) return false;
      if(e.rule==="internet") return net;
      if(e.rule==="default") return true;
      return Object.entries(e.rule).every(([q,v])=>s[Number(q)-1]===v);
    });
    return {main,net,pass,near,tied,top,routes,ending,coda:questions.at(-1).after[s.at(-1)]};
  }
  function variant(v) {
    const n=v.filter(x=>x<0).length, p=v.filter(x=>x>0).length;
    if(n&&p) return n===p?"MC":n>p?"ML":"MR";
    if(n+p===0) return "C";
    if(n+p===1) return n?"LS":"RS";
    return (n?"L":"R")+Math.abs(v.slice().sort((a,b)=>a-b)[1]);
  }
  function pairs(extra) {
    const s=clean(extra);
    if(!s) return [];
    if(!/^[ABCDE]{12}$/.test(s)) throw Error("选答短篇需要 12 个 A 至 E，也可整段留空。");
    return m.pairs.map(axis=>{
      const v=axis.keys.map(k=>Math.sign(k)*("ABCDE".indexOf(s[Math.abs(k)-1])-2));
      const key=variant(v);
      const degree=m.degrees[key].replace("{L}",axis.left).replace("{R}",axis.right);
      return {title:axis.left+" ↔ "+axis.right,degree,text:axis.copy[key]};
    });
  }
  function card(j) {
    const {id,name,title,text,cost,try:trial}=j;
    const f=j.fact;
    const record={relation:f.relation,division:f.division,industry:f.industry,industryCode:f.industryCode,scope:f.scope,
                  occupationSource:f.occupationSource,industrySource:f.industrySource};
    if(f.relation==="相关") Object.assign(record,{relatedOccupation:f.relatedOccupation,relatedCode:f.relatedCode});
    else if(f.code) Object.assign(record,{occupation:f.occupation,occupationCode:f.code});
    const official=m.labels[f.relation]+((f.code||f.relatedCode)?"　"+(f.occupation||f.relatedOccupation)+"　·　"+(f.code||f.relatedCode):"");
    return {id,name,title,text,cost,trial,record,
      finePrint:[official,m.headings.industry+"　"+f.division+" › "+f.industry+"（"+f.industryCode+"）",f.scope]};
  }
  function settle(input,extra="") {
    const r=evaluate(input);
    const mode=r.pass?"pass":r.net?"net":"local";
    const [first,second]=r.top;
    const b=m.stamps.find(b=>b.first===first&&b.seconds.includes(second));
    const mail=m.letters.find(n=>r.pass?n.first==="PASS":r.net?n.first==="NET":
        n.first===first&&n.seconds.includes(second));
    const {id,title,subtitle,text,closing}=r.ending;
    return {mode,heading:m.intro[mode],main:r.main?card(r.main):null,
      aside:r.tied?m.tied:r.near?m.near.replace("{job}",r.routes[1].name):"",
      stamp:r.pass?null:{id:b.id,title:b.title,text:b.text},
      pairs:pairs(extra),letter:{id:mail.id,text:mail.text},
      altHeading:m.alts[mode],alternatives:r.routes.filter(j=>j!==r.main).map(card),
      coda:r.coda,ending:{id,title,subtitle,text,closing},notice:m.notice};
  }
  function render(r) {
    const h=m.headings,blocks=[r.heading],j=r.main,e=r.ending;
    if(j) blocks.push(j.name,j.title,j.text,j.finePrint.join("\n"),r.aside);
    if(r.stamp) blocks.push(h.stamp+" · "+r.stamp.title,r.stamp.text);
    if(r.pairs.length) {
      blocks.push(h.pairs);
      for(const p of r.pairs) blocks.push(p.title+"　｜　"+p.degree+"\n"+p.text);
    }
    if(j) blocks.push(h.cost+"\n"+j.cost);
    blocks.push(r.altHeading);
    for(const a of r.alternatives) blocks.push(a.name+" · "+a.title+"\n"+a.text+"\n"+a.finePrint.join("\n"));
    blocks.push(h.coda,r.coda,h.ending+" · "+e.title,e.subtitle,e.text,e.closing,r.notice);
    return blocks.filter(Boolean).join("\n\n");
  }
  const api={settle,render,pairs};
  if(node){
    module.exports=api;
    if(require.main===module){
      try {
        const args=process.argv.slice(2), plain=args.filter(v=>!v.startsWith("--"));
        if(plain.length>2) throw Error("请将整份主卷放在一对引号里，加题答案另用一对引号。");
        const r=settle(plain[0],plain[1]);
        console.log(args.includes("--json")?JSON.stringify(r,null,2):render(r));
      } catch(e) {console.error(e.message);process.exitCode=1;}
    }
  } else root.Wanqi=api;
})(globalThis);
