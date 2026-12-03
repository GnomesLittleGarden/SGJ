WHERE TO EDIT WHAT

js/config.js      Channel link, playlist link, email signup link, Google Analytics ID, draft banner on/off
data/entries.js   Journal entries (use admin.html instead of editing by hand)
data/content.js   Plants, setup list, costs table, mistakes
css/style.css     Colors and look (colors are at the top)
js/app.js         The engine that draws pages. Normally leave alone.
*.html            One file per page. Titles and descriptions are at the top of each.

POSTING AN UPDATE
1. Open admin.html on your live site (or from the folder)
2. Fill the form, Save, then Download entries.js
3. Put that file in the data folder, replacing the old one
4. Upload the whole folder to Netlify again

BEFORE YOU PROMOTE THE SITE
- Replace YOUR-SITE.netlify.app in robots.txt and sitemap.xml with your real address
- Paste your Google Analytics ID into js/config.js
- Fill in costs and mistakes in data/content.js, then set draft:false in js/config.js
