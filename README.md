# Google Minus AI

Chrome extension that gives you Google search without AI Overviews or AI Mode.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

## Behavior

- Opens ordinary searches in Google's Web results (`udm=14`), which have no AI Overview.
- Redirects AI Mode addresses (`udm=50` and `google.com/ai`) to the same Web results.
- Leaves your search words and the Images, News, Videos, and other tabs unchanged.
- Click the toolbar icon to switch it off or on.
- Collects and stores no data. Chrome rewrites the address using `rules.json`.

Web results also omit most rich cards, such as maps and weather. Switch the extension off to get them back.
To cover another Google country domain, add it to `host_permissions` in `manifest.json`.
