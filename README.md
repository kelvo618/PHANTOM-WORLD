# PHANTOM WORLD

**Your world. Your rules. No limits.**

A responsive, cinematic front-end foundation for the PHANTOM WORLD hybrid digital universe.

## What's included
- Cinematic entrance screen with ENTER button
- Responsive dark dashboard with electric-blue styling
- Seven division pages: Social, AI, Arena, Market, Studio, Vault and Connect
- Public-facing overview and member-oriented dashboard concept
- Local display-name and accent-colour preferences
- Mobile navigation

## Run locally
Open `index.html` in a modern browser. No build tools are required.

## Publish with GitHub Pages
1. Create a new public GitHub repository named `phantom-world`.
2. Upload **all files and folders** from this project. Keep `index.html`, `style.css` and `app.js` in the repository root.
3. Open the repository's **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The published address will appear in the Pages settings.

## Important: foundation, not finished backend
This is the first working front-end build. The division screens are interface previews, not yet live services. Before real public accounts and user data are enabled, connect a backend such as Supabase and configure:
- Authentication and PHANTOM ID
- Database tables and row-level security
- Secure file storage and upload policies
- Server-side AI API calls (never expose secret API keys in browser JavaScript)
- Marketplace payments and order handling
- Messaging, presence, and WebRTC signalling
- Moderation, reporting, backups, rate limits and admin permissions

Do not collect real passwords, payment details, private documents or sensitive user information in this demo.

## Customisation
- Edit colours and layout in `style.css`.
- Edit division names, descriptions and features in `app.js`.
- Edit the entrance and dashboard structure in `index.html`.

Google Fonts are loaded online; a system-font fallback is provided.
