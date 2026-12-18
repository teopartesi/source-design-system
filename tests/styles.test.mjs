import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const resolve = (file) => import.meta.resolve(`@teopartesi/source-design-system/${file}`);

function styles(url) {
  return readFileSync(new URL(url), "utf8").replace(
    /@import "(.+?)";/g,
    (_, file) => styles(new URL(file, url)),
  );
}

test("les quatre entrées CSS et toutes leurs dépendances sont livrées", () => {
  const theme = styles(resolve("themes/portfolio.css"));
  const components = styles(resolve("components.css"));
  const full = styles(resolve("styles.css"));
  assert.ok(theme.includes(styles(resolve("tokens.css"))));
  assert.doesNotMatch(theme, /\.ds-(button|badge|card)/);
  assert.ok(full.includes(theme));
  assert.ok(full.includes(components));
  for (const [, token] of full.matchAll(/var\((--ds-[\w-]+)\)/g)) {
    assert.ok(full.includes(`${token}:`), `Variable absente : ${token}`);
  }
});

test("les deux modes définissent les mêmes rôles et gardent les accents du portfolio", () => {
  const theme = styles(resolve("themes/portfolio.css"));
  function roles(mode) {
    const body = theme.split(`[data-ds-theme="${mode}"] {`)[1].split("}")[0];
    return Object.fromEntries([...body.matchAll(/(--ds-[\w-]+): var\((--ds-[\w-]+)\)/g)]
      .map(([, role, primitive]) => [role, primitive]));
  }
  const light = roles("light");
  const dark = roles("dark");
  assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
  assert.equal(Object.keys(light).length, 11);
  assert.equal(light["--ds-accent"], "--ds-orange-300");
  assert.equal(dark["--ds-accent"], "--ds-violet-500");
  assert.match(theme, /:root\.dark/);
});
