import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, ButtonLink, Card } from "../src/index.js";

const meta = { title: "Portfolio/Composants" } satisfies Meta;
export default meta;

function Gallery() {
  return (
    <div className="gallery">
      <h1>Portfolio</h1>
      <section>
        <h2>Actions et navigation</h2>
        <div className="examples">
          <ButtonLink href="#projects">Voir mes projets</ButtonLink>
          <ButtonLink variant="secondary" href="#experience">
            Voir mon parcours
          </ButtonLink>
          <Button>Confirmer</Button>
          <Button disabled>Indisponible</Button>
          <Button variant="secondary" disabled>
            Indisponible
          </Button>
        </div>
      </section>
      <section>
        <h2>Technologies</h2>
        <div className="examples">
          {["Next.js", "TypeScript", "Docker", "GitHub Actions"].map((name) => (
            <Badge key={name}>{name}</Badge>
          ))}
        </div>
      </section>
      <section>
        <h2>Cartes</h2>
        <div className="examples">
          <Card className="project" id="projects" aria-labelledby="project-title">
            <h3 id="project-title">Portfolio Next.js</h3>
            <p>Un site personnel déployé sur OVH avec Docker et Traefik.</p>
            <Badge>Next.js</Badge>
          </Card>
          <Card className="project" id="experience" aria-labelledby="experience-title">
            <h3 id="experience-title">Mon parcours</h3>
            <p>Du développement d’applications web à l’automatisation des déploiements.</p>
          </Card>
        </div>
      </section>
    </div>
  );
}

export const Clair: StoryObj = { globals: { theme: "light" }, render: Gallery };
export const Sombre: StoryObj = { globals: { theme: "dark" }, render: Gallery };
