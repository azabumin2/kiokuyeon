// Every text on the registration page has English, and nothing in en.js is left over.   node tools/test_join_en.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = (f) => readFileSync(new URL('../assets/' + f, import.meta.url), 'utf8');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(read('fields.js'), ctx);
vm.runInContext(read('en.js'), ctx);
const { TEXT, missing } = ctx.window.KC_EN;
const keys = new Set([...(read('common.js') + read('member.js')).matchAll(/^\s+(\w+): \{ ja: /gm)].map((m) => m[1]));
const problems = [...missing.map((x) => 'label without English: ' + x),
  ...[...keys].filter((k) => !TEXT[k]).map((k) => 'text without English: ' + k),
  ...Object.keys(TEXT).filter((k) => !keys.has(k)).map((k) => 'unused English text: ' + k)];
problems.forEach((p) => console.log('FAIL', p));
console.log(keys.size + ' texts checked, ' + problems.length + ' problems');
process.exit(problems.length ? 1 : 0);
