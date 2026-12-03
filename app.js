const DATA = {
  weapons:[
    {id:"w1",name:"突击步枪数据库",type:"武器分类",desc:"整理各突击步枪的解锁条件、基础数据、配件与实测配置。",status:"资料框架",mode:"MP"},
    {id:"w2",name:"冲锋枪数据库",type:"武器分类",desc:"近距离与机动性武器；后续补充射程、TTK 与后坐力实测。",status:"资料框架",mode:"MP"},
    {id:"w3",name:"狙击枪数据库",type:"武器分类",desc:"伤害区间、命中部位、子弹速度与远距离配置。",status:"资料框架",mode:"MP"},
    {id:"w4",name:"DMZ 武器配置",type:"装备配置",desc:"适合任务推进、PVE、生存和撤离的配置记录。",status:"待补充",mode:"DMZ"}
  ],
  camo:[
    {id:"c1",name:"基础迷彩挑战",type:"迷彩进度",desc:"记录每把武器的基础挑战要求与完成情况。",status:"可追踪",mode:"MP"},
    {id:"c2",name:"Gold / 金色迷彩",type:"Mastery",desc:"记录前置挑战、解锁条件与实际计数情况。",status:"可追踪",mode:"MP"},
    {id:"c3",name:"远射挑战",type:"挑战机制",desc:"记录有效距离、适用地图、武器和挑战计数验证。",status:"待核实",mode:"MP"},
    {id:"c4",name:"DMZ 迷彩进度",type:"跨模式",desc:"记录 DMZ 对应挑战要求，避免将不同模式条件混用。",status:"待核实",mode:"DMZ"}
  ],
  dmz:[
    {id:"d1",name:"任务与阵营",type:"任务库",desc:"任务前置、目标、步骤、奖励和失败条件。",status:"待录入",mode:"DMZ"},
    {id:"d2",name:"钥匙与地点",type:"探索",desc:"钥匙获取、对应地点、开启位置和战利品记录。",status:"待录入",mode:"DMZ"},
    {id:"d3",name:"Boss 与高威胁区域",type:"战斗情报",desc:"位置、机制、推荐装备和撤离风险。",status:"待录入",mode:"DMZ"},
    {id:"d4",name:"撤离与生存",type:"生存指南",desc:"撤离点、特殊撤离条件、背包与装备管理。",status:"待录入",mode:"DMZ"}
  ],
  library:[
    {id:"l1",name:"多人模式地图",type:"地图资料",desc:"地图布局、出生点、路线、狙击线与目标点。",status:"待录入",mode:"MP"},
    {id:"l2",name:"游戏模式规则",type:"模式资料",desc:"胜利条件、计分方式、时间限制和特殊规则。",status:"待录入",mode:"MP"},
    {id:"l3",name:"装备、技能与连杀奖励",type:"装备资料",desc:"装备效果、搭配思路、解锁等级与使用场景。",status:"待录入",mode:"MP"},
    {id:"l4",name:"版本更新日志",type:"版本情报",desc:"记录补丁日期、平衡性调整及受影响的攻略条目。",status:"待录入",mode:"ALL"},
    {id:"l5",name:"Prestige 与升级",type:"成长系统",desc:"玩家等级、武器等级、经验效率与解锁路线。",status:"待核实",mode:"ALL"}
  ]
};
const titles={home:"战场总览",weapons:"武器数据库",camo:"迷彩追踪",dmz:"DMZ 情报",library:"资料库"};
let active="home",filter="全部",query="";
const state=JSON.parse(localStorage.getItem("mw4wiki-state")||'{"done":[],"saved":[]}');
const view=document.getElementById("view");
const allItems=()=>Object.values(DATA).flat();
function save(){localStorage.setItem("mw4wiki-state",JSON.stringify(state));updateStats()}
function updateStats(){document.getElementById("trackedCount").textContent=state.saved.length;document.getElementById("doneCount").textContent=state.done.length}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
function itemCard(x){const done=state.done.includes(x.id),saved=state.saved.includes(x.id);return `<article class="card"><div class="card-top"><div><h3>${x.name}</h3><p>${x.desc}</p></div><span class="tag">${x.mode==="ALL"?"综合":x.mode}</span></div><div class="meta"><span>${x.type}</span><span>状态：${done?"已完成":x.status}</span></div><div class="progress"><i style="width:${done?100:0}%"></i></div><div class="actions"><button class="btn ${done?"done":"primary"}" data-action="done" data-id="${x.id}">${done?"✓ 已完成":"标记完成"}</button><button class="btn" data-action="save" data-id="${x.id}">${saved?"★ 已收藏":"☆ 收藏"}</button></div></article>`}
function renderHome(){const recent=allItems().filter(x=>state.saved.includes(x.id));return `<div class="section-head"><h2>快速入口</h2><span>QUICK ACCESS</span></div><div class="grid"><button class="tile" data-go="weapons"><span class="glyph">⌁</span><b>武器数据库</b><small>枪械 · 配件 · META</small></button><button class="tile" data-go="camo"><span class="glyph">✳</span><b>迷彩追踪</b><small>挑战 · 解锁 · 进度</small></button><button class="tile" data-go="dmz"><span class="glyph">⌖</span><b>DMZ 情报</b><small>任务 · 钥匙 · Boss</small></button><button class="tile" data-go="library"><span class="glyph">▤</span><b>综合资料库</b><small>地图 · 装备 · 更新</small></button></div><div class="section-head"><h2>你的追踪清单</h2><span>${state.saved.length} ITEMS</span></div>${recent.length?recent.map(itemCard).join(""):'<div class="empty">还没有收藏项目。进入武器、迷彩或 DMZ 页面添加追踪项。</div>'}<div class="notice"><b>资料状态说明</b><br>当前版本是可交互原型。示例条目仅用于展示信息结构，不代表已核实的游戏数据。正式攻略会补充来源、版本与验证状态。</div>`}
function renderList(key){let items=DATA[key]||[];if(query)items=allItems().filter(x=>(x.name+x.desc+x.type+x.mode).toLowerCase().includes(query.toLowerCase()));if(filter!=="全部")items=items.filter(x=>x.mode===filter||x.mode==="ALL");return `<div class="section-head"><h2>${titles[key]||"搜索结果"}</h2><span>${items.length} ENTRIES</span></div><div class="filters">${["全部","MP","DMZ"].map(f=>`<button class="filter ${filter===f?"active":""}" data-filter="${f}">${f==="全部"?"全部模式":f==="MP"?"多人模式":"DMZ"}</button>`).join("")}</div>${items.length?items.map(itemCard).join(""):'<div class="empty">没有找到匹配条目。</div>'}`}
function render(){updateStats();if(query){view.innerHTML=renderList(active==="home"?"library":active);return}view.innerHTML=active==="home"?renderHome():renderList(active)}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.tab;filter="全部";document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));render()}));
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.trim();render()});
document.getElementById("clearSearch").addEventListener("click",()=>{document.getElementById("searchInput").value="";query="";render()});
view.addEventListener("click",e=>{const go=e.target.closest("[data-go]");if(go){active=go.dataset.go;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===active));filter="全部";render();return}const f=e.target.closest("[data-filter]");if(f){filter=f.dataset.filter;render();return}const b=e.target.closest("[data-action]");if(!b)return;const {action,id}=b.dataset;const arr=action==="done"?state.done:state.saved;const i=arr.indexOf(id);if(i>=0)arr.splice(i,1);else arr.push(id);save();render();toast(action==="done"?(i>=0?"已取消完成状态":"已标记完成"):(i>=0?"已取消收藏":"已加入收藏"))});
let deferredPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;document.getElementById("installBtn").style.display="block"});
document.getElementById("installBtn").addEventListener("click",async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}else toast("iPhone：Safari 分享 → 添加到主屏幕")});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();