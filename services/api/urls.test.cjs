const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const ts = require('typescript');

const source = readFileSync(`${__dirname}/index.ts`, 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});

for (const [scenario, internal, browser, expected] of [
  ['SSR', 'http://api:3000', false, 'http://api:3000/'],
  ['public fallback', undefined, false, 'http://public.invalid/'],
  ['browser', 'http://api:3000/', true, 'http://public.invalid/'],
]) {
  test(`${scenario} selects the API origin and keeps public image URLs`, async () => {
    const api = {};
    const requests = [];
    const env = { NEXT_PUBLIC_API_URL: 'http://public.invalid/', INTERNAL_API_URL: internal };
    const fetch = async (url) => {
      requests.push(url);
      return { ok: true, json: async () => [{
        image: 'category.png',
        images: [{ storage_key: 'cover.png', is_cover: true }],
        related_tools: [{ cover_image: 'related.png' }],
      }] };
    };
    new Function('exports', 'process', 'fetch', 'window', outputText)(
      api, { env }, fetch, browser ? {} : undefined,
    );
    const [category] = await api.getAllCategories();
    const [tool] = await api.getAllTools();
    assert.deepEqual(requests, [expected + 'category', expected + 'tools']);
    assert.equal(category.image, 'http://public.invalid/file/category.png');
    assert.equal(tool.image, 'http://public.invalid/file/cover.png');
    assert.equal(tool.images[0].src, tool.image);
    assert.equal(tool.related_tools[0].image, 'http://public.invalid/file/related.png');
  });
}
