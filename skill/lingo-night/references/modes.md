# Modes in detail

The optional modes reuse the language subfolder from the shared setup in SKILL.md. Mode 7 reads notes for the weekly summary and plan, so it uses the read-only setup step there. Each mode stands alone: if it cannot run, report why and leave the other modes available.

## Mode 4: Snap to learn

Turn text in a photo into flashcards.

1. The user names or attaches one photo. Run text recognition on it:
   `delegate --target photo-agent --instruction 'Run vision OCR on the photo the user attached or named in this turn, and return the recognized text verbatim with its line breaks. If no text is recognized, say so explicitly.'`
2. From the recognized text only, pick up to 15 useful words or short phrases in the target language. If the recognized text is not in the target language, say so and stop.
3. Write each card as: word or phrase, meaning in the native language, and the original line from the photo. Mark meanings as the assistant's explanation, not as text from the photo.
4. Save the cards in the language subfolder with a filename hint of "flashcards" and the date, through knowledge-agent, after approval. Return the exact saved path.

## Mode 5: Song mode

Play music in the target language from the user's own library.

1. Search the music library by the artist, album or genre the user names, or by the target language name as a keyword when they name nothing:
   `delegate --target media-agent --instruction 'Search the current user music library for songs matching the artist, album, genre or language keyword given in this turn. Return at most 20 candidates with title, artist and album. Do not start playback yet. If nothing matches, say so explicitly.'`
2. The music library has no reliable language field. Show the candidates and let the user confirm which are in the target language; do not claim a song's language from its title alone.
3. Only after the user confirms, ask media-agent to play the confirmed songs in sequential order.

## Mode 6: Speak and check

Compare the user's own recording with the line they practised.

1. The user names or attaches a recording and says which vocabulary line or film line they read aloud.
2. Transcribe it:
   `delegate --target knowledge-agent --instruction 'Transcribe the recording the user attached or named in this turn. The spoken language is the target language the user is learning; use other as the language value when it is not one of zh, en, de or ja. Return the transcript text. Do not save it unless the user asked.'`
3. Compare the transcript with the practised line word by word. Report words that match, words missing, and words that differ. Explain that a transcript shows what was understood, not a pronunciation score.
4. Offer to save the comparison in the journal.

## Mode 7: Progress journal and weekly plan

Keep dated entries and plan the next week.

1. **Entry**: after Film prep, a quiz, flashcards or a speaking check, offer to save one short entry: date, mode, film or source, words added, quiz score. Save it in the language subfolder with a filename hint of "journal" through knowledge-agent. Each entry is a new timestamped file; nothing is edited.
2. **Weekly summary**:
   `delegate --target document-agent --instruction 'Summarize the journal files whose names contain journal in the exact Lingo Night language folder path returned by the setup step, for the last 7 days. List films watched, number of new words, quiz scores in date order, and the words answered wrong more than once. Cite the file for each fact. If there are no journal files in that period, say so explicitly.'`
3. **Tagged films**: find the films that Film prep placed at the user's level:
   `delegate --target file-agent --instruction 'List the current user tags and find the one named Lingo, then the target language the user is learning, then the level the user gave. Return the exact paths of the files bound to it. Read only. If the tag does not exist or has no files, say so explicitly.'`
4. **Plan**: propose 2 or 3 films for next week. Prefer the films returned by step 3 that are not yet in the journal; if there are none, say so and offer Film prep for a film from the Level shelf. Confirm they are still in the library with a media-agent shortlist of those exact titles, and report any that are missing. Add the words answered wrong more than once as the review list.
5. Offer to save the plan as a journal entry.
