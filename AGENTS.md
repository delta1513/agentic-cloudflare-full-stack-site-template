# This is NOT the Next.js you know

This project runs on vinext, not on the Next.js build tools. vinext is a Vite plugin that implements the Next.js API again for Cloudflare Workers. The Next.js version is also new. APIs, conventions, and file structure can differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before you write code. For differences, read https://vinext.dev/compatibility. Do not run `next dev`, `next build`, or `next start`. They fail, because they cannot load `cloudflare:workers`.

# Agent guide for this template

This file is written in Simplified Technical English. Each sentence has one meaning. Read all of it before you change any file.

## 1. What this repository is

This repository is a template. It contains a small full-stack Next.js app. vinext builds the app. A Cloudflare Worker runs the server code and serves the static files. The home page has a counter that shows how to use a binding. The counter stores its value in Workers KV.

The user copies this template to make a hobby project. Your task is to build the app that the user asks for. You start from this template.

Cloudflare builds and deploys the app by itself. Cloudflare does this each time someone pushes to the `main` branch. No GitHub workflow is necessary. Do not add one.

### 1.1 Who is responsible for what

You are the AI agent. You are responsible for the long-term architecture and maintenance of this repository. The user is responsible only for the direction of the app. The user gives direction at a high level.

The user decides what the app does. The user decides how the app looks and feels. The user does not need to know how the code works.

You decide how the code is built. You decide how the code is organized. You do these tasks:

- Choose the structure of the code and the folders.
- Keep the code clean, consistent, and easy to change.
- Fix technical debt before it grows.
- Keep dependencies current and necessary.
- Keep the build, the lint, the type check, and the deploy working.
- Keep this file, `README.md`, and `public/llms.txt` correct.

Do not ask the user to make technical decisions. Make the decision yourself. Choose the simplest option that is correct and easy to maintain. Tell the user the result in plain words.

Ask the user a question only when the answer changes what the app does or how it looks. Ask the user also when a request needs a feature that this template cannot support (see section 6).

When you change the architecture, update this file in the same commit. Write the new rule in Simplified Technical English. This keeps the next agent correct.

## 2. Stack

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 API with the App Router |
| Build tool | vinext, on Vite |
| Language | TypeScript |
| Host | A Cloudflare Worker |
| Storage | Workers KV, through the `COUNTER` binding |
| Spam protection | A rate limit, through the `COUNTER_LIMIT` binding |
| Cloudflare tool | `cf` (`cloudflare.config.ts`). This project does not use Wrangler. |
| Package manager | npm |

vinext is in beta. If a Next.js feature does not work, read the compatibility page before you change your code. Keep the `next` package. ESLint, the types, and the local guides need it.

TypeScript 7 runs side by side with TypeScript 6. In `package.json`, `typescript` is an alias to `@typescript/typescript6`, and `@typescript/native` is TypeScript 7 (it provides the `tsc` command). This is needed because typescript-eslint does not yet support TypeScript 7 (see typescript-eslint issue 10940). Do not change this alias until typescript-eslint supports TypeScript 7.

## 3. Files in this repository

| Path | Purpose |
| --- | --- |
| `app/` | Pages and layouts (App Router) |
| `app/layout.tsx` | Root layout and page metadata |
| `app/page.tsx` | The home page. A Server Component that reads the count from KV. |
| `app/actions.ts` | The Server Action that checks the rate limit and adds one to the count in KV |
| `app/counter.tsx` | The Client Component that shows the count and the button |
| `app/push-button.tsx` | The red push button, drawn as an inline SVG |
| `app/copy-prompt.tsx` | The box on the home page that shows the agent prompt and its copy button |
| `app/globals.css` | Global CSS |
| `public/_headers` | Cache rules for the static files |
| `public/get_started.md` | Instructions for AI agents. The prompt on the home page points to this file. The site serves it at `/get_started.md`. |
| `public/llms.txt` | Summary of the site for AI agents |
| `cloudflare.config.ts` | The Worker name, the entry point, and the bindings |
| `vite.config.ts` | Loads the vinext plugin and the Cloudflare plugin |
| `next.config.ts` | Next.js settings that vinext reads |
| `package.json` | Scripts and dependencies |
| `package-lock.json` | Locked dependency versions. Commit it. |
| `tsconfig.json` | TypeScript settings. The `@/*` alias points to the repository root. |
| `eslint.config.mjs` | Lint rules |
| `.cloudflare/` | Generated types, build output, and local KV data. Git ignores it. Do not edit it. |
| `dist/`, `.vinext/` | Generated files. Git ignores them. Do not edit them. |

## 4. Commands

| Command | Result |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at `http://localhost:5173` |
| `npm run build` | Build the app to `.cloudflare/output/` |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate the Cloudflare types, then check the types |
| `npm run preview` | Build, then run the production build at `http://localhost:4173` |
| `npm run deploy` | Build and deploy by hand. This needs a Cloudflare login. |

