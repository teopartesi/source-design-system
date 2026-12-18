import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, ButtonLink, Card } from "../src";

const meta = { title: "Portfolio/Composants" } satisfies Meta;
export default meta;

function preview(theme: "light" | "dark") {
  return (
    <section
      data-ds-theme={theme}
      style={{
        background: "var(--ds-background)",
        color: "var(--ds-foreground)",
        padding: 24,
        display: "grid",
        gap: 24,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <ButtonLink href="#projects">Voir mes projets</ButtonLink>
        <ButtonLink variant="secondary" href="#experience">Voir mon parcours</ButtonLink>
        <Button>Confirmer</Button>
        <Button disabled>Indisponible</Button>
        <Button variant="secondary" disabled>Indisponible</Button>
      </div>
      <Card id="projects" aria-labelledby="project-title" style={{ maxWidth: 372 }}>
        <h2 id="project-title">Portfolio Next.js</h2>
        <p>Un site personnel déployé sur OVH avec Docker et Traefik.</p>
        <Badge>Next.js</Badge>
      </Card>
      <Card id="experience" style={{ maxWidth: 372 }}>
        <h2>Mon parcours</h2>
        <p>Du développement d’applications web à l’automatisation des déploiements.</p>
      </Card>
    </section>
  );
}

export const Clair: StoryObj = { render: () => preview("light") };
export const Sombre: StoryObj = { render: () => preview("dark") };

export const Action: StoryObj<typeof Button> = {
  args: { children: "Confirmer", variant: "primary", disabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    disabled: { control: "boolean" },
  },
  render: (args) => <Button {...args} />,
};
