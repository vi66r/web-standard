import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve, basename, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('.',import.meta.url))
if (process.argv.length !== 3) throw Error('Usage: bun create.mjs ../my-app')
const target = resolve(process.argv[2])
const name = basename(target)
if (!/^[a-z][a-z0-9-]*$/.test(name)) throw Error('Use a lowercase kebab-case project name')
const starter = join(root,'starter')
if (target.startsWith(starter+sep)) throw Error('Choose a directory outside starter')
mkdirSync(target)
const skip = new Set(['.git','node_modules','dist','.nitro','.output','.tanstack','routeTree.gen.ts','test-results','playwright-report'])
cpSync(starter,target,{recursive:true,filter: path => !skip.has(basename(path)) && (!basename(path).startsWith('.env') || basename(path)==='.env.example')})
cpSync(join(root,'skills'),join(target,'.agents/skills'),{recursive:true})
for (const file of ['package.json','bun.lock']) {
  const path = join(target,file)
  writeFileSync(path,readFileSync(path,'utf8').replace('"name": "web-starter"', '"name": "'+name+'"'))
}
console.log('Created',target,'— run bun run check and bun run dev there.')