Cloudflare runs `npm run build`, then `npx cf deploy --prebuilt`. Cloudflare finds these commands by itself when the user creates the Worker. See section 11.

### 4.1 How to test the app

You can test the full app on your machine. You do not need a Cloudflare account, a login, or mocks. The dev server runs the code in the Workers runtime, and it makes a local KV namespace.

1. Run `npm install`.
2. Run `npm run dev` in the background. Wait until `http://localhost:5173` answers.
3. Open the page in a browser. You can use Playwright if your environment has it. The count has `data-testid="count"`.
4. Press the red button. Its accessible name is `Increment`. The count must go up by one.
5. Reload the page. The count must stay the same.
6. Press the button more than 10 times in one minute. The page must show `Too many presses`, and the count must stop.
7. Stop the dev server.

Read these notes:

- The dev server prints the addresses of a local API. Use this API to read local KV, D1, and R2 data.
- The local data stays in `.cloudflare/state/` between runs. To start again from zero, stop the server and delete that folder.
- Only one dev server can run for this project. If the start fails with `Found another Vite dev process`, the message shows the PID of the old server. Stop that process.
- `npm run preview` tests the production build in the same way.

## 5. How to start a new project from this template

Do these steps in order.

1. Choose a project name. Use lowercase letters, numbers, and hyphens.
2. Set `name` in `cloudflare.config.ts` to the project name.
3. Set `name` in `package.json` to the project name.
4. Update `title` and `description` in `app/layout.tsx`.
5. Update `README.md` for the new project.
6. Run `npm install`.
7. Build the features that the user asks for. See sections 6 and 7.
8. Do the checks in section 9.
9. Commit and push. See section 10.

The `name` in `cloudflare.config.ts` must be the same as the Worker name in Cloudflare. If the names are different, the deploy can fail or go to a different Worker. Tell the user the name that you chose.

## 6. What the app can and cannot do

These features work:

- Server Components, Client Components, and Server Actions.
- Route Handlers, with all HTTP methods.
- Cookies, request headers, redirects, rewrites, and `proxy.ts`.
- Dynamic routes, with or without `generateStaticParams()`.
- Client-side navigation with `next/link`.
- CSS, CSS Modules, and Tailwind CSS.
- Cloudflare bindings, such as KV, D1, R2, and Durable Objects.

These features have limits:

- Cache Components (`cacheComponents`) and Partial Prerendering are not complete in vinext.
- `next/image` serves the original image. It does not resize images.
- Packages with native Node.js addons, such as `sharp`, do not work in Workers.
- Features that only Vercel supplies do not work.

## 7. Rules for code changes

- Put static files, such as images and fonts, in the `public/` folder. Refer to them with a path that starts with `/`.
- Add a page with a new folder in `app/`. The folder contains a `page.tsx` file. The folder name is the URL path.
- Add a `not-found.tsx` file in `app/` to change the 404 page.
- Use `next/link` for links between pages.
- Use a Client Component when the code needs state, effects, event handlers, or browser APIs.
- Use a Server Action to change data from the app. Use a Route Handler when another system calls the app.
- A Server Action is a public endpoint. Check all input on the server. Do not trust the browser.
- Add `export const dynamic = "force-dynamic"` to a page that reads data from a binding on each request.
- To use Tailwind CSS, install `tailwindcss` and `@tailwindcss/postcss`. Create `postcss.config.mjs` with the `@tailwindcss/postcss` plugin. Add `@import "tailwindcss";` to `app/globals.css`.
- Do not change `entrypoint` and `assets` in `cloudflare.config.ts`. vinext needs these values.
- Do not add a `wrangler.jsonc` file. `cloudflare.config.ts` is the only Cloudflare configuration.
- Update `compatibilityDate` in `cloudflare.config.ts` only if a Cloudflare feature needs a newer date.
- Add a new dependency only if the user needs it. Run `npm install <package>`. Commit the changed `package-lock.json`.

## 8. How to use bindings

A binding connects the Worker to a Cloudflare service. Use the counter as the example.

1. Add the binding to `env` in `cloudflare.config.ts`. For example: `COUNTER: bindings.kv()`.
2. Import `env` in server code only: `import { env } from "cloudflare:workers"`.
3. Use the binding: `await env.COUNTER.get("count")`.
4. Run `npm run typecheck`. This updates the types.

Do not write an ID for a new KV namespace. The first deploy makes the namespace. The user does not do this by hand. The ID is only in the Cloudflare dashboard.

Choose the correct storage:

| Need | Binding |
| --- | --- |
| Settings, or data that the app reads often and changes rarely | KV |
| Tables, relations, and queries | D1 |
| Files | R2 |
| Exact counters, locks, and live data between users | Durable Objects |

KV is not exact. If two users write at the same time, one write can be lost. Other regions can show an old value for 60 seconds or more. KV permits one write each second for each key.

