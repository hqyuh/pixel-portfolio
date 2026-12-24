// Serves the static export in out/ with gzip, much like a real host would.
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { gzipSync } from 'node:zlib'

const PORT = Number(process.env.PORT ?? 3000)
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
}

createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname))
  const file = join('out', path.endsWith('/') ? `${path}index.html` : path)
  try {
    const type = TYPES[extname(file)] ?? 'application/octet-stream'
    const compress = /text|svg/.test(type)
    const body = await readFile(file)
    response.writeHead(200, {
      'content-type': type,
      'cache-control': path.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      ...(compress && { 'content-encoding': 'gzip' }),
    })
    response.end(compress ? gzipSync(body) : body)
  } catch {
    response.writeHead(404).end('Not found')
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Preview: http://localhost:${PORT}`))
