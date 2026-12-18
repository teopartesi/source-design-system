import { URL } from "node:url";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const resolve = (file) => import.meta.resolve(`@teopartesi/source-design-system/${file}`);

function styles(url) {
  return readFileSync(new URL(url), "utf8").replace(/@import "(.+?)";/g, (_, file) =>
    styles(new URL(file, url)),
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

function roles(theme, mode) {
  const body = theme.split(`[data-ds-theme="${mode}"] {`)[1].split("}")[0];
  return Object.fromEntries(
    [...body.matchAll(/(--ds-[\w-]+): var\((--ds-[\w-]+)\)/g)].map(([, role, primitive]) => [
      role,
      primitive,
    ]),
  );
}

test("les deux modes définissent les mêmes rôles et gardent les accents du portfolio", () => {
  const theme = styles(resolve("themes/portfolio.css"));
  const light = roles(theme, "light");
  const dark = roles(theme, "dark");
  assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
  assert.equal(Object.keys(light).length, 11);
  assert.equal(light["--ds-accent"], "--ds-orange-300");
  assert.equal(dark["--ds-accent"], "--ds-violet-500");
  assert.match(theme, /:root\.dark/);
});

// Luminance relative sRGB selon WCAG 2.2, pour les couleurs opaques du thème.
function luminance(hex) {
  const [red, green, blue] = hex.match(/../g).map((channel) => {
    const value = Number.parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

for (const mode of ["light", "dark"]) {
  test(`contraste du texte d’au moins 4,5:1 en mode ${mode}, y compris au survol`, () => {
    const theme = styles(resolve("themes/portfolio.css"));
    const palette = Object.fromEntries(
      [...theme.matchAll(/(--ds-[\w-]+): #([\da-f]{6});/gi)].map(([, token, hex]) => [
        token,
        luminance(hex),
      ]),
    );
    const tokens = roles(theme, mode);
    const value = (role) => palette[tokens[`--ds-${role}`]];
    function check(text, background) {
      const first = value(text);
      const second = value(background);
      const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      assert.ok(ratio >= 4.5, `${text} sur ${background} : ${ratio}`);
    }

    for (const background of ["background", "surface", "surface-hover"]) {
      for (const text of ["foreground", "muted", "accent-secondary"]) check(text, background);
    }
    check("on-accent", "accent");
    check("on-accent", "accent-hover");
  });
}