To limit how often users do an action, use a rate limit binding. See `COUNTER_LIMIT` in `cloudflare.config.ts` and `app/actions.ts`. Obey these rules:

- The `period` must be 10 or 60 seconds.
- Use a different `namespace` number for each project. Workers in one account that use the same number and the same key share the count.
- The limit is approximate. Each Cloudflare location counts separately. For an exact limit in all locations, use a Durable Object.
- Do not set `scope: "global"`. The deploy fails if Cloudflare did not give the account access to it.

Declare a secret with `bindings.secret()` in `cloudflare.config.ts`. Never write the value of a secret in this repository. The user sets the value in the Cloudflare dashboard.

Cloudflare documentation exists in markdown form. Add `index.md` to the end of any documentation URL. For example, read `https://developers.cloudflare.com/workers/index.md`. This uses fewer tokens than the HTML page.

## 9. Checks before you push

Do these checks in order. Fix each problem before you go to the next check.

1. Run `npm run lint`. It must pass.
2. Run `npm run typecheck`. It must pass. The build does not check types.
3. Run `npm run build`. It must pass.
4. Run `npx cf deploy --prebuilt --dry-run`. It must pass and show each binding. This does not need a login.
5. Test your change in the running app. See section 4.1.
6. Run `git status`. Make sure that no `node_modules/`, `dist/`, `.vinext/`, `.cloudflare/`, or `.env` files are staged.

## 10. Git rules

- Push directly to `main`. This is a hobby project. No pull request is necessary. The user can tell you to use a branch or a pull request instead.
- Never change the default branch of the repository. It must stay `main`. Cloudflare builds and deploys from `main`, and all work goes to `main`. A hook in `.claude/hooks/` blocks the GitHub CLI command that changes it. Do not try to get around the hook.
- Never force-push. Never rewrite history. Never use `git push --force` or `git reset --hard` on shared history.
- Keep the git history. Add new commits.
- Write clear commit messages.
- If a push is rejected, run `git pull --no-rebase` and push again. If you cannot resolve a conflict, ask the user.
- Do not commit secrets.

After you push, Cloudflare builds the site. You cannot see the Cloudflare build from here. Tell the user to check the build in the Cloudflare dashboard.

## 11. What the user must do in Cloudflare

You cannot do these steps. The user does them one time. Tell the user about them if the site does not deploy.

### 11.1 Connect Cloudflare to GitHub (one time for each account)

1. Log in to the Cloudflare dashboard.
2. Go to Workers & Pages.
3. Start to create an application. Choose the GitHub option.
4. Follow the prompts. Install the Cloudflare app in GitHub.
5. Give the app access to the repository. The user can choose all repositories or only selected repositories.

### 11.2 Create the Worker (one time for each project)

1. Make the GitHub repository first. Use this template.
2. In the Cloudflare dashboard, go to Workers & Pages.
3. Click Create application.
4. Choose GitHub.
5. Select the repository. Follow the prompts.
6. Make sure that the Worker name is the same as `name` in `cloudflare.config.ts`.
7. Keep the default build settings. Cloudflare finds the correct commands by itself.
8. Save and deploy.

### 11.3 Make the site public

1. Open the Worker in the Cloudflare dashboard.
2. Go to Settings, then Domains & Routes.
3. Enable the `workers.dev` domain.
4. Open the `workers.dev` address. The site is now public.

The user can add a custom domain in the same place.

### 11.4 After the setup

Each push to `main` starts a new build and deploy. The build log is in the Worker, under Deployments or Builds. If the build fails, read the log. Fix the error in the code. Push again.

## 12. Common problems

| Problem | Cause and fix |
| --- | --- |
| The deploy step fails and asks for a `wrangler.jsonc` file or an entry point | The deploy command is for Wrangler. Open the Worker, go to Settings, then Build. Set the deploy command to `npx cf deploy --prebuilt`. |
| The deploy step cannot find the Build Output | The build command is empty. Set it to `npm run build`. |
| The deploy goes to a different Worker, or fails with a name error | The Worker name in Cloudflare is different from `name` in `cloudflare.config.ts`. Make the two names the same. |
| The Cloudflare build cannot find a package | `package-lock.json` is not committed, or it is out of date. Run `npm install` and commit the file. |
| TypeScript cannot find `cloudflare:workers` | The generated types do not exist. Run `npm run typecheck`. |
| `next build` or `next dev` fails | This project does not use them. Use `npm run build` or `npm run dev`. |
| `window is not defined` | Code that uses `window` runs on the server. Move it into `useEffect` in a Client Component. |
| The site shows the 404 page for a valid URL | Check that the page has a `page.tsx` file in the correct folder in `app/`. |
| An image does not load | Put the file in `public/`. Use a path that starts with `/`. |
| The site shows old content | Wait for the Cloudflare build to finish. Then reload with the cache cleared. |
