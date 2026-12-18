# Source Design System

Bibliothèque de composants React 19 et de variables CSS pour les projets de Téo Partesi. Le thème Portfolio est disponible en clair et en sombre. La bibliothèque fonctionne sans Next.js ni Tailwind.

[Composants Figma](https://www.figma.com/design/3B77oYpL82MiMqFuf3AsrX/Source-Design-System?node-id=2-5) · [Variables](https://www.figma.com/design/3B77oYpL82MiMqFuf3AsrX/Source-Design-System?node-id=2-3) · [Thèmes](https://www.figma.com/design/3B77oYpL82MiMqFuf3AsrX/Source-Design-System?node-id=2-4) · [Portfolio #118](https://github.com/teopartesi/portfolio/issues/118)

## Développer en local

Les versions de Node.js (24.18.0) et Bun (1.4.5) sont fixées dans `mise.toml`. Avec mise, examine le fichier avant de lui accorder ta confiance.

```sh
mise trust
mise install
mise run install
mise run dev
```

Storybook est disponible sur [localhost:6006](http://localhost:6006). Si les outils sont déjà installés, utilise directement les commandes suivantes à la racine du dépôt.

| Commande                  | Résultat                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `bun ci`                  | Installe les dépendances depuis `bun.lock` sans le modifier                           |
| `bun run storybook`       | Lance Storybook                                                                       |
| `bun run lint`            | Vérifie le code avec ESLint                                                           |
| `bun run format:check`    | Vérifie le formatage avec Prettier. Utilise `bun run format` pour le corriger         |
| `bun run typecheck`       | Vérifie les sources, les stories, les tests TypeScript et la configuration            |
| `bun run build`           | Génère le module ESM, les types et les feuilles de style dans `dist/`                 |
| `bun run test:unit`       | Lance les tests Vitest des interactions, des stories et du balisage                   |
| `bun run test:ssr`        | Reconstruit le paquet puis teste le rendu serveur, les exports CSS et les contrastes  |
| `bun run test`            | Lance les deux suites de tests                                                        |
| `bun run build-storybook` | Génère la documentation statique dans `storybook-static/`                             |
| `bun run check`           | Lance ESLint, Prettier, TypeScript, les deux suites de tests et le build de Storybook |

## Vérifier les composants dans Storybook

Ouvre **Portfolio → Composants** pour comparer les galeries Clair et Sombre à la [planche Figma](https://www.figma.com/design/3B77oYpL82MiMqFuf3AsrX/Source-Design-System?node-id=4-4). Ces deux galeries ont un thème fixe. Dans **Composants**, utilise le sélecteur de thème pour examiner chaque exemple avec les polices Ubuntu et Rokkitt chargées localement.

- Survole les cartes, les boutons et les liens. Utilise Tab pour contrôler le contour de focus et vérifie que le bouton désactivé reste hors du parcours clavier.
- Ouvre **Button → Clavier** pour rejouer automatiquement Tab puis Entrée.
- Vérifie **ButtonLink → Mobile** et **Badge → Libellé long** à 320 px de large.

Testing Library simule les interactions dans jsdom. Axe vérifie le balisage. Les tests CSS calculent séparément le contraste des paires de couleurs de texte dans les deux modes, y compris au survol. Le seuil retenu est de 4,5:1 pour les textes actifs. Ces tests ne mesurent ni la disposition à l’écran ni le rendu des polices.

## Essayer la version locale

La version 1.0.0 est préparée pour sa première publication. Pour la tester avant sa mise en ligne, crée une archive locale.

```sh
bun run check
npm pack --dry-run --ignore-scripts
npm pack --ignore-scripts
```

Depuis une application voisine qui fournit React et React DOM 19, exécute la commande adaptée au gestionnaire de dépendances du projet.

```sh
npm install ../source-design-system/teopartesi-source-design-system-1.0.0.tgz
# ou
bun add ../source-design-system/teopartesi-source-design-system-1.0.0.tgz
```

## Utiliser les composants

Importe la feuille de style une seule fois à la racine de l’application. Le module JavaScript ne charge aucun CSS. Le site fournit les polices Ubuntu (500, 700) et Rokkitt (400, 500, 600). Les polices de repli prennent le relais si elles ne sont pas chargées.

```tsx
import "@teopartesi/source-design-system/styles.css";
import { Badge, ButtonLink, Card } from "@teopartesi/source-design-system";

export function Project() {
  return (
    <Card aria-labelledby="portfolio-title">
      <h2 id="portfolio-title">Portfolio</h2>
      <p>Un site personnel déployé sur OVH.</p>
      <Badge>Next.js</Badge>
      <ButtonLink href="/cv" variant="secondary">
        Consulter mon CV
      </ButtonLink>
    </Card>
  );
}
```

- `Button` rend un bouton natif de type `button` par défaut. Utilise `type="submit"` pour soumettre un formulaire et `disabled` pour désactiver une action.
- `ButtonLink` rend une ancre avec un `href` obligatoire. Les deux contrôles acceptent `primary` (par défaut) et `secondary`.
- `Badge` rend un libellé non interactif dans un `span`.
- `Card` rend un `article`. Choisis le niveau de titre selon la page et fournis le texte, les badges et les liens comme enfants.

Chaque composant transmet les attributs natifs, `className` et la `ref` React 19 à son élément HTML. Les composants se rendent côté serveur. Les gestionnaires d’événements restent dans les composants clients de l’application.

## Utiliser les styles seuls

| Export CSS              | Contenu                                                                    |
| ----------------------- | -------------------------------------------------------------------------- |
| `/styles.css`           | Thème Portfolio et composants, compatible avec l’import historique du site |
| `/themes/portfolio.css` | Primitives, dimensions, typographies et couleurs sémantiques               |
| `/tokens.css`           | Primitives, dimensions et typographies seules                              |
| `/components.css`       | Classes des composants qui attendent un thème                              |

Pour utiliser les variables dans une application Angular, importe le thème dans sa feuille de style globale. Aucun import JavaScript n’est nécessaire. React et React DOM sont des dépendances paires du paquet actuel.

```css
@import "@teopartesi/source-design-system/themes/portfolio.css";

.project {
  background: var(--ds-surface);
  color: var(--ds-foreground);
  padding: var(--ds-space-24);
}
```

Le thème clair est actif par défaut. Ajoute la classe `dark` à la racine ou applique `data-ds-theme="light"` ou `data-ds-theme="dark"` sur un conteneur pour limiter la portée du thème.

## Faire évoluer la bibliothèque

1. Vérifie le composant ou la variable dans Figma, puis reporte manuellement le changement dans `src/`.
2. Range les valeurs de base dans `src/tokens/` et les rôles visuels dans `src/themes/`. Les composants utilisent les rôles. Par exemple, `--ds-accent` pointe sur Orange/300 en clair et Violet/500 en sombre.
3. Déclare les composants et types publics dans `src/index.ts`. Un nouveau thème doit exposer les mêmes rôles et disposer de son propre export CSS dans `package.json`.
4. Mets à jour les stories et les tests. Contrôle les deux modes, les largeurs mobiles, le survol, le focus clavier et les boutons désactivés.
5. Lance `bun run check`, inspecte le contenu de l’archive et vérifie son installation dans une application consommatrice.

Le site conserve sa version locale tant que la migration vers npm n’a pas été validée. La publication sur npm et l’automatisation des releases restent à configurer.

## Licence

[MIT](./LICENSE)
