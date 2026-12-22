// Only runs with `npm run dev`; never part of the published site.
// /admin/test.html is the admin page without sign-in. It edits the files in this folder.
// Anything it replaces or deletes is first copied to .cms-backup/.
import fs from 'node:fs';
import path from 'node:path';

const folders = ['src/content/posts', 'src/data', 'src/assets/uploads', 'public/videos'];
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : [])
  .flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));

// Runs in the browser, before the CMS: copies the files into the browser's private
// storage, gives that to the CMS as its folder, and sends every change back here.
async function client() {
  for (const [k, v] of [['language', 'vi-VN'], ['languages', ['vi-VN', 'vi']]]) Object.defineProperty(navigator, k, { get: () => v });
  const api = (p, o) => fetch('/__cms?p=' + encodeURIComponent(p), o).then((r) => { if (!r.ok) throw Error('Could not save ' + p); return r; });
  for (const d of await indexedDB.databases()) indexedDB.deleteDatabase(d.name);
  const store = await navigator.storage.getDirectory();
  for await (const name of store.keys()) await store.removeEntry(name, { recursive: true }).catch(() => {});
  const root = await store.getDirectoryHandle('site-' + Date.now(), { create: true });
  const put = async (p, data) => {
    const parts = p.split('/'); let d = root;
    for (const s of parts.slice(0, -1)) d = await d.getDirectoryHandle(s, { create: true });
    const w = await (await d.getFileHandle(parts.at(-1), { create: true })).createWritable();
    await w.write(data); await w.close();
  };
  await Promise.all((await (await api('')).json()).map(async (p) => put(p, await (await api(p)).blob())));
  await put('.git/HEAD', 'ref: refs/heads/main\n');

  const where = async (h) => (await root.resolve(h))?.join('/');
  const send = async (h) => { const p = await where(h); if (p) await api(p, { method: 'PUT', body: await h.getFile() }); };
  const F = FileSystemFileHandle.prototype, D = FileSystemDirectoryHandle.prototype;
  const { createWritable, move } = F, { removeEntry } = D;
  F.createWritable = async function (...a) {
    const w = await createWritable.apply(this, a), close = w.close.bind(w);
    w.close = async () => { await close(); await send(this); };
    return w;
  };
  if (move) F.move = async function (...a) {
    const old = await where(this); await move.apply(this, a); await send(this);
    if (old && old !== await where(this)) await api(old, { method: 'DELETE' });
  };
  D.removeEntry = async function (name, o) {
    const p = await where(this), isFile = await this.getFileHandle(name).then(() => true, () => false);
    await removeEntry.call(this, name, o);
    if (isFile && p) await api(p + '/' + name, { method: 'DELETE' });
  };
  window.showDirectoryPicker = async () => root;
  const s = document.createElement('script');
  Object.assign(s, window.__cms); document.body.append(s);
  const t = setInterval(() => { const b = document.querySelector('button'); if (b && !b.disabled) { clearInterval(t); b.click(); } }, 200);
}

export default () => ({
  name: 'try-admin',
  apply: 'serve',
  configureServer(server) {
    const root = server.config.root;
    const backup = (p) => {
      const from = path.join(root, p); if (!fs.existsSync(from)) return;
      const to = path.join(root, '.cms-backup', `${Date.now()}-${path.basename(p)}`);
      fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to);
    };
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/admin/test.html') {
        const page = fs.readFileSync(path.join(root, 'public/admin/index.html'), 'utf8');
        const get = (k) => page.match(new RegExp(`\\b${k}="([^"]+)"`))[1];
        const cms = { src: get('src'), integrity: get('integrity'), crossOrigin: 'anonymous' };
        res.setHeader('content-type', 'text/html; charset=utf-8');
        return res.end(page.replace(/<script[\s\S]*?<\/script>/, () => `<script>window.__cms=${JSON.stringify(cms)};(${client})()</script>`));
      }
      if (url.pathname === '/admin/config.yml') {
        const text = fs.readFileSync(path.join(root, 'public/admin/config.yml'), 'utf8');
        return res.end(text.replace(/^site_url: .*/m, `site_url: http://${req.headers.host}`));
      }
      if (url.pathname !== '/__cms') return next();
      const p = url.searchParams.get('p') ?? '';
      const allowed = !p || (path.posix.normalize(p) === p && !p.includes('\\') && folders.some((f) => p.startsWith(f + '/')));
      const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host ?? '') && req.headers['sec-fetch-site'] === 'same-origin';
      if (!allowed || !local) { res.statusCode = 403; return res.end(); }
      if (!p) return res.end(JSON.stringify(folders.flatMap((f) => walk(path.join(root, f)).map((x) => path.relative(root, x).replaceAll('\\', '/')))));
      const file = path.join(root, p);
      if (req.method === 'DELETE') { backup(p); fs.rmSync(file, { force: true }); return res.end(); }
      if (req.method === 'PUT') {
        const parts = [];
        req.on('data', (d) => parts.push(d)).on('end', () => { backup(p); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.concat(parts)); res.end(); });
        return;
      }
      if (!fs.existsSync(file)) { res.statusCode = 404; return res.end(); }
      res.end(fs.readFileSync(file));
    });
  },
});
