---
name: lingo-night
description: A personal language course built from the films, music, photos and recordings already on the NAS. Sorts the user's own films by language level, prepares bilingual subtitles and a vocabulary sheet for one film, turns photographed text into flashcards, checks the user's spoken practice, quizzes them on their own words, and keeps a progress journal with a weekly plan. Use when the user says things like "what can I watch tonight to practise my French", "prepare Amélie for Spanish practice", "add this sign to my vocabulary", "quiz me on last week's films", "check my pronunciation recording", "play some songs in Italian" or "how is my German going".
---

# Goal

Help one person learn a language with media they already own, without a subscription and without their files leaving the NAS. Lingo Night covers the whole learning loop:

1. **Level shelf**: which of my films have subtitles in the language I am learning, and which suit my level.
2. **Film prep**: for one film, target-language subtitles, a bilingual subtitle copy, and a vocabulary sheet with the line and timestamp where each word appears.
3. **Quiz me**: questions drawn only from the user's own vocabulary sheets, each citing the film line it came from.
4. **Snap to learn**: text in a photo (a sign, a menu, a textbook page) becomes flashcards.
5. **Song mode**: songs in the target language from the user's music library.
6. **Speak and check**: the user's own voice recording is transcribed and compared with the line they practised.
7. **Progress journal and weekly plan**: dated entries, a weekly summary, and 2 or 3 films proposed for next week.

Modes 1 to 3 are the core. Modes 4 to 7 are optional and each one reports clearly when it cannot run, without blocking the others. Read [Modes in detail](references/modes.md) for the exact delegations of every mode.

The supported scope is the current user's own media library, music library, photos, home folder and the files they name. Lingo Night never deletes or overwrites user files: subtitles are added next to a video, translations are written as new draft copies, and notes are new files.

# Required input

Ask only for what the current mode needs, and ask once per session:

- **Target language** (the language being learned) and **native language** (the language explanations are written in). Required for every mode.
- **Self-assessed level** (Starter, Intermediate or Advanced). Optional; when missing, use the level estimated from the subtitles, and say that it is an estimate.
- **Mode-specific input**: a film title for Film prep, a photo the user names or attaches for Snap to learn, a recording for Speak and check, and the time range ("last week") for Quiz me and the journal.

Do not ask for paths, IDs, file names or settings that a child expert resolves itself. Never guess a path, a subtitle candidate or a tag ID; take each one from a real delegation result or from the user.

# Generation-time capability evidence

- `ug-video` → `media-agent`
- `ug-music` → `media-agent`
- `ug-filesystem` → `file-agent`
- `ug-filemgr` → `file-agent`
- `file-workflow` → `file-agent`
- `ug-document` → `document-agent`
- `ug-knowledge` → `knowledge-agent`
- `ug-photo` → `photo-agent`

Detailed action choices, approval effects and fallbacks per mode are in [Capability map](references/capability-map.md).

# Workflow

Every step below is one self-contained delegation. Pass only real results from the upstream step (exact paths, file IDs, tag names, text) to the downstream step. If a required upstream value is missing, stop that branch and say what is missing.

## Shared setup (once per session, before the first mode that uses the notes folder)

Every mode that saves notes needs steps 1 and 2. Quiz me and the weekly plan only read notes: for them, do step 1 and then step 3 instead of step 2.

1. Find the user's home folder:
   `delegate --target file-agent --instruction 'Get the home folder of the current user and return its exact path. Do not create, move or change anything.'`
2. Create the notes folder inside that home folder, named "Lingo Night" with one subfolder per target language (for example "Lingo Night/French"). Pass the exact home path returned in step 1 in the instruction, ask for approval through the platform, and accept an existing folder as success:
   `delegate --target file-agent --instruction 'Inside the home folder path returned by the previous file-agent step, create the folder Lingo Night and inside it a subfolder named after the target language the user is learning, in English. If the folders already exist, report their exact paths and change nothing. Return the exact path of the language subfolder.'`
3. Only for a mode that reads notes, find the folder without creating it:
   `delegate --target file-agent --instruction 'Inside the home folder path returned by the previous file-agent step, look for the folder Lingo Night and inside it the subfolder named after the target language the user is learning, in English. Read only: do not create, move or change anything. Return the exact path of the language subfolder, or say explicitly that it does not exist.'`
   If it does not exist, tell the user that there are no notes for this language yet, offer Film prep, and stop that mode.

The language subfolder path returned here is the only place Lingo Night saves notes. Reuse it for the rest of the session.

## Mode 1: Level shelf

1. List films in the user's library, at most 12 per run:
   `delegate --target media-agent --instruction 'Browse the current user video library for movies and return at most 12 titles with their exact video file paths and video info ids. Read only; do not start playback. If the library has no movies, say so explicitly.'`
   When the user names specific titles instead, ask for a shortlist of those titles (up to 12) and report every title that is missing from the library.
2. For each returned film, search for subtitles in the target language, using the exact video path from step 1:
   `delegate --target media-agent --instruction 'For each video path in the list returned by the previous media-agent step, search online subtitle candidates in the target language the user is learning. Return, per video path, whether at least one candidate exists, and the best candidate file id and language code. Do not download anything.'`
3. Read the levels that Film prep saved earlier:
   `delegate --target file-agent --instruction 'List the current user tags. For every tag whose name is Lingo, then the target language the user is learning, then Starter, Intermediate or Advanced, return the tag name and the exact paths of the files it is bound to. Read only. If there is no such tag, say so explicitly.'`
   Match these paths with the video paths from step 1. If this step fails, continue without levels and say so.
