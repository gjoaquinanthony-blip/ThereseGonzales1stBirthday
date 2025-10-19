Therese — Full end-to-end setup (GitHub Pages -> site -> Google Sheet)

What this package includes:
- index.html
- style.css
- app.js
- config.js (pre-filled with your Apps Script Web App URL)
- gas_code.txt (Google Apps Script already set to your Sheet ID)
- .github/workflows/deploy.yml (GitHub Actions workflow to auto-deploy on push to main)
- README with exact steps (this file)

GOAL: after you push this repo to GitHub (main branch), GitHub Actions will publish the static site to GitHub Pages.
Visitors can submit RSVPs which POST to your Apps Script Web App and write rows into your Google Sheet.

--- STEP A: Verify Apps Script deployment (important)
1. Open the Apps Script project you created (Extensions → Apps Script in your Sheet).
2. Replace the script contents with the contents of gas_code.txt if not already.
3. Deploy -> Manage deployments -> Edit your Web app deployment and make sure:
   - Execute as: Me
   - Who has access: Anyone (or Anyone, even anonymous)
4. Click Redeploy and copy the new Web App URL (if URL changed).
5. Update config.js if you get a new URL.

--- STEP B: Push this repo to GitHub
1. Create a new GitHub repository (example: therese-rsvp).
2. Clone it locally:
   git clone https://github.com/yourusername/therese-rsvp.git
3. Copy all files from this package into the cloned repo folder.
4. Commit & push:
   git add .
   git commit -m "Initial site for Therese RSVP"
   git push origin main

--- STEP C: Enable GitHub Pages (automatic via Actions)
- The included GitHub Actions workflow will build and deploy the site to GitHub Pages on every push to main.
- After pushing, go to the repository → Actions to watch the deployment.
- Once deployed, go to the repository → Settings → Pages to see the site URL (usually https://yourusername.github.io/therese-rsvp/).

--- STEP D: Quick local test (optional)
- Open index.html locally (double-click). If your Apps Script access is set to "Anyone, even anonymous" the site will POST successfully from local files too.
- If you see a browser CORS or network error when testing locally, upload to GitHub Pages or Netlify (recommended).

--- STEP E: Test POST & GET
A) Manual GET test: open in browser
   https://script.google.com/macros/s/AKfycbziXFAb3kntKY4wV9UXG1l3Dw13lVx0K7CrAUjwqSI7btE3N7vJEsXcZgbbNpGbLjVzJw/exec?action=get
   Should return JSON array (existing rows).

B) Manual POST test (curl):
   curl -X POST 'https://script.google.com/macros/s/AKfycbziXFAb3kntKY4wV9UXG1l3Dw13lVx0K7CrAUjwqSI7btE3N7vJEsXcZgbbNpGbLjVzJw/exec' -H "Content-Type: application/json" -d '{"name":"Test","attend":"Yes","guests":1,"message":"hello"}'
   Expected response: {"status":"ok"} and a new row in the Google Sheet.

--- TROUBLESHOOTING
- If POST fails with a permission error: redeploy Apps Script with 'Execute as: Me' and 'Who has access: Anyone, even anonymous'.
- If your sheet rows aren't visible on GET: ensure the sheet/tab name at the bottom is exactly 'RSVP' (case-sensitive) or change SHEET_NAME in the Apps Script.
- Check Apps Script Editor -> Executions to inspect errors and stack traces.

--- WANT ME TO FINISH THIS FOR YOU?
I cannot access your GitHub or Google account directly. But I can:
1) Prepare this repository (done) and give you the ZIP (below).  
2) If you paste me the GitHub repo URL (or give me a GitHub OAuth token — not recommended), I can provide exact commands to push.  
3) I can also walk you step-by-step through pushing and verifying (I will give copy/paste commands and exact clicks).

Enjoy — when you're ready, push the repo and let me know if you want me to walk through the first push + check Actions logs.
