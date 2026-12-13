const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const code = html.match(/<script id="initial-scroll">([\s\S]*?)<\/script>/)[1];

function simulate(type = 'navigate', hash = '', persisted = false, laterHash = hash) {
  const history = { scrollRestoration: 'auto' };
  const location = { hash };
  const calls = [];
  let handler;
  const window = {
    addEventListener(name, callback) { assert.equal(name, 'pageshow'); handler = callback; },
    scrollTo(options) { calls.push({ ...options }); },
    requestAnimationFrame(callback) { callback(); }
  };
  vm.runInNewContext(code, { performance: { getEntriesByType: () => [{ type }] }, location, history, window });
  const initial = history.scrollRestoration;
  location.hash = laterHash;
  if (handler) handler({ persisted });
  return { calls, initial, final: history.scrollRestoration };
}
for (const type of ['navigate', 'reload']) test(type + ': resets to top', () => {
  assert.deepEqual(simulate(type), { calls: [{ top: 0, left: 0, behavior: 'instant' }], initial: 'manual', final: 'auto' });
});
for (const [name, args] of [ ['anchor', ['navigate', '#contact']], ['history', ['back_forward']], ['bfcache', ['navigate', '', true]], ['late anchor', ['navigate', '', false, '#contact']] ]) test(name + ': preserves position', () => {
  const result = simulate(...args);
  assert.deepEqual(result.calls, []);
  assert.equal(result.final, 'auto');
});
