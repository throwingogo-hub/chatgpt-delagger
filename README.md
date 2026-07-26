<div align="center">
  <img src="icons/icon128.png" alt="GPT Delagger lightning bolt icon" width="104">
  <h1>GPT Delagger</h1>
  <p><strong>Make long ChatGPT conversations feel light again.</strong></p>
  <p>
    A tiny, privacy-first Chrome extension that trims rendering work from long chats<br>
    and hides heavy MCP, connector, and tool-call embeds.
  </p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f0a93c" alt="MIT License"></a>
    <img src="https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome Manifest V3">
    <img src="https://img.shields.io/badge/dependencies-0-2ea44f" alt="Zero dependencies">
  </p>
  <p>
    <a href="https://throwingogo-hub.github.io/chatgpt-delagger/">Website</a> ·
    <a href="#install-from-github-manual">Install</a> ·
    <a href="#what-it-does">Features</a> ·
    <a href="#privacy-by-design">Privacy</a> ·
    <a href="#development">Contribute</a>
  </p>
</div>

![GPT Delagger — long ChatGPT threads without the drag, with the extension control panel](docs/images/hero.png)

<p align="center">
  <a href="https://throwingogo-hub.github.io/chatgpt-delagger/"><strong>See how it works →</strong></a>
</p>

> [!IMPORTANT]
> GPT Delagger is an independent, unofficial project. It is not affiliated with or endorsed by OpenAI.

## Why GPT Delagger?

Long ChatGPT threads can become expensive to lay out and repaint. Tool calls can add animated frames, sandboxed apps, status cards, and other UI that stays mounted after you are done with it. GPT Delagger reduces that browser-side work without changing or deleting the conversation stored by ChatGPT.

| | Feature | What it changes |
| --- | --- | --- |
| ⚡ | **Lightweight rendering** | Uses `content-visibility: auto` so off-screen messages skip layout and paint work. |
| ✂️ | **Reversible chat trimming** | Hides old turns so the browser skips their layout and paint, and reveals them on demand. Keep anywhere from 0 to 100 recent turns visible. |
| 🧩 | **Heavy embed blocking** | Hides MCP apps, connector cards, tool-run UI, failure fallbacks, and image-generation loading frames. |
| 📌 | **Keep newest embed** | Optional: only the latest tool embed stays visible; when a newer one streams in, they swap before paint. |
| 🎯 | **Zap mode** | Point at stubborn UI, widen or narrow the selection, and save a reversible custom hide rule. |
| 🏎️ | **Instant UI** | Removes transitions and smooth scrolling that can make overloaded pages feel slower. |
| 🪶 | **Optional blur removal** | Disables expensive backdrop blur on weaker GPUs. |

Every optimization can be switched off instantly. Nothing is removed from the page: hidden turns and embeds stay in the DOM and are revealed by dropping an attribute. GPT Delagger does not delete server-side messages.