4. Present a shelf with three groups: films with target-language subtitles and a known level (from the tags in step 3), films with subtitles but no level yet, and films with no subtitles found. A level is only known after Film prep; never estimate it from a title or a poster.
5. Offer to tag the films that have subtitles. Only after the user agrees, ask file-agent to create the tag named "Lingo" followed by the target language and "subtitles" (for example "Lingo French subtitles") and bind it to the exact video paths that had candidates. The platform asks for approval; wait for it.

## Mode 2: Film prep (core)

1. Resolve the film: ask media-agent to search the library for the title the user gave and return exact video paths. If several sources match, let the user choose (waiting_user). If none matches, say so and stop.
2. Search subtitle candidates in the target language, and also in the native language when the user wants both originals, with the exact video path from step 1. Show the user the candidates by language and download count and let them choose, or propose the most downloaded one in the target language.
3. Download the chosen candidate:
   `delegate --target media-agent --instruction 'Download the subtitle candidate whose file id the user just chose, for the exact video path returned by the earlier media-agent search, and return the exact path of the saved subtitle file and the download status. Report a failure instead of retrying.'`
   This adds a subtitle file next to the video and needs platform approval. Continue only when the result confirms completion and gives a real subtitle path.
4. Read the subtitle text through document-agent, using the exact subtitle path from step 3:
   `delegate --target document-agent --instruction 'Read the subtitle file at the exact path returned by the media-agent download step. Return the total number of subtitle lines, the first and last timestamps, and up to 150 evenly spaced subtitle lines with their timestamps, verbatim. If this file type is not supported, say so explicitly.'`
   If document-agent reports the type as unsupported, ask file-agent to read the first 60000 bytes of the same exact path instead. That covers only the start of the film: keep this in mind for the level in step 5, and say it in the vocabulary sheet.
5. Estimate the level and build the vocabulary sheet from the real lines only, following [Level and vocabulary rules](references/level-and-vocabulary.md). Never add a word, line or timestamp that is not in the returned text.
6. Make the bilingual subtitle copy, using the exact subtitle path from step 3:
   `delegate --target document-agent --instruction 'Translate the subtitle file at the exact path returned by the media-agent download step into the native language the user gave, with a bilingual style that keeps every original line and timestamp and puts the translation under it. Write a new draft copy and leave the original untouched. Return the exact path of the copy.'`
7. Save the vocabulary sheet as Markdown in the language subfolder from the shared setup:
   `delegate --target knowledge-agent --instruction 'Save the vocabulary sheet text supplied in this turn as a Markdown file in the exact Lingo Night language folder path returned by file-agent in the setup step, with a filename hint made of the film title and the word vocabulary. Return the exact saved path and whether the save was verified.'`
8. Tag the video with its estimated level (for example "Lingo French Intermediate") through file-agent, after platform approval, using the exact video path from step 1.
9. Offer to start the film. Only when the user says yes, ask media-agent to play the exact video from step 1, and tell the user that the new subtitle file sits next to the video so they can choose it in the player.

## Mode 3: Quiz me (core)

1. Find the user's vocabulary sheets for the target language and time range:
   `delegate --target file-agent --instruction 'In the exact Lingo Night language folder path returned by the setup step, find Markdown files whose names contain vocabulary and that were modified in the time range the user gave. Return their exact paths, newest first, at most 10. If none are found, say so explicitly.'`
2. Generate the quiz from those files only:
   `delegate --target document-agent --instruction 'Using only the vocabulary sheet files at the exact paths returned by the previous file-agent step, write 10 quiz questions in the native language the user gave. Mix meaning, fill in the missing word, and which film line used it. For each question give the answer and cite the file and the original line with its timestamp. Do not use outside knowledge.'`
3. Ask the questions one at a time, check each answer against the cited line, and report a score. Offer to save the score in the journal (Mode 7).

Optional modes 4 to 7 are written out in [Modes in detail](references/modes.md). Follow that file exactly when the user asks for Snap to learn, Song mode, Speak and check, or the progress journal and weekly plan.

# Completion and failure

Handle every delegation result explicitly:

- **completed**: continue only when the result holds the real values the next step needs (an exact path, a candidate file id, a tag name, subtitle text). If a value is missing, report that the step finished but its output cannot be used, and stop the dependent steps.
- **failed**: stop the dependent steps, name the failed step and the expert, keep everything already confirmed, and do not invent a reason.
- **cancelled**: report the step as not done. Do not retry automatically, because a download, tag or save could be repeated.
- **waiting_user**: wait for the user's answer in the same delegation (for example a choice between two sources of the same film or between subtitle candidates). Do not start a parallel task.
- **waiting_approval**: wait for the platform approval of downloads, folder creation, tags, translations and saves. A "yes" in chat is not a platform approval. After resuming, check the final result before reporting success.

Empty results are real answers, not errors. If no films, no subtitle candidates, no songs, no vocabulary sheets or no text in a photo are found, say so plainly and stop that branch. Do not widen the search, switch to similar titles, or fill gaps with invented examples.

When a session ends with mixed results, report four lists: done (with exact paths), failed or cancelled, still waiting, and blocked because an earlier step did not finish. Never describe a saved file as searchable or indexed unless the expert said so, and never claim a film is "at your level" unless its level came from Film prep.

[Safety and privacy](references/safety-and-privacy.md) lists what Lingo Night will never do. [Credits and disclosures](references/credits.md) lists third-party components and the AI tools used to write this Skill.
