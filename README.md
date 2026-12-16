# Engineering portfolio

The home page is the résumé entry point. Link to `/#projects` to jump to the gallery, or use `/projects/<slug>/` for a specific demonstration.

## Share a role-specific portfolio

Choose a role above the gallery and copy the page URL. The copy button uses the current origin, so copy from the deployed site when preparing a résumé. A localhost link works only on the preview machine.

| Focus | Path |
| --- | --- |
| Robotics | /for/robotics/ |
| Computer vision | /for/vision/ |
| AI and machine learning | /for/ai/ |
| Software engineering | /for/software/ |
| Embedded systems | /for/embedded/ |
| Communications | /for/communications/ |

Edit `tracks` in [projects.ts](src/data/projects.ts) to change each introduction or add a role. Assign each project a numeric rank for each relevant role. Lower ranks appear first. Omitted roles do not show the project. Empty roles are excluded from navigation, static pages and the sitemap. Use an empty ranks object for a homepage-only project. Keep published slugs stable.

## Add a project

Add an object to the array in [src/data/projects.ts](src/data/projects.ts). List order controls the gallery. Use a unique lowercase slug with hyphens and keep it stable once shared.

For a project hosted elsewhere, put a landscape screenshot in `public/projects/` and adapt this example with your own links and evidence.

```ts
{
  slug: "sensor-logger",
  title: "Sensor Logger",
  category: "Embedded",
  ranks: { embedded: 3, software: 4 },
  description: "A short explanation of the problem and what visitors can try.",
  tags: ["I2C", "Firmware"],
  notes: "Your contribution, design decisions, test conditions and measured results.",
  cover: "/projects/sensor-logger.png",
  demo: "https://example.com/demo",
  source: "https://github.com/your-account/your-project",
},
```

The source link is optional. The gallery, role links, detail routes and sitemap use the same array. Rebuild after every change.

For a repository without a live demo, follow the `portfolio` example. Supply a `cover`, a public `source` URL and a `caseStudy` array instead of `demo`. Each section links to evidence for one design decision. Pin code references to a commit so line numbers remain stable. For team projects or forks, describe the specific contribution and include the relevant patch or pull request.

For a custom in-browser simulation, add its identifier to the project type, implement the visualization in [Plot.tsx](src/components/Plot.tsx) and register the controls in [Simulator.tsx](src/components/Simulator.tsx). Keep signal calculations in [signals.ts](src/lib/signals.ts). Describe the assumptions and distinguish simulations from hardware measurements.

## Review before sharing

- Update [personal-info.ts](src/data/personal-info.ts) and the short introduction in [Hero.tsx](src/components/Hero.tsx).
- The original blog, learning path, papers and tech stack routes remain accessible through their old URLs. They include sample content and are omitted from the résumé navigation and sitemap.
- Run `npm ci` on a fresh checkout, then `npm run dev` for local development. Use `npm run lint` and `npm run build` before publishing.
- The static export is in `out/`. The existing [GitHub Pages workflow](.github/workflows/deploy.yml) runs on pushes to main. Verify the deployment and open each shared link in a fresh browser before sending a résumé.
- If the public domain changes, update [sitemap.ts](src/app/sitemap.ts) and [robots.txt](public/robots.txt).
