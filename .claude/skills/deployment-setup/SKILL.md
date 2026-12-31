---
name: deployment-setup
description: Use this skill whenever the user asks how to set up this app for deployment, such as how to deploy it, host it, put it online, connect Cloudflare to GitHub, create the Worker, or make the site public. Use it also when the site is not deployed yet. It lists the steps that the user must do in the Cloudflare dashboard.
---

# Deployment setup

This skill is written in Simplified Technical English.

You cannot do these steps. The user does them one time, in the Cloudflare dashboard. Guide the user through them.

If a deploy fails, see the common problems in section 11 of `AGENTS.md`.

## 1. Connect Cloudflare to GitHub (one time for each account)

1. Log in to the Cloudflare dashboard.
2. Go to Workers & Pages.
3. Start to create an application. Choose the GitHub option.
4. Follow the prompts. Install the Cloudflare app in GitHub.
5. Give the app access to the repository. The user can choose all repositories or only selected repositories.

## 2. Create the Worker (one time for each project)

1. Make the GitHub repository first. Use this template.
2. In the Cloudflare dashboard, go to Workers & Pages.
3. Click Create application.
4. Choose GitHub.
5. Select the repository. Follow the prompts.
6. Make sure that the Worker name is the same as `name` in `cloudflare.config.ts`.
7. Keep the default build settings. Cloudflare finds the correct commands by itself.
8. Save and deploy.

## 3. Make the site public

1. Open the Worker in the Cloudflare dashboard.
2. Go to Settings, then Domains & Routes.
3. Enable the `workers.dev` domain.
4. Open the `workers.dev` address. The site is now public.

The user can add a custom domain in the same place.

## 4. After the setup

Each push to `main` starts a new build and deploy. The build log is in the Worker, under Deployments or Builds. If the build fails, read the log. Fix the error in the code. Push again.
