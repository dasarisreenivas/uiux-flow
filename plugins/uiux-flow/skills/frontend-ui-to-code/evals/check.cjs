const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const read = file => fs.readFileSync(path.join(root,file),'utf8')
const entry = read('SKILL.md')
assert(entry.split(/\r?\n/).length<100)
for(const file of fs.readdirSync(path.join(root,'references'))) {
  assert(entry.includes('references/'+file+')'),file)
}
for(const m of entry.matchAll(/\]\(([^)#]+)[^)]*\)/g)) assert(read(m[1]).length,m[1])
for(const c of JSON.parse(read('evals/cases.json')))assert(c.mode && c.prompt && c.checks.length)
console.log('PASS reference links and evaluation cases')
