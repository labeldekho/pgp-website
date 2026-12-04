# Publish Button Setup

This sets up the "🌐 Website → Publish now" menu in the Google Sheet so
editors can publish the website from their phone.

## Prerequisites

- The Google Sheet with all content tabs
- Admin access to the GitHub repo (`labeldekho/pgp-website`)
- Admin access to the Sheet's Apps Script project

## Step 1: Create a GitHub token

1. Go to GitHub → Settings → Developer settings → Fine-grained personal access tokens
2. Create a token scoped to the `pgp-website` repo with:
   - **Contents**: Read
   - **Actions**: Write (needed for `repository_dispatch`)
3. Copy the token (starts with `github_pat_...`)

## Step 2: Set up Apps Script

1. Open the content Google Sheet
2. **Extensions → Apps Script**
3. Delete any existing code in `Code.gs`
4. Paste the contents of `publish.js` into `Code.gs`
5. Go to **Project Settings** (gear icon) → **Script Properties**
6. Add two properties:
   - `GITHUB_TOKEN` = the token from Step 1
   - `GITHUB_REPO` = `labeldekho/pgp-website`
7. Save the project
8. Run the `onOpen` function once to authorize (grant permissions when prompted)
9. Reload the Sheet — you should see the **🌐 Website** menu

## Step 3: Test

1. Click **🌐 Website → Publish now**
2. Confirm the success message appears
3. Check GitHub Actions to see the deploy running
4. The site should update within 2–3 minutes

## How it works

```
Editor clicks "Publish now" in Google Sheet
  → Apps Script sends repository_dispatch to GitHub
    → GitHub Actions: fetch content → validate → process photos → build → deploy
      → Site is live in ~2-3 minutes
```

The 6-hour scheduled run acts as a safety net if someone forgets to publish.

## Security

- The GitHub token is stored in Apps Script properties (not visible to editors)
- Editors can trigger a publish but cannot see or change the token
- The token has minimal permissions (read content + trigger Actions)
- Publish requests are logged in a `publish_log` tab in the Sheet

## Transferring to the peddagovindapalli org

When the repo moves to the `peddagovindapalli` org:
1. Create a new token scoped to the new repo
2. Update `GITHUB_REPO` to `peddagovindapalli/pgp-website`
3. Update `GITHUB_TOKEN` with the new token
