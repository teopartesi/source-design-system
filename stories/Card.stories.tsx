import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, ButtonLink, Card } from "../src/index.js";

const meta = {
  title: "Composants/Card",
  component: Card,
  args: { className: "project", "aria-labelledby": "project-title" },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Projet: Story = {
  render: (args) => (
    <Card {...args}>
      <h2 id="project-title">Portfolio Next.js</h2>
      <p>Un site personnel déployé sur OVH avec Docker et Traefik.</p>
      <Badge>Next.js</Badge>
    </Card>
  ),
};
export const AvecLien: Story = {
  render: (args) => (
    <Card {...args}>
      <h2 id="project-title">Source Design System</h2>
      <p>Les composants React et les thèmes du portfolio.</p>
      <ButtonLink variant="secondary" href="https://github.com/teopartesi/source-design-system">
        Consulter le dépôt
      </ButtonLink>
    </Card>
  ),
};
