const fs=require('node:fs')
const assert=require('node:assert/strict')
const {chromium}=require('playwright-core')
const md=fs.readFileSync(require('node:path').join(__dirname,'../references/keyframes.md'),'utf8')
const css=md.split('~~~css')[1].split('~~~')[0]
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try {
  const p=await browser.newPage()
  for(const width of [390,599,600,1440]){
   await p.emulateMedia({reducedMotion:'no-preference'})
   await p.setViewportSize({width,height:800})
   await p.setContent('<style>'+css+'</style><span class="saved-check">✓</span>')
   const result=await p.evaluate(()=>{
    const el=document.querySelector('span')
    el.dataset.enter=''
    const [a]=el.getAnimations()
    a.pause()
    const duration=a.effect.getTiming().duration
    const scales=[0,.75,1].map(t=>{
     a.currentTime=t*duration
     return new DOMMatrix(getComputedStyle(el).transform).a
    })
    a.currentTime=duration/2
    delete el.dataset.enter
    const rest=new DOMMatrix(getComputedStyle(el).transform).a
    el.dataset.enter=''
    el.getAnimations()[0].pause()
    return {duration,scales,rest}
   })
   assert.equal(result.duration,width<600?160:240)
   assert.equal(result.scales[0],width<600?.94:.8)
   if(width<600) assert(result.scales[1]<1 && result.scales[1]>.94)
   else assert.equal(result.scales[1],1.06)
   assert.equal(result.scales[2],1)
   assert.equal(result.rest,1)
   await p.emulateMedia({reducedMotion:'reduce'})
   await p.waitForFunction(()=>!document.getAnimations().length)
   assert.equal(await p.evaluate(()=>new DOMMatrix(getComputedStyle(document.querySelector('span')).transform).a),1)
  }
  console.log('PASS keyframe timing, poses, cancellation and reduced motion at four widths')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
