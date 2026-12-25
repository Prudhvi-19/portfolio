// Render the same React tree that the browser hydrates. No backend required.
const fs = require('node:fs');
const path = require('node:path');
const { buildSync } = require('esbuild');
const React = require('react');
const { renderToString } = require('react-dom/server');
const { homepage } = require('../package.json');

const htmlPath = path.resolve('build/index.html');
const bundle = path.resolve('build/.render.cjs');
const publicUrl = (
  process.env.PUBLIC_URL || new URL(homepage).pathname
).replace(/\/$/, '');
const html = fs.readFileSync(htmlPath, 'utf8');
const root = '<div id="root"></div>';
if (!html.includes(root))
  throw new Error('Missing root in the fresh production build');

try {
  buildSync({
    entryPoints: ['src/App.js'],
    outfile: bundle,
    bundle: true,
    platform: 'node',
    packages: 'external',
    loader: { '.js': 'jsx' },
    jsx: 'automatic',
    define: { 'process.env.PUBLIC_URL': JSON.stringify(publicUrl) },
  });
  const App = require(bundle).default;
  const markup = renderToString(React.createElement(App));
  fs.writeFileSync(
    htmlPath,
    html.replace(root, () => '<div id="root">' + markup + '</div>'),
  );
} finally {
  fs.rmSync(bundle, { force: true });
}
