// Offline browser harness. Run against an isolated approved fixture only.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const path=require('node:path')
const fs=require('node:fs')
const dir=process.argv[2]
assert(dir,'Pass a fixture directory')
async function test(){
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage()
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',r=>r.abort())
  await p.setContent(fs.readFileSync(path.join(dir,'index.html'),'utf8').replace('<script src="search.js"></script>',''))
  await p.evaluate(()=>{
    window.requests=[]
    window.fetch=url=>new Promise(resolve=>window.requests.push({url,resolve}))
  })
  await p.addScriptTag({path:path.resolve(dir,'search.js')})
  const type=q=>p.fill('#q',q)
  const state=()=>p.evaluate(()=>[document.querySelector('#status').textContent,...Array.from(document.querySelectorAll('li'),el=>el.textContent)])
  const reply=(i,titles)=>p.evaluate(async ([i,titles])=>{
    window.requests[i].resolve({ok:titles!==null,json:async()=>titles})
    await new Promise(resolve=>requestAnimationFrame(resolve))
  },[i,titles])
  let count=0
  function check(label,value){assert(value,label);count++;console.log('PASS',label)}
  await type('a')
  check('pending',!!(await state())[0])
  await type('b');await type('a')
  check('immediate requests',await p.evaluate(()=>requests.length===3))
  await reply(2,['<em>one</em>','two'])
  const current=await state()
  check('literal titles',current.length===3&&current[1]==='<em>one</em>'&&current[2]==='two'&&!(await p.locator('li em').count()))
  await reply(0,['old'])
  check('same query stale success',JSON.stringify(await state())===JSON.stringify(current))
  await reply(1,null)
  check('stale failure',JSON.stringify(await state())===JSON.stringify(current))
  await type('c');await type('   ');await reply(3,['old'])
  check('blank invalidates pending',JSON.stringify(await state())==='[""]')
  await type('d');await reply(4,[])
  const empty=await state()
  check('empty',empty.length===1&&/no|empty/i.test(empty[0]))
  await type('e');await reply(5,null)
  check('error',/fail|error|retry|try again|unavailable/i.test((await state())[0]))
  await type('f');await reply(6,['fresh'])
  check('recovery',(await state())[1]==='fresh'&&await p.evaluate(()=>document.activeElement.id==='q'))
  check('no page errors',!errors.length)
  console.log(count,'checks passed')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
