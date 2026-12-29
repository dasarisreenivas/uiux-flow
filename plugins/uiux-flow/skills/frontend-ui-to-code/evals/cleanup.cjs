const assert = require("node:assert/strict")
const { chromium } = require("playwright-core")
const inspect = require("../scripts/inspect.cjs")

async function test() {
  const browser = await chromium.launch({ channel: "chrome" })
  try {
    const page = await browser.newPage()
    for (const reducedMotion of ["reduce", "no-preference"]) {
      await page.emulateMedia({ reducedMotion })
      for (const width of [320, 390, 599, 600, 601, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 480 })
        await page.setContent(`<!doctype html><style>
          body { margin:0 }
          main { width:600px }
          p { width:2ch; overflow:hidden; white-space:nowrap; animation:move 1s infinite }
          @keyframes move { to { transform:translateY(5px) } }
        </style><main><p>Review shipping address</p></main>`)
        const before = await page.evaluate(inspect)
        assert.equal(before.overflowPx, Math.max(0, 600-width))
        assert.equal(before.findings.length, reducedMotion === "reduce" ? 2 : 1)
        assert.equal(before.findings[0].kind, "possible text clipping")
        assert.equal(Object.values(before.typography)[0], 1)
        await page.addStyleTag({ content: `
          main { max-width:100% }
          p { width:auto; white-space:normal }
          @media (prefers-reduced-motion:reduce) { p { animation:none } }
        ` })
        const after = await page.evaluate(inspect)
        assert.equal(after.overflowPx, 0)
        assert.deepEqual(after.findings, [])
      }
    }
    console.log("PASS 16 before/after browser checks")
  } finally { await browser.close() }
}
test().catch(error => { console.error(error); process.exitCode = 1 })
