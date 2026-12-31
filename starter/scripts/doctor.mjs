import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import base from './baseline.json' with { type: 'json' }

const external = process.argv.length > 2
const dir = process.argv[2] || '.'
const read = name => readFileSync(join(dir, name), 'utf8').trim()
const pkg = JSON.parse(read('package.json'))
const problems = []
function check(label, actual, expected) {
  if (actual !== expected) problems.push(label + ' = ' + (actual ?? 'missing') + ' (expected ' + expected + ')')
}
for (const group of ['engines','dependencies','devDependencies','scripts']) {
  for (const [name, version] of Object.entries(base[group])) {
    check(group+'.'+name, pkg[group]?.[name], version)
  }
}
check('packageManager', pkg.packageManager, base.packageManager)
for (const name of ['node','bun']) {
  const file = '.'+name+'-version'
  check(file, existsSync(join(dir,file)) ? read(file) : undefined, base.engines[name])
}
if (!existsSync(join(dir,'bun.lock'))) problems.push('Missing bun.lock')
if (!external) {
  check('Bun runtime', Bun.version, base.engines.bun)
  check('Node runtime', Bun.spawnSync(['node','-v']).stdout.toString().trim(), 'v'+base.engines.node)
}
console.log(dir, 'vs web standard', base.release, '-', problems.length, 'differences')
for (const item of problems) console.log('  '+item)
process.exitCode = problems.length ? 1 : 0
