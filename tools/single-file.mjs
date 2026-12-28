/** Fügt den fertigen Build zu einer einzigen, überall lauffähigen HTML-Datei zusammen (dist/lumoria.html). */
import { build } from 'vite';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname, tmp = root + 'node_modules/.lumoria-single';
const r = await build({ root, configFile: false, logLevel: 'warn', base: './', build: { outDir: tmp, emptyOutDir: true, target: 'es2021', chunkSizeWarningLimit: 9e3, rollupOptions: { output: { codeSplitting: false } } } });
const out = (Array.isArray(r) ? r[0] : r).output, js = out.filter(o => o.type === 'chunk'), css = out.filter(o => o.fileName.endsWith('.css')).map(o => o.source).join('\n');
if (js.length !== 1) throw new Error('Erwartet genau ein Skript, erhalten: ' + js.length);
let html = readFileSync(tmp + '/index.html', 'utf8').replace(/<script[^>]*type="module"[^>]*src=[^>]*><\/script>/g, '').replace(/<link[^>]*(stylesheet|modulepreload|manifest)[^>]*>/g, '');
const code = js[0].code.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
html = html.replace('</head>', () => `<style>${css}</style>\n</head>`).replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
if (!/^<!doctype html>/i.test(html)) html = '<!DOCTYPE html>\n' + html;
writeFileSync(root + 'dist/lumoria.html', html); rmSync(tmp, { recursive: true, force: true }); console.log(`dist/lumoria.html: ${(html.length / 1024).toFixed(0)} KiB`);
