YOKOHAMA AUTOMOTIVE VEHICLE LISTING EXTRACTOR — FREE STARTER

FILES
- index.html: website interface
- worker/index.js: basic extraction backend
- README.md: overview
- SETUP.md: setup instructions

GITHUB PAGES
1. Create a public GitHub repository.
2. Upload index.html, README.md, SETUP.md, and the worker folder.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for the Pages URL to appear.

CLOUDFLARE WORKER
1. Create a free Cloudflare account and open Workers & Pages.
2. Create a Worker and choose Edit code.
3. Replace the sample code with worker/index.js and deploy.
4. Copy the Worker URL.

CONNECT FRONTEND TO WORKER
Open the GitHub Pages website in your browser. Press F12, open Console, and run:
localStorage.setItem("workerUrl","https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev")
Replace the example URL with your actual Worker URL, then refresh.

LIMITATIONS
This starter reads public HTML only. It does not run page JavaScript, bypass CAPTCHAs, logins, bot protection, or download full-size image files. Some marketplaces will not allow automated extraction. Confirm all details and image rights before reuse. The Save photo links button saves a text list of image URLs, not a ZIP of images.
