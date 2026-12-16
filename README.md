# কিস্তিমাত বাংলা চেস (Kistimat Bangla Chess)

কিস্তিমাত বাংলা চেস গেমের স্থায়ী অফিসিয়াল ওয়েবসাইট — Dhaka X Chess Club-এর উদ্যোগ।
Live: https://ashaduzzaman-ahad-edits.github.io/kistimat-bangla-chess/
গেম খেলো: https://kistimat.pages.dev/

## কী আছে
- `index.html` — হোমপেজ (hero, বট পরিচিতি, লঞ্চ ভিডিও, সর্বশেষ Reel, সিরিজ teaser)
- `reels.html` — সব gameplay Reel
- `series.html` — সিরিজ বিভাগ: "বট সিঁড়ি (Bot Ladder)" ৪ পর্ব + "অনন্যা, তানহা আর আমি" ৩০ পর্ব, সব পর্ব playable (2026-12-16 যোগ)
- `watch/*.html` — প্রতিটা ভিডিওর নিজস্ব SEO পেজ (VideoObject schema সহ), মোট ৪২টা
- `videos/` — Reel/launch ভিডিও, `videos/series/` — সিরিজ পর্ব, `videos/bot-ladder/` — বট সিঁড়ি পর্ব (সব 720×1280, crf 28 web copy)
- `posters/` — Reel poster, `assets/posters/` — সিরিজ poster, `assets/` — logo
- `sitemap.xml`, `robots.txt` — SEO

## নতুন ভিডিও যোগ করার নিয়ম
1. ভিডিও `videos/`-এ রাখো (নাম ছোট হাতের, যেমন `reel-11-tanha.mp4`; 10 MB-এর নিচে রাখো, দরকারে ffmpeg দিয়ে compress করো)।
2. Poster বানাও: `ffmpeg -ss 1 -i videos/<name>.mp4 -frames:v 1 -vf scale=540:960 -q:v 4 posters/<name>.jpg`
3. `watch/`-এর যেকোনো একটা পেজ copy করে নতুন পেজ বানাও — title, description, video/poster path, canonical, schema বদলে দাও।
4. `reels.html`-এ (সিরিজ হলে `series.html`-এ) নতুন card যোগ করো।
5. `sitemap.xml`-এ নতুন পেজের URL যোগ করো।
6. Commit + push করলেই GitHub Pages নিজে থেকে live হয়ে যাবে।

## অধিকার
© 2026 Dhaka X Chess Club. All rights reserved. ভিডিও ও ছবি অনুমতি ছাড়া ব্যবহার করা যাবে না।
