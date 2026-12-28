# Miscift Classroom

[Open Miscift Classroom](https://class.miscift.com/) · [All tools](https://class.miscift.com/tools) · [Guides](https://class.miscift.com/guides) · [Benchmarks](https://class.miscift.com/benchmarks) · [Public source](https://github.com/micianaron/class-miscift-public) · [Release downloads](https://github.com/micianaron/class-miscift-public/releases)

![Miscift Classroom](site/assets/banner.jpg)

Run a classroom timer, pick names, form groups, plan station rotations and display instructions on a projector.

Split 23 sample seats into five groups. The resulting sizes are 5, 5, 5, 4 and 4. Use the station planner to schedule each group’s next activity.

## 5 tools

- [Classroom timer](https://class.miscift.com/classroom-timer)
- [Random name picker](https://class.miscift.com/random-name-picker)
- [Group maker](https://class.miscift.com/group-maker)
- [Station rotation planner](https://class.miscift.com/station-rotation-planner)
- [Projector board](https://class.miscift.com/projector-board)

Use fictional names for testing. Check the projector view before sharing the screen. A sleeping device can interrupt the timer.

## Run locally

From the repository root, run `python3 -m http.server 8425 --bind 127.0.0.1 --directory site` and open http://127.0.0.1:8425/. No build step or API key is required.

The public source uses noindex for previews. The release ZIP is a snapshot of v1.0.0. The main branch includes later fixes.

## Verify a change

Keep the local server running. The [browser tests](tests/run.mjs) expect Chromium at `/usr/bin/chromium`. With Node.js 22 or later, run the following in a second terminal.

```sh
npm install --no-save --package-lock=false playwright-core@1.66.1
node tests/run.mjs
node tests/cases.mjs
```

Compare the [recorded examples](benchmarks/examples.json) with the [test notes](benchmarks/README.md). Check the menu on narrow screens, switch languages and repeat the affected task in both themes.

## Code and feedback

- [Tool logic](site/app.js), [navigation](site/navigation.js), [languages](site/language.js) and [styles](site/css/product.css)
- [Team](https://class.miscift.com/about), [privacy](https://class.miscift.com/privacy) and [media library](https://class.miscift.com/media-library)
- [Report a bug](https://github.com/micianaron/class-miscift-public/issues) with the tool URL, browser, steps, expected outcome and actual result. Use fictional data.
- [Review Miscift Classroom on Trustpilot](https://www.trustpilot.com/review/class.miscift.com) · [More Miscift projects](https://miscift.com/)

Application code uses the [GNU GPL version 3](LICENSE). See the [project notices](NOTICE.md) and [third-party credits](site/credits.txt) for separate asset and library terms.
