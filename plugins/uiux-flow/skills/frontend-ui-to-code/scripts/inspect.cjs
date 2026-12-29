module.exports = function inspect() {
  const root = document.documentElement
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
  const findings = []
  const roles = new Map()
  document.querySelectorAll("*").forEach((el, index) => {
    const box = el.getBoundingClientRect()
    if (!box.width || !box.height) return
    const css = getComputedStyle(el)
    if (css.visibility !== "visible") return
    const tag = el.localName
    const flag = kind => findings.push({ index, tag, kind })
    const text = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.nodeValue.trim())
    if (text) {
      const key = [tag, css.fontFamily, css.fontSize, css.fontWeight, css.fontStyle, css.lineHeight].join(" | ")
      roles.set(key, (roles.get(key) || 0) + 1)
      if (["Width", "Height"].some((axis, i) =>
        el["scroll" + axis] > el["client" + axis] + 1 &&
        ["hidden", "clip"].includes(i ? css.overflowY : css.overflowX))) flag("possible text clipping")
    }
    if (reduced && el.getAnimations().some(a => a.playState === "running" &&
      a.effect?.getKeyframes().some(k => ["transform","translate","rotate","scale"].some(p => p in k))))
      flag("active transform under reduced motion")
  })
  return { width: root.clientWidth, overflowPx: Math.max(0, root.scrollWidth - root.clientWidth),
    reduced, typography: Object.fromEntries(roles), findings }
}
