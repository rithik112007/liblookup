# LibLookup - Library Book Lookup (Progressive Web App)
HTML + CSS + vanilla JavaScript, Web App Manifest, Service Worker. No build step.

## Run in VS Code
1. Unzip, open folder in VS Code.
2. Install the "Live Server" extension -> right-click index.html -> Open with Live Server.
   (or: `python -m http.server 5500` / `npx serve .`)
3. Open http://localhost:5500 in Chrome or Edge.

## Open on a mobile phone
Deploy to GitHub Pages (HTTPS), open the link on the phone:
- Android Chrome: menu -> Install app / Add to Home screen
- iPhone Safari: Share -> Add to Home Screen

## Upload to GitHub
```
git init
git add .
git commit -m "LibLookup PWA"
git branch -M main
git remote add origin https://github.com/<username>/liblookup-pwa.git
git push -u origin main
```
Repo -> Settings -> Pages -> Source: Deploy from branch -> main / (root) -> Save.
Link: https://<username>.github.io/liblookup-pwa/

## Test PWA
Chrome DevTools -> Application (Manifest, Service Workers) -> tick "Offline" and reload; run Lighthouse.
Edit `books.json` to change the catalogue (bump CACHE name in sw.js after changing static files).
