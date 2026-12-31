# WoW Addons Homebrew Tap

Install and update World of Warcraft addons on macOS with [Homebrew](https://brew.sh).

## Usage

```bash
brew tap dbk91/wow-addons
brew trust dbk91/wow-addons
brew install --cask questie-forever
```

`brew upgrade` updates installed addons. Restart the game afterwards if it was running.

Homebrew requires [trust](https://docs.brew.sh/Tap-Trust) for third-party taps. To trust one addon instead of the whole tap, skip the first two commands and install it by its full name:

```bash
brew install --cask dbk91/wow-addons/questie-forever
```

If Homebrew says an addon folder already exists, it was installed another way. Add `--force` to replace it. Your addon settings live in the `WTF` folder and are not touched.

## Addons

| Addon | WoW Forever | WoW Classic Era |
| --- | --- | --- |
| [DialogKey (Numy Edition)](https://github.com/NumyAddon/DialogKey_Numy) | `dialogkey-forever` | |
| [Dialogue UI](https://github.com/Peterodox/YUI-Dialogue) | `dialogueui-forever` | |
| [Immersion](https://github.com/seblindfors/Immersion) | `immersion-forever` | |
| [Polestar Guides](https://github.com/Polestar-Guides/polestar) | `polestar-forever` | |
| [Questie](https://github.com/Questie/Questie) | `questie-forever` | `questie-classic-era` |
| [RestedXP Guides](https://github.com/RestedXP/RXPGuides) | `restedxp-forever` | `restedxp-classic-era` |

Dialogue UI and Immersion both replace the quest window, so pick one.

Addons published only on CurseForge can't be included, because CurseForge requires an API key for downloads.

## Development

Requires [Bun](https://bun.sh).

```bash
bun install
bun run check           # Type check and test
bun run update          # Update casks to the latest releases
bun run update --force  # Regenerate every cask
```

To add an addon, add an entry to `addons.ts`, run `bun run update` and list it above. It needs a GitHub release with a zip named `<folder>-*.zip`. The updater checks the zip's checksum, and that its `.toc` files support each game version you list.

Casks are generated, so don't edit them by hand. A GitHub Action updates them daily.
