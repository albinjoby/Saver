# Saver Chrome Extension

Saver is a simple Chrome extension that lets you save and manage links from your browser tabs. You can save the current tab, all tabs in the window, or manually enter a link. All saved links are stored locally and can be opened with a single click.

## Features

- Save the current tab's URL
- Save all tabs in the current window
- Add a link manually by typing and pressing Enter
- View and open saved links
- Delete all saved links
- Input field is auto-focused when the extension opens

## Installation

1. Clone or download this repository.
2. Go to `chrome://extensions/` in your browser.
3. Enable "Developer mode" (top right).
4. Click "Load unpacked" and select the project folder.

## Usage

- Click the extension icon to open the popup.
- Type a link in the input and press Enter to save it.
- Click "Save Tab" to save the current tab's URL.
- Click "Add All Tabs" to save all open tabs in the current window.
- Click any saved link to open it in a new tab.
- Click "Delete" to clear all saved links.

## Permissions

- `tabs`: To access tab information.
- `host_permissions` (`<all_urls>`): To access URLs of all tabs.

## File Structure

- `index.html`: Popup UI
- `index.js`: Extension logic
- `index.css`: Styles
- `manifest.json`: Extension manifest
- `icon.png`: Extension icon

## License

MIT
