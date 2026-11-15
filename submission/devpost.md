# Devpost submission: Lingo Night (UGREEN Hackathon 2026 on AI NAS, Round 1)

## Files to upload
- Project Proposal (PDF): `submission/lingo-night-proposal.pdf` (1 page, 41 KB, 481 words including headings)
- Pre-test Skill Package (ZIP): `submission/lingo-night-skill.zip` (6 Markdown files, 10 KB; official checker: static-pass, 0 errors, 0 warnings)

## Track
"Which track best fits your Skill?": **Explore Your Imagination** (listed on the overview page as "Open Innovation").

## Project name
Lingo Night

## Elevator pitch / tagline
Learn a language from your own film library: a UGREEN AI NAS Skill that turns the films, music, photos and recordings you already own into a private language course.

## Built with
uliya-skill, ugos, ugreen-ai-nas, markdown, claude-code

## About the project

### Inspiration
Language apps sell generic lessons, while the films people actually want to watch sit on their NAS unused. Learners don't know which of their films match their level, subtitles in the right language are missing, and new words are forgotten the next day.

### What it does
Lingo Night is one Skill that covers the whole learning loop with the user's own media:

1. **Level shelf**: which of my films have subtitles in the language I'm learning, grouped by level.
2. **Film prep**: target-language subtitles, a bilingual subtitle copy, and a vocabulary sheet listing each word with the exact film line and timestamp where it appears. Then the film starts.
3. **Quiz me**: questions drawn only from my own vocabulary sheets, each citing the film line it came from.
4. **Snap to learn**: text in a photo (a sign, a menu, a textbook page) becomes flashcards.
5. **Song mode**: songs in the target language from my own music library.
6. **Speak and check**: my voice recording is transcribed and compared with the line I practised.
7. **Progress journal and weekly plan**: dated entries, a weekly summary and 2 or 3 films for next week.

### How we built it
Lingo Night is an orchestration Skill written to the Uliya Skill Development Standard. It delegates every real action to the NAS's registered experts (media-agent, document-agent, file-agent, knowledge-agent and photo-agent) and passes only real upstream values, such as exact file paths and subtitle file IDs, to the next step. It uses video search and shortlists, subtitle search and download, document reading, bilingual translation and cited Q&A, folders and tags, save-text, audio transcription, photo OCR, and music search and playback. A film's level is estimated from the real subtitles: speech rate, line length and the share of hard words. The package passes the official UGOS Skill Creation Tool checker with zero errors and zero warnings.

### Challenges
- Keeping every vocabulary line, timestamp and quiz source traceable to a real file, with no invented content.
- Designing each step to stop cleanly when an upstream result is missing, empty, cancelled or waiting for approval.
- Working around catalog limits: the music library has no language field, transcription names only four languages explicitly, and tag filtering needs numeric tag IDs.

### What's next
On a real NAS in Round 2: confirm which subtitle formats the document expert reads (a file-reading fallback is already in the Skill), tune the level bands, and record the full Film prep and Quiz flow for the demo.

### Privacy
Everything stays on the NAS except the subtitle lookup, which sends only the film title or video to the subtitle service. Nothing is deleted or overwritten, and every write goes through platform approval.
