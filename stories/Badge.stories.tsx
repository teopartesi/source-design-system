import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../src/index.js";

const meta = {
  title: "Composants/Badge",
  component: Badge,
  args: { children: "Next.js" },
  argTypes: { children: { control: "text" } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Technologie: Story = {};
export const LibelleLong: Story = {
  name: "Libellé long",
  args: { children: "@teopartesi/source-design-system" },
  render: (args) => (
    <div style={{ maxWidth: 160 }}>
      <Badge {...args} />
    </div>
  ),
};
