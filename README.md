# Tic-Tac-Toe — Human vs Machine

A clean, no-login, free-to-play Tic-Tac-Toe game with smart CPU opponent.

## File Structure

```
tictactoe/
├── index.html        ← Main HTML (entry point)
├── css/
│   └── style.css     ← All styles & animations
├── js/
│   └── game.js       ← Game logic (translated from your C code)
└── README.md
```

## Features
- Two difficulty levels: Standard & God Mode
- Score tracker (saves in browser via localStorage)
- Mobile friendly
- No login, no account, no backend needed
- Animated result screen
- CPU uses smart strategy: win → block → center → corners → fallback

## How to Deploy FREE

### Option A — GitHub Pages (Recommended)
1. Create a free account at https://github.com
2. Click "New Repository" → name it `tictactoe` → Public
3. Upload all files keeping the same folder structure
4. Go to Settings → Pages → Source: main branch → Save
5. Your game is live at: `https://YOUR_USERNAME.github.io/tictactoe`

### Option B — Netlify (Even Easier)
1. Go to https://netlify.com → Sign up free
2. Drag and drop the entire `tictactoe` folder onto the Netlify dashboard
3. Done! You get a live URL instantly like `https://random-name.netlify.app`
4. You can add a custom domain from Netlify settings

### Option C — Vercel
1. Go to https://vercel.com → Sign up free
2. Connect your GitHub repo OR drag-drop the folder
3. Deploy → live in 30 seconds

## Adding a Custom Domain
After deploying to Netlify or GitHub Pages:
1. Buy a domain from Namecheap (~₹500-800/year) or GoDaddy
2. In Netlify/GitHub Pages settings → "Custom Domain" → add your domain
3. Update DNS records at your domain registrar (they give you instructions)

## Google AdSense (When Ready)
Once you have traffic (500+ visitors/month):
1. Apply at https://adsense.google.com
2. Add the AdSense script to `index.html` inside `<head>`
3. Place ad units between game sessions for best UX

## Bug Fixed from Original C Code
The original `check_win()` had a typo: `board[2][1]` in the column check
should be `board[2][i]`. Fixed in this JavaScript version.
