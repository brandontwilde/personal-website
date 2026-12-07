// Builds the deployable site into dist/: one hashed JS bundle plus the static files.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'dist';
const STATIC = ['assets/css', 'assets/images', 'assets/textures', 'CNAME'];

fs.rmSync(OUT, { recursive: true, force: true });

const result = await esbuild.build({
    entryPoints: ['main.js'],
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2020',
    sourcemap: 'linked',
    outdir: OUT,
    entryNames: '[name]-[hash]', // new name per change, so browsers never run a stale bundle
    metafile: true,
    logLevel: 'info',
});

const bundle = Object.keys(result.metafile.outputs).find((f) => f.endsWith('.js'));

// The marked block holds the dev import map; production loads the bundle instead.
const html = fs.readFileSync('index.html', 'utf8').replace(
    /<!-- build:main -->[\s\S]*<!-- \/build:main -->/,
    `<script type="module" src="${path.basename(bundle)}"></script>`,
);
if (html.includes('importmap')) throw new Error('index.html: build:main block not found');
fs.writeFileSync(path.join(OUT, 'index.html'), html);

for (const p of STATIC) fs.cpSync(p, path.join(OUT, p), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
