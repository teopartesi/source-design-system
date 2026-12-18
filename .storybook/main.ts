import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

export default {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.stories.tsx"],
  viteFinal(config, { configType }) {
    if (configType !== "DEVELOPMENT") return config;

    // Storybook imports React from its own chunks, outside Vite's story scan.
    return mergeConfig(config, {
      optimizeDeps: {
        include: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
      },
    });
  },
} satisfies StorybookConfig;
