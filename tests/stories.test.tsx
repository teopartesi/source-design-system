import { composeStories, setProjectAnnotations } from "@storybook/react-vite";
import { screen } from "@testing-library/dom";
import axe from "axe-core";
import { afterEach, expect, test } from "vitest";
import preview from "../.storybook/preview.js";
import * as gallery from "../stories/Portfolio.stories.js";
import * as badge from "../stories/Badge.stories.js";
import * as button from "../stories/Button.stories.js";
import * as link from "../stories/ButtonLink.stories.js";
import * as card from "../stories/Card.stories.js";

setProjectAnnotations(preview);
const { Clair, Sombre } = composeStories(gallery);

afterEach(() => {
  document.body.replaceChildren();
});

test.each([
  ["light", Clair],
  ["dark", Sombre],
] as const)("la galerie utilise le thème %s", async (theme, Story) => {
  await Story.run();
  expect(screen.getByRole("main").dataset.dsTheme).toBe(theme);
  for (const link of screen.getAllByRole("link")) {
    const id = link.getAttribute("href")!.slice(1);
    expect(document.getElementById(id)?.tagName).toBe("ARTICLE");
  }
});

const stories = [
  Clair,
  Sombre,
  ...Object.values(composeStories(badge)),
  ...Object.values(composeStories(button)),
  ...Object.values(composeStories(link)),
  ...Object.values(composeStories(card)),
];

for (const story of stories) {
  test(`${story.id} valide ses interactions et le contrôle axe`, async () => {
    await story.run();
    // jsdom ne calcule pas le rendu. Les contrastes sont testés sur les couleurs livrées.
    const result = await axe.run(screen.getByRole("main"), {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations).toEqual([]);
  });
}
