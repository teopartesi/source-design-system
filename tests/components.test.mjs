import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { Badge, Button, ButtonLink, Card } from "@teopartesi/source-design-system";

test("le lien conserve son ancre, sa variante et ses attributs", () => {
  const html = render(
    h(
      ButtonLink,
      {
        href: "#experience",
        variant: "secondary",
        className: "hero",
        "aria-label": "Mon parcours",
      },
      "Parcours",
    ),
  );
  assert.match(html, /^<a /);
  assert.match(html, /href="#experience"/);
  assert.match(html, /class="ds-button ds-button--secondary hero"/);
  assert.match(html, /aria-label="Mon parcours"/);
});

test("une action désactivée ne soumet pas un formulaire par défaut", () => {
  const html = render(h(Button, { disabled: true }, "Envoyer"));
  assert.match(html, /^<button /);
  assert.match(html, /type="button"/);
  assert.match(html, /disabled=""/);
  assert.match(html, /ds-button--primary/);
});

test("le type submit explicite est transmis au bouton", () => {
  assert.match(render(h(Button, { type: "submit" }, "Valider")), /type="submit"/);
});

test("la carte accepte du contenu libre et un badge sans imposer de lien", () => {
  const html = render(
    h(
      Card,
      { "aria-labelledby": "project", className: "project" },
      h("h2", { id: "project" }, "Portfolio"),
      h(Badge, { className: "tech" }, "Next.js"),
    ),
  );
  assert.match(html, /^<article /);
  assert.match(html, /class="ds-card project"/);
  assert.match(html, /aria-labelledby="project"/);
  assert.match(html, /<span class="ds-badge tech">Next.js<\/span>/);
  assert.doesNotMatch(html, /<a |<button |tabindex/i);
});
