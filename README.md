# companion-module-magicsoft-recorder

Bitfocus Companion module for [MagicSoft Recorder](https://magicsoft.tv/recorder.html),
controlling it over its HTTP/REST protocol. See [companion/HELP.md](companion/HELP.md)
for usage and the full list of actions, feedbacks, variables and presets.

## Features

- Start / Stop / **Toggle** / Split / Mark recordings per channel
- Set preset (encoder / video mode / preset index) and add time
- Video Hub channel change
- **Live recording feedback** — buttons turn red while a channel is recording
- **Status variables** — recording name, status text, elapsed/remaining timecode, marks count, per-channel state
- **Presets** — toggle-record buttons whose colour follows the live recording state, plus time, start/stop/split/mark

## Development

Requires Node.js 26 and Yarn 4 (via corepack).

```sh
yarn install
yarn format    # prettier
yarn package   # build the module package
```

See [CHANGELOG.md](./companion/CHANGELOG.md) and [LICENSE](./LICENSE).
