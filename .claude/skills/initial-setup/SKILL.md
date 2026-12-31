---
name: initial-setup
description: Use this skill when this repository is first created from the template. It lists the template text and settings that you must change, and it tells you how to write public/llms.txt for the new site. Use it before you build any feature.
---

# Initial setup

This skill is written in Simplified Technical English. Each sentence has one meaning.

Use this skill one time, when the user first creates a project from this template. The repository still has the template name and the template text. Your task is to replace them with the details of the new project.

Read `AGENTS.md` before you start. Do the steps below in order.

## 1. Ask the user about the website

You need facts to write good text. Ask the user these questions. Ask them in one message. Do not guess.

1. What is the name of the project?
2. What does the website do? Use one or two sentences.
3. Who will use the website?
4. What pages or features does the user want?
5. What data must the website keep? Use the answer to choose the storage. See section 8 in `AGENTS.md`. Do not ask the user to choose the technology.

If the user already gave some of these facts, do not ask for them again. If the user gives a short answer, ask one more question to get the details that you need for `public/llms.txt`.

## 2. Choose the project name

1. Use lowercase letters, numbers, and hyphens only.
2. Keep the name short. Make it match the project.
3. Tell the user the name that you chose. The name in Cloudflare must be the same.

## 3. Change the template values

Search the repository for the old name `agentic-cloudflare-full-stack-site-template`. Do not search in `node_modules/`, `dist/`, `.vinext/`, or `.cloudflare/`. Replace each use that is part of the template.

| File | What to change |
| --- | --- |
| `cloudflare.config.ts` | Set `name` to the project name. Remove the `COUNTER` and `COUNTER_LIMIT` bindings, unless the new project needs them. If you keep a rate limit, change its `namespace` to a new random number. |
| `package.json` | Set `name` to the project name. |
| `package-lock.json` | Run `npm install`. This updates the `name` fields. Do not edit the file by hand. |
| `app/layout.tsx` | Set `title` and `description` in `metadata`. |
| `app/page.tsx` | Replace the template text with the home page of the new project. Remove the text about the template, its rationale, its limitations, and how to use it. Remove the footer link to the template repository. |
| `app/copy-prompt.tsx` | Delete the file, unless the new project needs it. Delete the `.prompt` styles in `app/globals.css` too. |
| `app/counter.tsx`, `app/push-button.tsx`, `app/actions.ts` | Delete the files, unless the new project needs them. Delete the `.counter`, `.push-button`, and `.cap` styles, and the `cap-` keyframes, in `app/globals.css` too. |
| `public/get_started.md` | Delete the file. It is only for the template. |
| `README.md` | Rewrite the file for the new project. Remove the link to the template demo. Remove the template text. Add what the project does and how to run it. |
| `public/llms.txt` | Rewrite the file. See section 4. |

Do not change these values:

- `entrypoint` and `assets` in `cloudflare.config.ts`.
- The plugins in `vite.config.ts`.

If you find other references to the template, change them too. If you remove the counter, update `AGENTS.md` too. Correct the sections that use the counter as the example. Do not remove the other rules in `AGENTS.md` unless the user asks you to.

## 4. Write `public/llms.txt`

The file `public/llms.txt` gives context to an AI agent that visits the site. The Worker serves it at `/llms.txt`.

The format comes from https://llmstxt.org/index.md. Keep the sections in this order:

1. An H1 heading with the project name. This is the only required part.
2. A blockquote with a short summary of the website.
3. Zero or more paragraphs with more detail. Do not use headings in these paragraphs.
4. Zero or more H2 sections. Each section is a list of links.

Write each link in this form:

```
- [Link title](https://example.com/page): Short note about the page
```

Follow these rules:

- Write what the website does, who it is for, and what its pages are. Use the facts from section 1.
- Do not leave any text about the template in the file. Remove the links that are about the template.
- Use full URLs for links. The `workers.dev` address or the custom domain is not known yet. If you do not know the address, link to the GitHub repository of the new project. Tell the user to add the site address when they know it.
- Put links that are less important in an H2 section named `Optional`.
- Keep the file short. Use plain text. Do not put secrets in it.
- Add a link for each important page when you add a page later. Keep the file correct when the site changes.

## 5. Check your work

Do the checks in section 9 of `AGENTS.md`. In addition, do these checks:

1. Search for `agentic-cloudflare-full-stack-site-template`. Make sure that no template reference remains by mistake.
2. Run the app. Make sure that `/llms.txt` shows the new text.
3. Make sure that `cloudflare.config.ts` `name` is the same as `package.json` `name`.

## 6. Push and tell the user

1. Commit the changes with a clear message.
2. Push as `AGENTS.md` section 10 says.
3. Tell the user the Worker name that you chose.
4. If the site is not deployed yet, use the `deployment-setup` skill. Tell the user to do the Cloudflare steps in it.
5. Tell the user to check the build in the Cloudflare dashboard.
6. Tell the user to add the final site address to `public/llms.txt` when they know it.
