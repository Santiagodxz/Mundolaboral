// Sube el contenido de dist/ a la rama gh-pages, sin tocar los archivos ni la rama en que estás trabajando.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const RAMA = 'gh-pages'
const temporal = mkdtempSync(join(tmpdir(), 'mundolaboral-'))
const env = { ...process.env, GIT_INDEX_FILE: join(temporal, 'index') }
const git = (...args) => execFileSync('git', args, { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim()

try {
  if (!existsSync('dist/index.html')) throw new Error('No existe dist/. Ejecuta: npm run publicar')

  // Evita que GitHub procese los archivos con Jekyll.
  writeFileSync('dist/.nojekyll', '')
  git('-c', 'core.autocrlf=false', '--work-tree=dist', 'add', '--all', '--force', '.')
  const arbol = git('write-tree')

  const remota = git('ls-remote', 'origin', `refs/heads/${RAMA}`).split('\t')[0]
  if (remota) git('fetch', '--quiet', 'origin', RAMA)

  if (remota && git('rev-parse', `${remota}^{tree}`) === arbol) {
    console.log('La versión publicada ya está al día.')
  } else {
    const mensaje = `Publica la versión ${git('rev-parse', '--short', 'HEAD')}`
    const commit = git('commit-tree', arbol, ...(remota ? ['-p', remota] : []), '-m', mensaje)
    git('push', '--quiet', 'origin', `${commit}:refs/heads/${RAMA}`)
    console.log('Listo. GitHub actualiza la página en uno o dos minutos.')
  }
} catch (e) {
  console.error(e.message)
  process.exitCode = 1
} finally {
  rmSync(temporal, { recursive: true, force: true })
}
