# Privacy

> How covalentnpu.com logs visits: what is recorded and why, with no third-party trackers and nothing sold or shared with advertisers.

Source: https://covalentnpu.com/privacy.html  
Publisher: Covalent (covalentnpu.com)

This site keeps a simple visit log so Covalent can see which pages are read and stop automated copying. Nothing is sold or shared with advertisers, and there are no third-party trackers.

## What is logged

- For each request: time, IP address, the page asked for, the referring page, browser, device type and language, campaign tags in the link, and the approximate place and network that the IP address points to. Technical details of the connection are kept too (which browser headers were sent, the connection's encryption settings, response time to the nearest network edge); these are used to tell browsers from automated tools.
- One first-party cookie (cv_vid) with a random id, so a return visit counts once. If you opened a link with a code in it, a second cookie (cv_ref) keeps that code. The browser's own storage keeps a visit count and the date of the first visit.
- While a page is open: how long it is on screen and when the tab is left or idle, how far it is scrolled and whether it is scrolled back, which sections are in view and for how long, where the pointer moves and clicks (recorded only as cells of a coarse grid laid over the page), and which links and files are opened.
- Actions on the page: whether text is selected or copied (the length and the section, never the text), whether the page is printed, saved or searched with the browser's find shortcut (the fact only, never the search words), right-clicks, and window resizing. Nothing typed is ever recorded.
- Film: whether the overview film is played, paused, skipped through, muted or finished, and how far it was watched.
- Device settings the browser reports: screen and window size, languages, time zone, platform, dark mode and other display preferences, connection type, rounded memory and processor count, whether cookies are on, whether Do Not Track or Global Privacy Control is set, whether an ad blocker is active, and whether the browser says it is being driven by automation software.
- Quality: how fast the page loaded on your device and any script error it hit.

From these the site works out summaries such as time per section, an overall interest score for a visit, and a score for how likely a visitor is an automated tool. No fingerprinting techniques (canvas, audio, fonts) are used, and no visitor is looked up in outside databases.

Each page also carries one hidden link that people cannot see or reach. Automated tools that follow it are marked as crawlers.

## Why

To count visits, learn which material is useful, and detect and block scraping.

## How long

Records are deleted after 180 days. They are stored with Cloudflare, which runs the site's network edge.

## Choices

Blocking cookies or JavaScript stops the cookie and the on-page measures; basic request logs still happen, as on any web server. To ask what is held about your IP address, or to have it deleted, write to the contact address in the footer.
