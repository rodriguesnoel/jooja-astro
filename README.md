# jooja! Advertising Website

The official website for [jooja!](https://jooja.com), a Singapore-based multi-disciplinary storytelling studio specialising in video marketing, copywriting, and web development. 

Built with [Astro](https://astro.build) for blazing-fast performance, AI-readiness, and a seamless content workflow.

## Tech Stack

- **Framework:** Astro
- **Starter:** Galley (Astro Blog Starter)
- **CMS:** Pages CMS (Headless CMS via GitHub)
- **Hosting:** Hostinger
- **Styling:** Custom CSS with Dark/Light mode support

## Key Features

- **AI-Ready:** Includes `llms.txt`, structured data (JSON-LD), and clean Markdown outputs for AI crawlers.
- **GEO Optimised:** Content structured for Generative Engine Optimization (Challenge > Solution > Results).
- **Responsive:** Mobile-first design with custom overlays and typography.
- **Performance:** Static HTML generation for maximum speed and security.

## Local Development

Requires Node.js.

\`\`\`bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
\`\`\`

## Content Management

Content is managed via Markdown files in \`src/content/\` and configuration files in \`src/data/\`. 

- **Blog/Work:** \`src/content/blog/\`
- **Custom Pages:** \`src/pages/\`
- **Site Data:** \`src/data/site.json\` and \`src/data/navigation.json\`

## Deployment

The site is deployed to Hostinger. 
1. Push content changes to the \`main\` branch on GitHub (via Pages CMS or Git).
2. Build locally (\`npm run build\`).
3. Zip the \`dist/\` folder and upload to Hostinger's \`public_html\` directory.

## License

Proprietary. © jooja! Advertising.
