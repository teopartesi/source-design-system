import type { Meta, StoryObj } from "@storybook/react-vite";
import { ButtonLink } from "../src/index.js";

const meta = {
  title: "Composants/ButtonLink",
  component: ButtonLink,
  args: { children: "Voir mes projets", variant: "primary", href: "#projects" },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
  },
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Principal: Story = {};
export const Secondaire: Story = {
  args: { variant: "secondary", children: "Voir mon parcours", href: "#experience" },
};
export const Mobile: Story = {
  args: { children: "Découvrir toutes les réalisations du portfolio" },
  render: (args) => (
    <div style={{ maxWidth: 200 }}>
      <ButtonLink {...args} />
    </div>
  ),
};
