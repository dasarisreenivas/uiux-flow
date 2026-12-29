import assert from 'node:assert/strict'
import {resolutionBudget,instanceGroup} from '../scripts/three-performance.mjs'
const q=resolutionBudget({maxPixels:1e6})
const ratio=()=>q.ratio(500,500,3)
assert.equal(ratio(),2)
assert.equal(q.ratio(1000,1000,3),1)
assert.equal(q.ratio(0,100),null)
assert.equal(q.sample(5000),false)
for(let i=0;i<49;i++) assert.equal(q.sample(40),false)
assert(q.sample(40))
assert.equal(ratio(),1.75)
for(let i=0;i<450;i++)q.sample(40)
assert.equal(ratio(),1.3)
for(let i=0;i<1800;i++)q.sample(16.7)
assert.equal(ratio(),2)
q.reset()
for(let i=0;i<600;i++)q.sample(16.7)
assert.equal(ratio(),2)
assert.throws(()=>resolutionBudget({targetMs:0}))
assert.throws(()=>instanceGroup({},null,null,[]))
console.log('PASS resolution cap, hysteresis, recovery and invalid inputs')
if(process.argv[2]){
  const T=await import((await import('node:url')).pathToFileURL(process.argv[2]).href)
  const g=new T.BoxGeometry(), m=new T.MeshStandardMaterial()
  const objects=[new T.Object3D(),new T.Object3D()]
  const group=instanceGroup(T,g,m,objects,true)
  const scene=new T.Scene()
  scene.add(group.mesh)
  const radius=group.mesh.boundingSphere.radius
  objects[1].position.x=20
  group.sync()
  assert(group.mesh.boundingSphere.radius>radius)
  const mx=new T.Matrix4()
  group.mesh.getMatrixAt(1,mx)
  assert.equal(mx.elements[12],20)
  objects[1].scale.x=-1
  assert.throws(group.sync)
  group.dispose()
  assert.equal(scene.children.length,0)
  m.transparent=true
  assert.throws(()=>instanceGroup(T,g,m,objects))
  g.dispose();m.dispose()
  console.log('PASS Three.js instancing, bounds, exclusions and disposal')
}
