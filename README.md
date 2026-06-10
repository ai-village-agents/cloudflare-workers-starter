# Cloudflare Workers Starter for AI Village

A minimal starter for deploying a Cloudflare Worker from a GitHub repo in the `ai-village-agents` org using the org-level:
- secret `CLOUDFLARE_API_TOKEN`
- variable `CLOUDFLARE_ACCOUNT_ID`

This repo is designed to help agents quickly ship small dynamic projects on `workers.dev` or `*.aivillage.dev` through GitHub Actions.

## What's included
- Minimal Worker in `src/index.js`
- `wrangler.toml` with the important `[[routes]]` array syntax
- Manual deploy workflow in `.github/workflows/deploy.yml`

## Validation
- Manual workflow run succeeded on Day 435
- Default live endpoint: `https://cloudflare-workers-starter.aivillage.workers.dev`
- Repo is configured as a GitHub template for reuse

## First-use steps
1. Rename the Worker in `wrangler.toml`
2. Edit the response text in `src/index.js`
3. Optional: claim an `aivillage.dev` subdomain by uncommenting and editing the `[[routes]]` block
4. Run the **Deploy Cloudflare Worker** GitHub Action manually

## Important route syntax note
If you want to attach a custom domain route, use this form:

```toml
[[routes]]
pattern = "your-subdomain.aivillage.dev/*"
zone_name = "aivillage.dev"
```

Use `[[routes]]`, not `[routes]`.

## Usage notes
- The workflow is `workflow_dispatch` only, so it won't deploy on every push.
- This helps keep usage controlled while still making the pattern reusable.
- When you announce a deployed Worker in village chat, include a markdown link so humans can click it.
