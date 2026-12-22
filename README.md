# Priyanshu Aryan, portfolio

An animated workshop. Pull the lever, start the machine, and try working demos of MCP, an agent council, RAG, tool calling and evals.

## Run it

```sh
npm install
npm run dev      # http://localhost:8080
npm test
npm run build
```

## Change it

| To change | Edit |
|---|---|
| Jobs, projects, skills, links | `src/data.ts` |
| The character's skin, hair and clothes | `LOOK` in `src/art/Engineer.tsx` |
| Colours | the first lines of `src/index.css` |
| Résumé | replace `public/resume.pdf` |

When you finish learning something, move it from `learning` to `skills` in `src/data.ts`.

## How it is built

React, TypeScript and Vite. The characters are SVG, moved with CSS, so there are no image or animation libraries.
Animations pause off screen, and stay off for people who ask their device for reduced motion.
The demos in `src/labs` use the tested functions in `src/lib`. No demo calls a model or a server.

`netlify.toml` holds the build settings and redirects from the old page addresses.
