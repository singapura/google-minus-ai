# Google Minus AI

Chrome extension that gives you Google search without AI Overviews or AI Mode.

## Install

Requires Chrome on a desktop computer. Chrome on phones does not support extensions.

1. Download or clone this repository into a folder you will keep. Chrome loads the extension from there, so deleting the folder removes it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.

## Update

1. Run `git pull`, or replace the folder with a new download.
2. Click the reload icon on the extension's card in `chrome://extensions`.

## What it does

- Opens ordinary searches in Google's Web results: plain links, no AI Overview. This works from the address bar and from Google's own search box.
- Redirects AI Mode addresses (`udm=50` and `google.com/ai`) to the same Web results.
- Leaves your search words and the Images, News, Videos, and other tabs unchanged.
- Switches off or on when you click the toolbar icon. The badge shows "OFF" while it is off.
- Collects and stores no data.

## How it works

Google picks the type of results page from the `udm` parameter in the address. `udm=14` is the Web tab.
The extension adds that parameter before the request leaves the browser:

    https://www.google.com/search?q=cats
    https://www.google.com/search?q=cats&udm=14

The rules are in `rules.json`, and Chrome applies them itself. No script runs on Google's pages.
`background.js` only handles the on/off switch.

### Why not add "-ai" to the search?

Version 1 did that. `-ai` tells Google to exclude results that contain the word "AI", so a search for
"EU AI Act" hides the pages you want. Any effect on the AI Overview is a side effect.

## Limitations

- **Fewer rich cards.** Web results omit most boxes, such as maps and weather. Switch the extension off when you need them.
- **Tested against a stand-in server, not the live Google site.** The redirects were checked in Chromium with simulated Google addresses.
- **AI Mode may still open from a results page.** If Google switches tabs without loading a new page, the rules do not apply.
- **Google still uses machine learning to rank results.** The extension removes AI-written answers, not the ranking.
- **It depends on Google.** If Google changes or drops `udm=14`, the extension stops working.

## Add a country domain

The extension covers google.com and about 50 country domains. To add another, add it to `host_permissions`
in `manifest.json`, then reload the extension.
