const { build } = require('esbuild')
const assert = require('node:assert/strict')
const { webcrypto } = require('node:crypto')
const path = require('node:path')

async function run() {
  global.crypto = webcrypto
  global.location = new URL('http://' + 'a'.repeat(56) + '.onion')
  global.window = { location }
  global.localStorage = { getItem: key => key === 'serverUrl' ? location.origin : null }
  const cache = new Map()
  global.caches = { open: async () => ({
    match: async key => cache.get(key.url)?.clone(),
    put: async (key, response) => cache.set(key.url, response.clone()),
  }) }
  const result = await build({
    stdin: {
      contents: "export * from './src/crypto/groupAttachments'",
      resolveDir: path.resolve(__dirname, '..'),
    },
    bundle: true, platform: 'node', format: 'cjs', write: false,
    define: { 'import.meta.env.VITE_API_URL': '""' },
    plugins: [{ name: 'media-url', setup(build) {
      build.onResolve({ filter: /api\/http$/ }, () => ({ path: 'http', namespace: 'mock' }))
      build.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({
        contents: 'export const normalizeFileUrl = value => value',
      }))
    } }],
  })
  const module = { exports: {} }
  new Function('module', 'exports', result.outputFiles[0].text)(module, module.exports)
  const api = module.exports
  const source = new File(['private attachment'], 'picture.png', { type: 'image/png' })
  const encrypted = await api.encryptGroupAttachment(source)
  const ciphertext = await encrypted.file.arrayBuffer()
  assert.equal(ciphertext.byteLength, source.size + 16)
  assert.notEqual(Buffer.from(ciphertext).subarray(0, source.size).toString(), 'private attachment')
  const target = location.origin + '/api/files/temporary/00000000-0000-4000-8000-000000000001.bin'
  const descriptor = api.readGroupAttachment(encrypted.describe(target))
  global.fetch = async (url, options) => {
    assert.equal(url.href, target)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.redirect, 'error')
    return new Response(ciphertext)
  }
  const opened = await api.openGroupAttachment(descriptor)
  assert.equal(await opened.text(), 'private attachment')
  assert.equal(opened.type, 'image/png')
  global.fetch = async () => { throw Error('offline') }
  assert.equal(await (await api.openGroupAttachment(descriptor)).text(), 'private attachment')
  assert.deepEqual(await [...cache.values()][0].arrayBuffer(), ciphertext)
  cache.clear()
  const modified = new Uint8Array(ciphertext.slice(0))
  modified[0] ^= 1
  global.fetch = async () => new Response(modified)
  await assert.rejects(api.openGroupAttachment(descriptor))
  await assert.rejects(api.openGroupAttachment({ ...descriptor, url: target.replace('http:', 'https:') }))
  await assert.rejects(api.openGroupAttachment({ ...descriptor, url: target.replace(location.origin, 'https://peer.example.org') }), /Invalid group attachment location/)
  await assert.rejects(api.encryptGroupAttachment({ size: 64 * 1024 * 1024 + 1 }), /size limit/)
  console.log('PASS: encrypted group upload, same-server attachment fetch, byte limits and tamper rejection')
}
run().catch(error => { console.error(error); process.exitCode = 1 })
