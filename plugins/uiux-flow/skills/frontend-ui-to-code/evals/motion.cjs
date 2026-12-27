const fs=require("fs"),assert=require("node:assert/strict"),{chromium}=require("playwright-core");
const md=fs.readFileSync(require('node:path').join(__dirname,'../references/motion.md'),"utf8");
const parts=md.split("```css").slice(1).map(s=>s.split("```")[0]);assert.equal(parts.length,7);
(async()=>{const b=await chromium.launch({channel:"chrome"});try{
for(const reduce of [false,true]){
const p=await b.newPage({viewport:{width:1100,height:800},reducedMotion:reduce?"reduce":"no-preference"});
await p.setContent('<style>body{margin:0}.reveal{height:200px;margin-top:1000px}.story article{height:300px;background:white}footer{height:1200px}'+parts.join('\n')+'</style><button class="action">Save</button><ul class="results" data-entering><li>A</li><li style="--i:2">B</li></ul><div class="new-view">Page</div><div aria-busy="true"><div class="skeleton"></div></div><dialog class="sheet" aria-label="Test"><button>Close</button></dialog><div class="reveal">Art</div><section class="story" data-fit><article>A</article><article>B</article><article>C</article></section><footer></footer>');
const val=(s,k)=>p.locator(s).first().evaluate((e,k)=>getComputedStyle(e)[k],k);
const animations=await p.evaluate(()=>document.getAnimations().map(a=>a.animationName));
console.log(reduce,animations);
for(const n of ['item-in','page-in','pulse','reveal'])assert.equal(animations.includes(n),!reduce);
assert.equal(await val('li:last-child','animationDelay'),reduce?'0s':'0.08s');
await p.locator('button.action').hover();await p.mouse.down();await p.waitForTimeout(200);assert.equal((await val('.action','transform'))==='none',reduce);await p.mouse.up();
await p.evaluate(()=>document.querySelector("dialog").showModal());await p.waitForTimeout(50);
const opacity=Number(await val('dialog','opacity'));assert(reduce?opacity===1:opacity>0&&opacity<1);
await p.waitForTimeout(230);await p.keyboard.press("Escape");await p.waitForTimeout(250);assert.equal(await val('dialog','display'),'none');
assert.equal(await val('.new-view','opacity'),'1');
const at=async(s,y)=>{await p.evaluate(([s,y])=>scrollTo(0,document.querySelector(s).offsetTop-y),[s,y]);await p.waitForTimeout(100)};
await at('.reveal',700);const alpha=Number(await val('.reveal','opacity'));assert(reduce?alpha===1:alpha<1&&alpha>.35);
await at('.story',-520);assert.equal(await val('.reveal','opacity'),'1');
const positions=await p.locator('article').evaluateAll(a=>a.map(x=>x.getBoundingClientRect().top));console.log('cards',positions);
if(!reduce)assert.deepEqual(positions,[24,80,136]);else assert.equal(await val('article','position'),'static');
for(const [width,height] of [[375,812],[1000,500]]){await p.setViewportSize({width,height});assert.equal(await val('article','position'),'static')}
await p.evaluate(()=>{
 const list=document.querySelector('.results')
 list.removeAttribute('data-entering')
 list.firstElementChild.tabIndex=0
 list.firstElementChild.focus()
 document.querySelector('.action').focus()
 list.append(document.createElement('li'))
})
assert.equal(await val('li','animationName'),'none')
await p.close()
}console.log("PASS")}finally{await b.close()}})()
