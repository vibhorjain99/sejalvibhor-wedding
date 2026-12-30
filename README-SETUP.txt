=========================================================
  SEJALVIBHOR.IN — QUICK FREE LAUNCH GUIDE (5 MINUTES)
=========================================================

1. DEPLOY FOR FREE ON NETLIFY DROP
   - Go to https://app.netlify.com/drop
   - Sign in with Google or GitHub (Free plan, no credit card needed).
   - Drag and drop the unzipped 'sejalvibhor_site' folder (or this .zip file) directly onto Netlify Drop.
   - Your site goes live instantly on a preview URL!

2. CONNECT YOUR GODADDY DOMAIN (sejalvibhor.in)
   - In Netlify -> Project Settings -> Domain management -> Add custom domain -> type: sejalvibhor.in
   - Netlify will display an A Record IP (usually 75.2.60.5) and a CNAME target (<your-site>.netlify.app).
   - Log into GoDaddy -> My Products -> sejalvibhor.in -> DNS.
   - Delete any existing GoDaddy "Parked" A record.
   - Add A Record:    Name = @    | Value = (IP shown in Netlify)
   - Add CNAME Record: Name = www  | Value = (<your-site>.netlify.app)
   - Wait 10-30 mins. Netlify automatically activates free HTTPS SSL!

3. EDIT ALL WEDDING DETAILS IN ONE FILE
   - Open: assets/site-config.js (using Notepad, TextEdit, or VS Code).
   - Update your wedding date, venue, Google Maps links, coordinator numbers, and Google Photos album URL.
   - Re-drag the folder onto Netlify Deploys tab to update instantly!

4. OPTIONAL UPGRADES
   - Add real background music: Place any MP3 file at assets/music.mp3
   - Make Sejal's favorite template the homepage: Open _redirects and uncomment the line for template 1, 2, or 3.
   - View RSVP responses: In Netlify Dashboard -> Forms -> 'wedding-rsvp' (free up to 100/month), OR paste a free Tally.so/Google Form link into externalRsvpEmbedUrl inside assets/site-config.js.
