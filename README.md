# Slime Eater RPG

A Thai-first, browser-based turn-based roguelite RPG where you play a slime that absorbs enemy powers and builds new combat strategies through evolution.

[Play the hosted beta](https://slime-eater-rpg.pittawat123-com.chatgpt.site/) · [Development notes](V42.md) · [Roadmap](ROADMAP-V35-V46.md)

## Features

- Six adventure regions, multiple encounter types and challenging bosses.
- Twelve starting paths, secondary paths, class builds, fusion attacks and enemy DNA.
- Seven play modes, including Endless, Boss Rush and Daily Challenge.
- Browser-local save slots, equipment, mastery and unlockable forms.
- Thai-first UI, pixel art, illustrated locations and procedural audio.
- Combat, progression and balance regression tests.

This is an actively developed beta, not a finished commercial game. Contributions that make the game more accessible, understandable and replayable are especially welcome.

## Run locally

Use Node.js 22.13+ (Node 24 recommended), npm and a Linux environment (including WSL). The game uses React, TypeScript, Three.js, Vite/Vinext, and an optional Cloudflare D1 leaderboard.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The local configuration does not use the production deployment identity or database. With no D1 binding, the leaderboard uses a temporary in-memory store.

```sh
npm test
```

See [SITES-DEVELOPMENT.md](SITES-DEVELOPMENT.md) for Linux-specific build and hosting helpers. The `.openai/hosting.json` file here deliberately omits a production project ID. Do not reuse someone else's deployed Site identity.

## Project layout

| Path | Purpose |
| --- | --- |
| `app/` | Game interface, world, combat, progression and audio |
| `public/` | Art, icons and bundled fonts |
| `tests/` | Game simulation and UI regression tests |
| `scripts/` | Asset and balance utilities, install/build scripts |
| `db/`, `drizzle/` | Optional leaderboard persistence |
| `V42.md`, `V*.md` | Version-specific design and development notes |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please report reproducible bugs with the version, play mode, path/build, seed when available, and expected versus actual behavior. Never include personal data or private save contents.

## License and credits

Original game code and documentation are licensed under the [MIT License](LICENSE). Third-party fonts and packages retain their own licenses. Visual artwork and other non-code assets are not included in the MIT grant unless expressly identified as such. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
