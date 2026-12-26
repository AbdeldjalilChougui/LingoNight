# Lingo Night

A Uliya Skill for UGREEN AI NAS that turns the films, music, photos and recordings already on the NAS into a personal language course. Entry for the UGREEN Hackathon 2026 on AI NAS.

| Path | What it is |
|---|---|
| [`skill/lingo-night/`](skill/lingo-night/) | The Skill package: `SKILL.md` and its Markdown references |
| [`proposal/answers.md`](proposal/answers.md) | Source text of the Round 1 proposal |
| [`submission/lingo-night-proposal.pdf`](submission/lingo-night-proposal.pdf) | Round 1 Project Proposal (PDF) |
| [`submission/lingo-night-skill.zip`](submission/lingo-night-skill.zip) | Round 1 Pre-test Skill Package (ZIP) |
| [`submission/checker-result.json`](submission/checker-result.json) | Output of the official static checker (static-pass, 0 errors, 0 warnings) |
| [`submission/devpost.md`](submission/devpost.md) | Text for the Devpost form |

`submission/` is the Round 1 package and stays as it was submitted. `skill/` is newer, see the [changelog](CHANGELOG.md); its ZIP is attached to each [release](https://github.com/AbdeldjalilChougui/LingoNight/releases).

To build a ZIP, pack it from `skill/` so that it contains a single top-level `lingo-night/` folder, and re-run the official checker (`uliya-skill-kit/scripts/check-skill.mjs skill/lingo-night`) after any change. CI runs `node scripts/check.mjs`, a small check of links, sections, delegations and step numbers.

## License

[MIT](LICENSE)
