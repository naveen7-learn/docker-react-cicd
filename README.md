# Dockerized React 18 + Nginx + GitHub Actions

## Folder Structure

```text
C:\Users\Hp\OneDrive\Documents\docker-react-cicd
|-- .github
|   `-- workflows
|       `-- main.yml
|-- public
|-- src
|   |-- App.jsx
|   |-- main.jsx
|   `-- styles.css
|-- tests
|   `-- config.test.mjs
|-- .dockerignore
|-- .env
|-- .env.example
|-- Dockerfile
|-- index.html
|-- nginx.conf
|-- render.yaml
|-- package.json
|-- vercel.json
`-- vite.config.js
```

## What This Project Includes

- React 18 application using Vite for production builds
- Multi-stage Docker build with Node 20 Alpine and Nginx Alpine
- Nginx production config with gzip, caching, and SPA fallback
- Build-time environment variable injection with `VITE_` variables
- GitHub Actions CI/CD workflow for tests, build, Docker image, GHCR push, and Slack notifications
- Vercel deployment config for SPA hosting
- Render blueprint config for Docker deployment

## Full Commands

### Install dependencies

```bash
npm install
```

### Run locally in development

```bash
npm run dev
```

### Run tests

```bash
npm test
```

### Build React app

```bash
npm run build
```

### Build Docker image

```bash
docker build \
  --build-arg VITE_APP_TITLE="Production React Docker App" \
  --build-arg VITE_API_BASE_URL="https://api.example.com" \
  -t docker-react-cicd:latest \
  .
```

### Run Docker container

```bash
docker run --rm -p 8080:8080 docker-react-cicd:latest
```

Open:

```text
http://localhost:8080
```

## GitHub Actions Secrets And Variables

### Required secrets

- `SLACK_WEBHOOK_URL`
  Slack incoming webhook for success/failure notifications.

### Built-in token

- `GITHUB_TOKEN`
  GitHub automatically provides this token. The workflow uses it to publish images to GHCR from the same repository.

### Optional repository variables

- `VITE_APP_TITLE`
- `VITE_API_BASE_URL`

Set these in GitHub repository variables if you want production-specific values during CI builds.

## Image Tags Produced

- `ghcr.io/<owner>/docker-react-cicd:latest`
- `ghcr.io/<owner>/docker-react-cicd:sha-<shortsha>`

## Deploy To Vercel

This repo includes [vercel.json](vercel.json) so Vercel treats the app as a Vite project, builds to `dist`, and rewrites all SPA routes back to `index.html`.

1. Log in to Vercel.
2. Click `Add New...` → `Project`.
3. Import `naveen7-learn/docker-react-cicd`.
4. Confirm:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add project environment variables:
   - `VITE_APP_TITLE`
   - `VITE_API_BASE_URL`
6. Click `Deploy`.

## Deploy To Render

This repo includes [render.yaml](render.yaml) so Render can create a Docker web service from the existing `Dockerfile`.

1. Log in to Render.
2. Click `New +` → `Blueprint`.
3. Connect GitHub and choose `naveen7-learn/docker-react-cicd`.
4. Render will detect `render.yaml`.
5. Review the service name and env vars.
6. Click `Apply`.

Render will build the Docker image and serve the app through Nginx on port `8080`.

## Step-By-Step Execution Guide

1. Open this folder in VS Code: `C:\Users\Hp\OneDrive\Documents\docker-react-cicd`
2. Run `npm install`
3. Run `npm test`
4. Run `npm run build`
5. Build the Docker image with the command above
6. Run the container on port `8080`
7. Push the project to GitHub
8. Add `SLACK_WEBHOOK_URL` in repository secrets
9. Add optional repository variables for your production environment
10. Push to `main` to trigger the CI/CD workflow
11. Import the GitHub repo into Vercel for frontend hosting
12. Import the GitHub repo into Render for Docker-based hosting

## Best Practices Included

- Small production image based on Alpine runtime
- Multi-stage build to keep final image lean
- Static asset caching for better performance
- SPA-safe routing with `index.html` fallback
- Build-only injection of public environment values
- Container registry publishing only from `main`
- Slack notifications gated to real deployments
