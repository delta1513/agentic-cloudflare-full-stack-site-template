# [Click me for the demo](https://agentic-cloudflare-full-stack-site-template.deltadelta.workers.dev/)

# What is this?

This repo is a template that you can give to an AI agent so that you can quickly deploy full-stack web apps using a NextJS and Cloudflare Worker stack. It uses [vinext](https://vinext.dev/) to run NextJS on Workers, and it includes a small demo: a button that increments a counter stored in Workers KV.

Your agent should be able to clone this repo, or use it to instantiate a new Github project for you, then guide you on how to get it deployed using Cloudflare.

# Rationale

This project is a spin-off from an internal project I built at the last company I was working at. We needed a super simple and cheap way for non-engineering staff to be able to experiment and deploy vibe-coded applications safely, and with minimal overhead to the engineering team.

As a devops engineer, all I need to do is:
1. Give this template to the vibe-coder
2. Create a Cloudflare application for this repo and hook it up to a domain/Cloudflare Access

# Limitations

This repo is meant to be an exceptionally lean implementation of this type of workflow.

- vinext is in beta and does not support every NextJS feature. See the [compatibility page](https://vinext.dev/compatibility).
- The counter is a demo of a KV binding, not an exact counter. Clicks at the same moment can be lost.
- Preview deployments for other branches are not set up.

# How to use

> You can send this repo to your agent. If necessary, just point it to the AGENTS.md file.

1. Set up the connection between Github and Cloudflare. This can be done by going to the Cloudflare Web console > Workers > Create application > Github. Then follow the prompts.
2. Create a new Github repo by using this as a template.
3. Go to the Cloudflare Web console > Workers > Create application > Github, and then pick your new repo.
4. Make sure the Worker name matches `name` in `cloudflare.config.ts`, then set the build settings:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` (usually the default) |
   | Deploy command | `npx cf deploy --prebuilt` |
   | Builds for non-production branches | Off |

   > **You must change the deploy command.** The default, `npx wrangler deploy`, fails because this template uses Cloudflare's newer `cf` tool. You can change it later under the Worker's Settings > Build.

5. Deploy, then enable the workers domain and your application will be live at `.workers.dev`! The first deploy creates the KV namespace for you.

After that, every push to `main` builds and deploys the app.

# Run it locally

You don't need a Cloudflare account. The KV store runs on your machine. Use Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.
