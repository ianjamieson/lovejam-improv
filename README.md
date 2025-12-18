# Chord Improv - Slidev Presentation

A Slidev presentation for displaying chord progressions during jam sessions. Controlled remotely from your phone and displayed on a large TV screen.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. The presentation will be available at `http://localhost:3030`

## Remote Control

1. When you run `npm run dev`, Slidev will display a URL for remote control
2. Open that URL on your phone's browser
3. Use your phone to navigate through slides while they display on the TV

## Features

- Large, high-contrast chord text (96px) for easy viewing from a distance
- Dark background with white text for maximum contrast
- Logo placeholder in bottom-right corner (replace `public/logo.png` with your logo)
- 10 common jam chord progressions

## Replacing the Logo

Replace `public/logo.png` with your actual logo file. Supported formats: SVG, PNG, JPG. The logo will automatically appear on all slides.

## Building for Production

```bash
npm run build
```

The built presentation will be in `dist/`.

## Deployment to Cloudflare Pages

This project is configured for deployment to Cloudflare Pages. You can deploy in two ways:

### Option 1: Git Integration (Recommended)

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → Pages
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `20` (or use the `.nvmrc` file)
6. Click "Save and Deploy"

### Option 2: Wrangler CLI

1. Install Wrangler CLI:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Deploy:
```bash
wrangler pages deploy dist
```

The `wrangler.toml` file is already configured for this project.

