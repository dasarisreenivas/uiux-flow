// Pass the project's own THREE namespace. No extra renderer or animation loop.
export function instanceGroup(THREE, geometry, material, transforms, dynamic = false) {
  if (!geometry?.isBufferGeometry || !material?.isMaterial || material.transparent ||
      material.isShaderMaterial || Object.keys(geometry.morphAttributes).length ||
      !Array.isArray(transforms) || !transforms.length) {
    throw new TypeError('Expected repeatable opaque geometry and local transforms')
  }
  const count = transforms.length
  const mesh = new THREE.InstancedMesh(geometry, material, count)
  if (dynamic) mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  function sync() {
    if (transforms.length !== count) throw new RangeError('Rebuild after changing instance count')
    for (let i = 0; i < count; i++) {
      const obj = transforms[i]
      if (obj.matrixAutoUpdate) obj.updateMatrix()
      if (!(obj.matrix.determinant() > 0)) throw new RangeError('Unsupported collapsed or mirrored transform')
      mesh.setMatrixAt(i, obj.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
    if (mesh.boundingBox) mesh.computeBoundingBox()
  }
  sync()
  return {mesh, sync, dispose() { mesh.removeFromParent(); mesh.dispose() }}
}

// Feed only consecutive active frame intervals. A change applies on the next draw.
export function resolutionBudget({targetMs = 1000/60, maxPixels = 1500000,
                                  maxDpr = 2, minScale = 0.65} = {}) {
  if (![targetMs,maxPixels,maxDpr,minScale].every(n=>Number.isFinite(n) && n>0) ||
      minScale>1) throw new RangeError('Invalid rendering budget')
  let scale=1, elapsed=0, count=0, slow=0, fast=0, cooldown=0
  function reset() { elapsed=count=slow=fast=cooldown=0 }
  function sample(ms) {
    if (!Number.isFinite(ms) || ms<=0 || ms>250) { reset(); return false }
    if (cooldown>0) { cooldown-=ms; return false }
    elapsed+=ms
    count++
    if (elapsed<1000) return false
    const avg=elapsed/count
    elapsed=count=0
    slow=avg>targetMs*1.25 ? slow+1 : 0
    fast=avg<targetMs*1.06 ? fast+1 : 0
    const next=slow>=2 ? Math.max(minScale,scale-.125) :
               fast>=5 ? Math.min(1,scale+.125) : scale
    if (scale===next) return false
    scale=next
    reset()
    cooldown=2000
    return true
  }
  function ratio(w,h,dpr=1) {
    if (![w,h,dpr].every(v=>v>0 && Number.isFinite(v))) return null
    return Math.min(dpr,maxDpr,Math.sqrt(maxPixels/(w*h)))*scale
  }
  return {sample,ratio,reset}
}
