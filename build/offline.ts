import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import type { Plugin } from 'vite'

/** Construct the precache list from the emitted bundle, including lazy chunks
 * and public images. No third-party requests go through this cache. */
export function offlineCache(): Plugin {
  return {
    name: 'offline-cache',
    apply: 'build',
    writeBundle({ dir }) {
      const out = resolve(dir ?? 'dist')
      const files = readdirSync(out, { recursive: true, withFileTypes: true })
        .filter((file) => file.isFile() && file.name !== 'sw.js')
        .map((file) => join(file.parentPath, file.name).slice(out.length).replaceAll('\\', '/'))
      const worker = readFileSync('build/worker.js', 'utf8')
        .replace('__VERSION__', String(Date.now()))
        .replace('/* precache */', JSON.stringify(files))
      writeFileSync(join(out, 'sw.js'), worker)
    },
  }
}
