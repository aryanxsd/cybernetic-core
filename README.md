# Priyanshu Aryan, portfolio

A 3D workshop. Pull the lever, start the machine, and try working demos of MCP, an agent council, RAG, tool calling and evals.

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
| The character's skin, hair and clothes | `LOOK` in `src/three/Engineer3D.tsx` |
| Problems the machine can take | `runs` in `src/data.ts` |
| Demo results the machine shows, and their sources | `src/lib/results.ts` |
| Skills the job matcher looks for | `src/lib/match.ts` |
| Colours | the first lines of `src/index.css`, and `palette` in `src/three/materials.ts` |
| Résumé | replace `public/resume.pdf` |

Once you have built something with an item in `bench`, move it to `skills` in `src/data.ts`.

## How it is built

Click the character, press Ctrl+K for the quick menu, or paste a job post under "Job fit".

React, TypeScript, Vite and three.js through React Three Fiber. Every character, robot and prop is built in code in `src/three`, so there are no model files to download.
The 3D code loads after the page text. Scenes exist only near the screen, pause off screen, drop resolution on slow graphics chips, and hold still for people who ask their device for reduced motion. Without WebGL the text and demos still work.
The demos in `src/labs` use the tested functions in `src/lib`. No demo calls a model or a server, and job posts pasted into the matcher stay in the browser.

`netlify.toml` holds the build settings and redirects from the old page addresses.
