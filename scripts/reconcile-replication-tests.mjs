import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const { UPSTREAM_SHA, REPLICATION_HEAD } = process.env;
if (![UPSTREAM_SHA, REPLICATION_HEAD].every((sha) => /^[a-f0-9]{40}$/.test(sha))) {
  throw new Error('The sync workflow must supply both source commits.');
}

// These files are read by upstream unit tests or resolved by the study module loader.
// Keep them available without listing the demo studies on the replication site.
const configs = [
  'demo-answer-feedback', 'demo-dsf-study', 'demo-factors-markdown',
  'demo-factors-markdown-stroop', 'demo-ffl-study', 'demo-templating', 'demo-training',
  'incentives-corr', 'library-calvi', 'library-drawing', 'test-factors',
  'test-global-store', 'test-global-store-failures', 'test-global-store-operations',
  'test-keymapping', 'test-max-study2', 'test-parser-errors', 'test-response-functions',
];
const modules = [
  'demo-dsf-study', 'demo-dynamic', 'demo-ffl-study', 'demo-react-trrack',
  'demo-templating', 'test-factors', 'test-global-store', 'test-max-study2',
  'test-response-functions', 'test-step-logic', 'tutorial/assets/replication/JNDDynamic.tsx',
];
execFileSync('git', [
  'checkout', UPSTREAM_SHA, '--',
  ...configs.map((name) => 'public/' + name + '/config.json'),
  ...modules.map((name) => 'src/public/' + name),
  'public/demo-html/assets/bar-chart-interaction.html',
]);

// Keep the upstream example registration assertion independent of the deployed catalog.
const catalog = 'public/global.json';
const upstream = JSON.parse(fs.readFileSync(catalog, 'utf8'));
fs.copyFileSync(catalog, 'src/parser/tests/demo-global.json');
const spec = 'src/parser/tests/feedbackExamples.spec.ts';
const source = fs.readFileSync(spec, 'utf8');
const readCatalog = "readConfig('global.json')";
if (source.split(readCatalog).length !== 2) throw new Error('Check the feedback example catalog fixture.');
fs.writeFileSync(spec, source.replace(readCatalog, "readFileSync('src/parser/tests/demo-global.json', 'utf8')"));

// Match upstream's unit-test storage default. Production still uses the fork's Firebase .env.
fs.writeFileSync('.env.test', 'VITE_STORAGE_ENGINE=localStorage\n', { flag: 'wx' });

// Since 3.1 the landing page reads tab names and assignments directly from the catalog.
const previous = JSON.parse(execFileSync('git', ['show', REPLICATION_HEAD + ':public/global.json'], { encoding: 'utf8' }));
previous.$schema = upstream.$schema;
const labels = ['JND replications', 'Search replications', 'Pattern replications'];
previous.tabs ??= labels.map((label) => ({ label }));
for (const name of previous.configsList) {
  const config = previous.configs[name];
  if (config.tab) continue;
  if (name.includes('JND')) config.tab = labels[0];
  if (['bubblechart-study', '255chart-study'].includes(name)) config.tab = labels[1];
  if (name === 'pattern-design-study') config.tab = labels[2];
}
fs.writeFileSync(catalog, JSON.stringify(previous, null, 2) + '\n');
