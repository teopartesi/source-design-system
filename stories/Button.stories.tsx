import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Button } from "../src/index.js";

const meta = {
  title: "Composants/Button",
  component: Button,
  args: { children: "Confirmer", variant: "primary", disabled: false, onClick: fn() },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Principal: Story = {};
export const Secondaire: Story = { args: { variant: "secondary" } };
export const Desactive: Story = {
  name: "Désactivé",
  args: { disabled: true, children: "Indisponible" },
};
export const Clavier: Story = {
  parameters: { controls: { disable: true } },
  play: async ({ canvasElement, args }) => {
    await userEvent.tab();
    await expect(within(canvasElement).getByRole("button")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};
