# BikeFrameCalc

Calculate exact road, gravel, MTB, and hybrid bike frame sizes in cm or inches with dynamic SVG geometry, LeMond saddle height, and brand charts.

**Live Web App:** [https://bikeframecalc.com/](https://bikeframecalc.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://bikeframecalc.com/mcp` (server card: `https://bikeframecalc.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://bikeframecalc.com/
