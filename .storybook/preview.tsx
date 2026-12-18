import type { Preview } from "@storybook/react-vite";
import "@fontsource/ubuntu/latin-500.css";
import "@fontsource/ubuntu/latin-700.css";
import "../src/styles.css";
import "./preview.css";

export default {
  parameters: {
    layout: "fullscreen",
    options: { storySort: { order: ["Portfolio", "Composants"] } },
  },
  globalTypes: {
    theme: {
      description: "Thème Portfolio",
      toolbar: {
        icon: "paintbrush",
        items: [
          { value: "light", title: "Clair" },
          { value: "dark", title: "Sombre" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, { globals }) => (
      <main lang="fr" className="preview" data-ds-theme={globals.theme}>
        <Story />
      </main>
    ),
  ],
} satisfies Preview;
