# Google Minus AI

Chrome extension that adds ` -ai` to every Google search.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

## Behavior

- Works from the address bar and from Google's own search box.
- Skips searches that already contain `-ai`, and Google's AI Mode tab (`udm=50`).
- Click the toolbar icon to switch it off or on.
- Collects and stores no data. Chrome rewrites the address using `rules.json`.

`-ai` excludes results that contain the word "AI". Switch the extension off when searching for AI topics.
To cover another Google country domain, add it to `host_permissions` in `manifest.json`.
