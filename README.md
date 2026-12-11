# No Shorts 🚫

Chrome extension that removes YouTube Shorts everywhere.

## Features
- Hides Shorts shelves on Home, Search, Channel pages and the sidebar
- Blocks `/shorts/` links before they load, so the video is never downloaded
- Redirects any Shorts page to the YouTube home page
- Works on `www.youtube.com` and `m.youtube.com`
- No tracking, no servers, no data collected

## Install
1. Download or clone this repo.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the project folder.
4. Refresh YouTube.

## How it works
- `rules.json`: a `declarativeNetRequest` rule that redirects Shorts URLs
- `content.css`: hides Shorts elements
- `content.js`: removes leftover Shorts items and handles YouTube's in-page navigation

## License
MIT
