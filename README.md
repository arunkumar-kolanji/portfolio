# Arun Kumar K — Portfolio (HTML · CSS · JavaScript)

Live: **https://arunkumar-kolanji.online**

Plain HTML, CSS and JavaScript. No frameworks, no npm, no build step.

## Structure

```
portfolio/
├── index.html            all content + SEO (meta, Open Graph, JSON-LD)
├── assets/
│   ├── img/              portrait, poster, project previews, favicon/icons, og-image
│   ├── videos/           character.mp4 / character.webm
│   ├── css/style.css     all styles
│   ├── js/script.js      all interactions, gesture timings, orbit icons
│   ├── css/robot.css     robot companion styles (isolated)
│   ├── js/robot.js       robot companion (remove both files + their tags in index.html to uninstall)
│   └── resume/           Arun_Kumar_Resume.pdf
├── robots.txt  sitemap.xml  site.webmanifest   (SEO / PWA, must stay at root)
└── _headers  netlify.toml                      (hosting cache headers)
```

## Run locally

```bash
node .claude/serve.mjs     # http://localhost:8080 (supports video seeking)
```

## Deploy

Publish the project root. Netlify uses `netlify.toml`; on Cloudflare Pages set no build command and output directory `/`.
