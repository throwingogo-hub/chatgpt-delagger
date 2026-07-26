# Chrome Web Store submission kit

This file contains copy-and-paste material for the Chrome Web Store Developer Dashboard. It reflects GPT Delagger v1.6.1. Recheck every answer against the submitted ZIP before publishing.

## Store listing

**Name**

GPT Delagger

**Summary**

Reduce rendering work in long ChatGPT chats by hiding old messages and heavy tool embeds, all locally and reversibly.

**Category**

Productivity

**Language**

English

**Detailed description**

Long ChatGPT conversations can leave hundreds of messages, code blocks, tool cards, connector apps, and loading frames mounted in one browser tab. GPT Delagger reduces the part of that page the browser needs to lay out and paint while leaving the conversation intact.

Use one compact control panel to:

- keep only a chosen number of recent turns visible, then reveal older batches on demand;
- hide known MCP apps, connector cards, tool-run UI, failure fallbacks, and image-generation loading frames;
- optionally keep the newest tool embed visible;
- apply lightweight rendering to off-screen messages;
- remove transitions or backdrop blur; and
- point at stubborn UI with Zap mode and save a reversible custom hide rule.

Everything is local and reversible. Hidden turns and embeds remain in the page's DOM, where ChatGPT still owns them. The extension does not delete messages or modify the conversation stored by ChatGPT.

Privacy is part of the design: no analytics, telemetry, ads, network requests, remote code, or third-party dependencies. GPT Delagger requests only Chrome's storage permission and runs only on ChatGPT.

Important limits: this extension targets browser layout and paint work. Hidden content still occupies memory and ChatGPT still reconciles it. Results vary by conversation and hardware, and starting a new chat remains the strongest reset for an extremely large thread.

GPT Delagger is an independent, unofficial project and is not affiliated with or endorsed by OpenAI.

**Website URL**

https://throwingogo-hub.github.io/chatgpt-delagger/

**Support URL**

https://github.com/throwingogo-hub/chatgpt-delagger/issues

**Privacy policy URL**

https://throwingogo-hub.github.io/chatgpt-delagger/privacy.html

## Single purpose

GPT Delagger's single purpose is to reduce browser rendering work in long ChatGPT conversations by locally and reversibly hiding user-selected older turns and heavy tool interface elements.

All features serve that narrow purpose: trimming controls how much conversation UI is rendered; embed blocking targets heavy tool UI; lightweight rendering skips off-screen layout and paint; transition and blur controls remove optional rendering effects; and Zap mode lets the user hide an interface element the conservative detector missed.

## Permission justifications

### `storage`

Stores and optionally syncs the user's feature toggles, chosen recent-turn count, and user-authored custom hide selectors through Chrome. It does not store prompts, responses, account information, URLs, or conversation content.

### Host access: `https://chatgpt.com/*`

Required to inject the local content script into ChatGPT, identify conversation turns and tool interface elements, and apply the user-selected rendering changes. The extension cannot provide its core feature without access to the page it modifies.

### Host access: `https://chat.openai.com/*`

Retained only for compatibility with ChatGPT's legacy hostname. The same local content script and feature boundaries apply. No other host is requested.

### Remote code

No. All executable code is included in the submitted package. The extension loads no remote scripts, WebAssembly, or externally hosted dependencies.

## Privacy practices answers

Use these answers only if they still match the uploaded build.

- **Does the extension collect or transmit user data?** No data is sent to the developer or third parties. The extension processes ChatGPT page structure and website content transiently and locally to provide its feature.
- **Website content:** Accessed locally to identify old turns and tool UI. Not recorded, retained, transmitted, sold, or shared.
- **Web history:** Not collected. The extension is restricted to ChatGPT and does not build or store a browsing history.
- **User activity:** Not collected for analytics, advertising, profiling, or tracking. UI interactions only update the user's local extension settings.
- **Authentication, personal communications, personally identifiable information, financial, health, location, and payment data:** Not collected.
- **Data sale or transfer:** None.
- **Advertising:** None.
- **Human access:** None; the developer receives no user data.
- **Limited Use certification:** The use of page information is limited to providing the disclosed single purpose and is not used or transferred for unrelated purposes.

The extension does process page content locally, so do not replace this disclosure with a blanket claim that it never accesses website content.

## Graphic assets

All files are PNGs with solid backgrounds and square corners.

| Dashboard field | File | Dimensions |
| --- | --- | ---: |
| Store icon | `../icons/icon128.png` | 128×128 |
| Screenshot 1 | `assets/screenshot-1-controls.png` | 1280×800 |
| Screenshot 2 | `assets/screenshot-2-trimming.png` | 1280×800 |
| Screenshot 3 | `assets/screenshot-3-privacy.png` | 1280×800 |
| Small promo tile | `assets/small-promo-tile.png` | 440×280 |
| Marquee promo tile | `assets/marquee-promo-tile.png` | 1400×560 |

The screenshots are branded explanatory compositions built around the actual v1.6.1 control panel and the repository's live offline fixture. Screenshot 2 uses synthetic fixture text, not a real conversation.

## Submission checklist

- Upload the ZIP produced by the matching release tag, not the source repository archive.
- Verify the tag equals `v` plus `manifest.json`'s version.
- Upload at least one current 1280×800 screenshot and the 440×280 promo tile.
- Enter the website, support, and privacy policy URLs above.
- Complete the privacy-practices fields consistently with this file and `PRIVACY.md`.
- Confirm private vulnerability reporting is enabled before linking it as the sensitive-report channel.
- Test installation and every toggle in a fresh Chrome profile.
- Do not claim a Web Store listing is live until Google has published it.
