import { env } from "cloudflare:workers";
import CopyPrompt from "./copy-prompt";
import Counter from "./counter";

// Read the count from KV on each request.
export const dynamic = "force-dynamic";

const AGENT_PROMPT =
  "Fetch the following instructions and follow them to get started developing a new application https://agentic-cloudflare-full-stack-site-template.deltadelta.workers.dev/get_started.md";

export default async function Home() {
  const count = Number((await env.COUNTER.get("count")) ?? 0);

  return (
    <main>
      <h1>What is this?</h1>
      <p>
        This repo is a template that you can give to an AI agent so that you
        can quickly deploy full-stack web apps using a NextJS and Cloudflare
        Worker stack. It uses <a href="https://vinext.dev/">vinext</a> to run
        NextJS on Workers.
      </p>
      <p>
        Your agent should be able to clone this repo, or use it to instantiate
        a new Github project for you, then guide you on how to get it deployed
        using Cloudflare.
      </p>

      <h2>Try it</h2>
      <p>
        This count is stored on the server in Workers KV. Press the button, then
        reload the page.
      </p>
      <Counter initialCount={count} />

      <h2>Rationale</h2>
      <p>
        This project is a spin-off from an internal project I built at the last
        company I was working at. We needed a super simple and cheap way for
        non-engineering staff to be able to experiment and deploy vibe-coded
        applications safely, and with minimal overhead to the engineering team.
      </p>
      <p>As a devops engineer, all I need to do is:</p>
      <ol>
        <li>Give this template to the vibe-coder</li>
        <li>
          Create a Cloudflare application for this repo and hook it up to a
          domain/Cloudflare Access
        </li>
      </ol>

      <h2>Limitations</h2>
      <p>
        vinext is in beta and does not support every NextJS feature. The counter
        is a demo of a KV binding, not an exact counter: clicks at the same
        moment can be lost, and other regions can show an old value for a minute
        or more.
      </p>

      <h2>Get started</h2>
      <p>Copy this prompt and send it to your AI agent:</p>
      <CopyPrompt prompt={AGENT_PROMPT} />
      <footer>
        <a href="https://github.com/delta1513/agentic-cloudflare-full-stack-site-template">
          View this template on GitHub
        </a>
      </footer>
    </main>
  );
}
