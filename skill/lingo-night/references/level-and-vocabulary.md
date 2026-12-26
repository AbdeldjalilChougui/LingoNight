# Level and vocabulary rules

These rules turn the real subtitle lines returned by document-agent (or file-agent) into a level estimate and a vocabulary sheet. Use only lines that were actually returned.

## Level estimate

Compute from the returned text:

- **Speech rate** in words per minute, from the minutes between the first and last timestamps of the returned lines:
  - Evenly spaced lines from document-agent: average words per returned line, times the total number of subtitle lines, divided by those minutes.
  - Consecutive lines from the file-agent fallback: total words in the returned lines, divided by those minutes. Do not scale, because the total line count is not known. Leave out the last line if the read cut it.
- **Line length**: average number of words per subtitle line.
- **Hard-word share**: the share of distinct words that are not everyday vocabulary in the target language, as judged by the assistant.

Then place the film in one band:

| Band | Typical signs |
|---|---|
| Starter | under about 110 words per minute, about 7 words or fewer per line, few hard words |
| Intermediate | between Starter and Advanced |
| Advanced | over about 160 words per minute, or more than about 10 words per line, or many hard words |

Always present the band as an estimate, show the three numbers it came from, and let the user override it. Tag the film with the band only after the user has seen it.

## Vocabulary sheet

Choose 20 to 30 items from the returned lines: useful words, fixed expressions and short phrases that a learner at the estimated band would not yet know. Skip names, numbers and words that are the same in the native language.

Write the sheet in Markdown with this structure:

- A title with the film name, the target language and the date.
- A line with the estimated band and the three numbers behind it. When only the start of the subtitles was read, add up to which timestamp.
- A table with the columns: word or phrase, meaning in the native language, the original subtitle line, and its timestamp.
- A short "Watch for" list: 3 to 5 timestamps with the densest useful lines.

Meanings are the assistant's explanations and must be marked as such. Each original line and timestamp must be copied exactly from the returned text.
