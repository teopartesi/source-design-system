import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { act, createRef, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { Badge, Button, ButtonLink, Card } from "../src/index.js";

let root: Root;

function render(content: ReactNode) {
  const container = document.body.appendChild(document.createElement("div"));
  root = createRoot(container);
  act(() => root.render(content));
}

afterEach(() => {
  act(() => root.unmount());
  document.body.replaceChildren();
});

test("Tab ignore les boutons désactivés et les éléments de présentation", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  const disabledClick = vi.fn();
  const action = createRef<HTMLButtonElement>();
  const link = createRef<HTMLAnchorElement>();
  const card = createRef<HTMLElement>();
  const badge = createRef<HTMLSpanElement>();
  render(
    <Card ref={card}>
      <h2>Portfolio</h2>
      <Badge ref={badge}>Next.js</Badge>
      <Button ref={action} onClick={onClick}>
        Confirmer
      </Button>
      <Button variant="secondary" disabled onClick={disabledClick}>
        Indisponible
      </Button>
      <ButtonLink ref={link} href="#projets">
        Voir mes projets
      </ButtonLink>
    </Card>,
  );
  expect(card.current).toBe(screen.getByRole("article"));
  expect(badge.current).toBe(screen.getByText("Next.js"));
  await user.tab();
  expect(document.activeElement).toBe(action.current);
  await user.keyboard("{Enter} ");
  expect(onClick).toHaveBeenCalledTimes(2);
  await user.tab();
  expect(document.activeElement).toBe(link.current);
  await user.click(screen.getByRole("button", { name: "Indisponible" }));
  expect(disabledClick).not.toHaveBeenCalled();
});

test("seul un bouton submit déclenche la soumission", async () => {
  const user = userEvent.setup();
  const submit = vi.fn();
  render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <Button>Aperçu</Button>
      <Button type="submit">Envoyer</Button>
    </form>,
  );
  await user.click(screen.getByRole("button", { name: "Aperçu" }));
  expect(submit).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Envoyer" }));
  expect(submit).toHaveBeenCalledOnce();
});