> [!IMPORTANT]
> Up to v1.5.1 the trimmer physically detached old turns from the DOM. ChatGPT is React, and React keeps references to the nodes it rendered — so detaching them could make React throw while reconciling, tearing down the tree and leaving a page that still looked fine but ignored clicks. Since v1.6.0 nothing is detached. See the [changelog](CHANGELOG.md#160---2026-07-17).

### What the default settings change

On the included 141-turn offline fixture, GPT Delagger's default settings take 693 of 835 thread elements out of the browser's layout and paint work, leaving 142 rendered.

| State | Turns rendered | Elements rendered |
| --- | ---: | ---: |
| GPT Delagger off | 141 | 831 |
| Default settings | 26 | 142 |

That is 111 old turns plus the tool embeds hidden — about **83% fewer elements** for the browser to lay out and paint. All of them remain in the DOM, where React still owns them and pays its own reconciliation cost, exactly as it does without the extension.

> [!NOTE]
> Measured with `test/mock.html` on v1.6.0, counting elements inside a hidden subtree. This fixture demonstrates how much the browser stops rendering; it is not an FPS or latency claim, and hidden elements still occupy memory.

## Install from GitHub (manual)

> [!NOTE]
> A Chrome Web Store listing is being prepared but is not published yet. Until it is live, installation requires Chrome or Edge's Developer mode. This manual route is intended for people who are comfortable loading an unpacked extension.

### From a GitHub release

1. Download the latest `gpt-delagger-v*.zip` from [Releases](https://github.com/throwingogo-hub/chatgpt-delagger/releases/latest). You can compare it with the accompanying `.sha256` file.
2. Extract the ZIP to a permanent folder.
3. Open `chrome://extensions` (or `edge://extensions`).
4. Enable **Developer mode**.
5. Choose **Load unpacked** and select the extracted folder.
6. Pin the ⚡ icon and open its control panel from a ChatGPT conversation.

### From source

```bash
git clone https://github.com/throwingogo-hub/chatgpt-delagger.git
```

Then load the cloned folder with the same **Load unpacked** flow above.

When updating an unpacked installation, pull or replace the files, click **Reload** on `chrome://extensions`, and reload open ChatGPT tabs. Popup setting changes apply live after the content script is active.

## What it does

### Trim long chats

Choose how many recent turns stay visible. Older turns are hidden before paint, so the browser skips their layout and paint while they stay in the page. **Show more**, **Show all**, or disabling trimming reveals them again. A value of `0` hides every turn until you reveal some.

### Block heavy embeds

The blocker targets known tool UI rather than hiding arbitrary prose. It handles native connector headers, sandboxed app iframes, tool-role messages, compact run-status cards, connector failure UI, separators, and large image-generation loading frames. Completed images and ordinary answers are preserved.

With **Keep newest embed** on, the most recent tool embed stays on screen while everything older is hidden. When a newer embed streams in, the two swap in the same before-paint pass, so you always see the tool call that is currently relevant without paying to render the rest.

### Zap anything the heuristic misses

Open the popup and choose **Pick an element to hide**:

- Hover an element to preview the selection.
- Press <kbd>↑</kbd> to widen the selection or <kbd>↓</kbd> to narrow it.
- Click to save the generated selector.
- Press <kbd>Esc</kbd> to cancel.

Saved selectors appear under **Custom hide rules**. Delete a line to restore its matches. The generator refuses selectors that would hide too much of the page.

## Privacy by design

GPT Delagger has no analytics, no network requests, no remote code, and no external dependencies.

| Access | Why it is needed |
| --- | --- |
| `storage` | Syncs your toggles, trim count, and custom hide rules through Chrome. |
| `chatgpt.com` / `chat.openai.com` | Runs the local content script only on ChatGPT pages. |

Your conversations never leave the browser through this extension. See [SECURITY.md](SECURITY.md) for vulnerability reporting.

## Honest expectations

This extension targets browser rendering cost: scrolling, repainting, hover effects, and how much of the page must be laid out and painted. Hidden turns stay in the DOM, so they still cost memory and React still reconciles them. Typing may also improve, but ChatGPT's own React state updates still contribute to input latency. For extremely large conversations, a fresh chat remains the most effective reset.

ChatGPT's markup changes regularly. GPT Delagger uses conservative heuristics and regression fixtures, but a site update can temporarily break a detector. If that happens, use Zap mode and [open a bug report](https://github.com/throwingogo-hub/chatgpt-delagger/issues/new?template=bug_report.yml).

## Development

There is no build step and no package install.

```bash
node test/logic-smoke.mjs
```

For an offline visual fixture, open `test/mock.html` in a browser. It creates a large fake conversation with tool cards and exposes `window.__gptdelag` for manual checks.

```text
manifest.json        Chrome Manifest V3 configuration
content.js           Rendering, trimming, blocker, and Zap-mode engine
popup/               Extension control panel
icons/               Extension icons
test/mock.html       Offline long-chat fixture
test/logic-smoke.mjs Zero-dependency regression checks
```

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), especially if you can provide a minimal DOM fixture for a ChatGPT markup change.

Release tags are packaged automatically. CI runs the zero-dependency smoke suite and checks that the published ZIP contains only the extension runtime files.

## Support the project

If GPT Delagger makes a long conversation usable again, please [**star the repository**](https://github.com/throwingogo-hub/chatgpt-delagger). Stars help other people find it. Bug reports, detector fixtures, and small focused pull requests are equally valuable.

## License

[MIT](LICENSE) © 2026 GPT Delagger contributors.
