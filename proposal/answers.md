## 1. What it does
Lingo Night turns the films, music, photos and recordings already on a UGREEN AI NAS into a personal language course.

## 2. Target user and problem
Language learners, expats and bilingual families. Learning apps sell generic lessons; the films people actually want to watch sit unused because they don't know which ones match their level, subtitles are missing, and new words are forgotten.

## 3. Solution
One Skill covering the full learning loop with the user's own media: find films at their level, prepare each film for study, practise, test, and track progress, all privately on the NAS.

## 4. Main user flow
"What can I watch to practise French?" → a shelf of owned films with French subtitles, grouped by level. "Prepare Amélie" → subtitles downloaded, a bilingual copy, and a 25-word vocabulary sheet with each word's film line and timestamp; the film starts. Next day: "Quiz me" → ten questions citing those lines. Weekly: progress summary and next week's films.

## 5. Difference from existing tools
Language apps own the content; subtitle tools stop at downloading a file. Lingo Night connects library, subtitles, translation, vocabulary, quizzes and journal, and every quiz answer cites a real line from a film the user owns. Snap-to-learn, song mode and speaking checks reuse the same personal vocabulary.

## 6. NAS features used, and where
Video search and shortlist (shelf), subtitle search and download (film prep), document reading, bilingual translation and cited Q&A (vocabulary, quiz, summary), file folders and tags (levels, notes), knowledge save-text and audio transcription (journal, speaking check), photo OCR (snap-to-learn), music search and playback (songs).

## 7. Technical approach
An orchestration Skill that delegates to media-agent, document-agent, file-agent, knowledge-agent and photo-agent, passing only real upstream values (exact paths, file IDs). Level is estimated from speech rate, line length and hard-word share in the real subtitles. Every write needs platform approval; nothing is deleted or overwritten. Only subtitle lookup leaves the NAS.

## 8. Built so far, and not yet
Built: the complete Skill package (seven modes, delegation workflow, completion and failure handling, level and vocabulary rules, safety notes), passing the official checker with zero errors and warnings. Not built or tested: behaviour on a real NAS, subtitle formats the document expert accepts, and transcription quality for non-listed languages.

## 9. Finalist test plan
Core 1: "Prepare [film] for Spanish practice" yields a downloaded subtitle, bilingual copy and saved vocabulary sheet whose lines match the file. Core 2: "Quiz me on this week's films" asks ten questions, each citing an existing line. Edge: a film with no subtitle candidates is reported plainly, with no download, tag or invented vocabulary.

## 10. Limits, risks, dependencies
Depends on the online subtitle service and its coverage. Level bands are estimates. Transcription names only four languages explicitly. Music has no language field, so songs are confirmed by the user. Subtitle file support in document reading needs NAS confirmation; a file-reading fallback is included.
