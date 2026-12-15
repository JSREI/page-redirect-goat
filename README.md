<div align="center">

# Page Redirect Goat

**A practice range for identifying and deobfuscating page-redirect techniques.**

[English](README.md) · [简体中文](README.zh-CN.md)

[![Stars](https://img.shields.io/github/stars/JSREI/page-redirect-goat?style=social)](https://github.com/JSREI/page-redirect-goat)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Online Demo](https://img.shields.io/badge/online-jsrei.github.io-1a73e8.svg)](https://jsrei.github.io/page-redirect-goat/)

[Online Demo](https://jsrei.github.io/page-redirect-goat/) · [Report an Issue](https://github.com/JSREI/page-redirect-goat/issues) · [Contribute](CONTRIBUTING.md)

</div>

## What is this?

Page redirects are common in real-world web apps — sometimes to protect resources, sometimes to hide or obfuscate the flow of a crawler. This project provides **working examples of many different redirect techniques** so developers and security researchers can practise:

- spotting a redirect that is not obvious from the page
- tracing *where* in the code the navigation is triggered
- telling real redirects apart from dead code (false positives)

Every case lands on a shared [redirect-success page](test_case/redirected.html) that shows which case you came from, so you can always tell whether a redirect actually fired.

## Test cases (total: 72)

Cases are grouped by technique. The home page supports filtering by category.

### Environment detection

| Case | Description |
| --- | --- |
| [DevTool auto redirect](test_case/by-location.html) | Redirects when the devtools layout is detected |
| [Conditional redirect](test_case/conditional-redirect.html) | Only redirects when the browser language matches |
| [Headless detection](test_case/headless-detect.html) | Redirects only when automation features are detected |
| [Referer gate](test_case/referrer-gate.html) | Redirects only when a Referer is present |
| [Visit counter](test_case/visit-counter.html) | Redirects only on the second visit in a session |
| [Cookie flag](test_case/cookie-flag.html) | Redirects only when a cookie marker is present |
| [Time window](test_case/time-window.html) | Redirects only during an even-second window |
| [Compound guard](test_case/compound-guard.html) | Condition + char-code + delay stacked |

### Form submission

| Case | Description |
| --- | --- |
| [Form submit redirect](test_case/submit-form.html) | Writes a signature in `onsubmit`, then submits |
| [Form submit by JS](test_case/submit-form-by-js.html) | Calls native `form.submit()` from JS |
| [Dynamic form submit](test_case/dynamic-form.html) | Builds the form at runtime and submits it |

### DOM / static

| Case | Description |
| --- | --- |
| [Meta refresh](test_case/meta-refresh.html) | No JS at all; redirect via `meta refresh` |
| [document.write meta refresh](test_case/document-write-meta.html) | Meta tag injected at runtime — invisible in static source |
| [Top window redirect](test_case/top-location.html) | `top.location` to break out of an iframe |
| [window.open self redirect](test_case/window-open.html) | Navigates via `window.open(url, '_self')` |
| [location object assignment](test_case/location-object.html) | Assigns to the global `location` object itself |
| [document.location alias](test_case/document-location.html) | Navigates via the `document.location` alias |
| [Full property chain](test_case/full-property-chain.html) | Standard `window.location.href`, buried in noise |

### Timing / sequence

| Case | Description |
| --- | --- |
| [location.replace delayed redirect](test_case/location-replace.html) | Delayed `location.replace` without history |
| [Chained redirect](test_case/chain-redirect.html) | Two hops via an intermediate page |
| [hashchange indirect redirect](test_case/hashchange-redirect.html) | Hash change and actual navigation live apart |
| [Silent redirect](test_case/silent-redirect.html) | Consecutive `replace` leaves no history trace |

### Async / scheduling

| Case | Description |
| --- | --- |
| [postMessage indirect redirect](test_case/postmessage-redirect.html) | Navigation happens in a `message` listener |
| [MutationObserver redirect](test_case/mutation-observer.html) | Navigation triggered by a DOM mutation |
| [requestAnimationFrame redirect](test_case/raf-redirect.html) | Redirects after N rendered frames |
| [bfcache pageshow redirect](test_case/bfcache-pageshow.html) | Fires only on `pageshow` with `persisted` |
| [Long delay redirect](test_case/long-delay.html) | Navigates after 15 seconds |
| [debugger guard redirect](test_case/debugger-guard.html) | `debugger` statement before navigation |
| [Image onload redirect](test_case/image-onload.html) | Navigation tied to an image `load` callback |
| [requestIdleCallback redirect](test_case/idle-callback.html) | Runs in the browser's idle period |
| [setInterval retry redirect](test_case/setinterval-retry.html) | Repeats the attempt every period |
| [Config-driven redirect](test_case/config-driven.html) | Target fetched from a JSON config at runtime |
| [Microtask redirect](test_case/microtask-redirect.html) | Navigation queued in a microtask |
| [ES module top-level await](test_case/module-tla.html) | Navigation after a module's top-level await |
| [Dynamic import module](test_case/dynamic-import.html) | Redirect logic lives in a dynamically imported module |
| [onerror redirect](test_case/onerror-redirect.html) | Navigation from a global error handler |
| [unhandledrejection redirect](test_case/unhandledrejection-redirect.html) | Navigation from an unhandled rejection |

### Frames / context

| Case | Description |
| --- | --- |
| [iframe child redirect](test_case/iframe-child-parent.html) | Only the iframe navigates; the address bar does not change |
| [iframe escape to top](test_case/iframe-escape-parent.html) | Embedded page rewrites `top.location` |
| [URL param redirect target](test_case/url-param-redirect.html) | Target comes from a `url` query parameter |
| [Fragment redirect target](test_case/hash-target.html) | Target stored in the `#` fragment |
| [base href path resolution](test_case/base-href.html) | Relative target resolves to `sub/` because of `<base>` |
| [window.name redirect target](test_case/window-name.html) | Target carried across navigation in `window.name` |
| [Current URL gate](test_case/current-url-gate.html) | Redirects only when the URL contains `go=1` |
| [Parent-driven iframe](test_case/parent-driven-iframe.html) | The parent page rewrites the child iframe's location |
| [srcdoc escape](test_case/srcdoc-escape.html) | Inline `srcdoc` script rewrites `top.location` |

### Code obfuscation

| Case | Description |
| --- | --- |
| [Char-code URL](test_case/charcode-location.html) | Rebuilds the target via `String.fromCharCode` |
| [Base64 + eval](test_case/eval-base64.html) | Statement is Base64-decoded and `eval`ed |
| [new Function](test_case/new-function.html) | Statement built via `new Function` and executed |
| [String setTimeout](test_case/string-timeout.html) | Redirect statement passed as a string to `setTimeout` |
| [String concat URL](test_case/string-concat.html) | URL assembled from array fragments |
| [Bracket notation access](test_case/bracket-notation.html) | `location`/`href` split to dodge keyword search |
| [External JS file](test_case/external-js.html) | Redirect logic lives in a separate JS file |
| [Nested Base64](test_case/nested-base64.html) | Two layers of Base64 encoding |
| [Hex escape string](test_case/hex-escape.html) | Target written with `\xNN` escapes |
| [Unicode escape string](test_case/unicode-escape.html) | Target written with `\uNNNN` escapes |
| [XOR decode](test_case/xor-decode.html) | Target stored as an XOR-ed array |
| [Dynamic script load](test_case/dynamic-script-load.html) | Script URL assembled at runtime |
| [Cross-file boundary redirect](test_case/external-js-boundary.html) | Page only exposes a hook; scheduling lives elsewhere |
| [Prototype override](test_case/prototype-override.html) | Overwrites `String.prototype.concat` to defeat hooks |
| [getter hijack](test_case/getter-hijack.html) | A custom getter shadows the global `location` |
| [JSON state redirect](test_case/json-state.html) | Target stored in an `application/json` data block |
| [Reversed string](test_case/reversed-string.html) | Target stored reversed, restored with split/reverse/join |
| [atob + location.assign](test_case/atob-only.html) | Base64 carries only the URL; decoded, then `assign`ed |
| [Original setter via proxy](test_case/location-prototype-setter.html) | Proxy replaced `location`, original setter called directly |
| [Object.assign into location](test_case/object-assign-location.html) | `Object.assign(location, {href})` triggers the setter |

### User interaction

| Case | Description |
| --- | --- |
| [Hidden anchor click](test_case/anchor-click.html) | JS clicks a hidden `<a>` element |
| [Mousemove redirect](test_case/mousemove-event.html) | Fires on the first `mousemove` |
| [Blur event redirect](test_case/blur-event.html) | Fires when the window loses focus |
| [Visibility change redirect](test_case/visibilitychange-redirect.html) | Fires when the tab becomes hidden |
| [Anchor target swap](test_case/anchor-target-swap.html) | Rewrites `a.target` and auto-clicks the link |

### False-positive test

| Case | Description |
| --- | --- |
| [Decoy redirect](test_case/decoy-redirect.html) | Contains 5 dead-code redirects that never run |

> The decoy case exists so you can check whether a tool or rule wrongly reports a redirect on code that is unreachable.

## Online demo

Visit <https://jsrei.github.io/page-redirect-goat/>.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/JSREI/page-redirect-goat.git
   cd page-redirect-goat
   ```

2. Serve it with any static HTTP server:

   ```bash
   # Python
   python -m http.server 8080

   # Node.js
   npx serve
   ```

3. Open <http://localhost:8080> in a browser.

## Deployment

The site is deployed to GitHub Pages automatically.

- **Automatic**: pushing to `main` triggers the *Deploy to GitHub Pages* workflow, which publishes the repository to the `gh-pages` branch. Pages then serves that branch at the project URL. No manual step is needed.
- **Manual**: open the repository's **Actions** tab, select *Deploy to GitHub Pages*, and click **Run workflow** on `main`.

Pages is configured as:
- Source: the `gh-pages` branch, path `/`
- HTTPS: enforced

## Contributing

Contributions are welcome — new cases, fixes to existing cases, or documentation improvements. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Community

JSREI focuses on JavaScript reverse engineering. Join us:

**WeChat group** (scan the QR code to join the technical group):

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016230653669.png" width="200">

**Personal WeChat** (if the group QR code has expired, add me and send "逆向群" to be invited):

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20231030132026541-7614065.png" width="200">

**Telegram group**: [join here](https://t.me/jsreijsrei) or scan the QR code:

<img src="https://cdn.jsdelivr.net/gh/JSREI/.github/profile/README.assets/image-20241016231143315.png" width="200">

## License

MIT — see [LICENSE](LICENSE).
