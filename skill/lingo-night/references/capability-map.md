# Capability map

This map records which public capability each mode relies on, its effect and its approval, as listed in the Uliya capability catalog 2.2.0. The child expert chooses and runs the exact action; this Skill only delegates.

| Mode | Expert | Capability used by the expert | Effect | Approval |
|---|---|---|---|---|
| Setup | file-agent | file-workflow get-user-dir | read | none |
| Setup | file-agent | ug-filesystem mkdir | state-change | gateway |
| Setup (Quiz me, Weekly plan) | file-agent | ug-filesystem find | read | none |
| Level shelf | media-agent | ug-video search (library browse), ug-video shortlist | read | none |
| Level shelf | media-agent | ug-video subtitle-search | read | none |
| Level shelf, Film prep | file-agent | ug-filemgr tag-add, tag-add-file | state-change | gateway |
| Film prep | media-agent | ug-video subtitle-download | state-change | gateway |
| Film prep | document-agent | ug-document qa (content read) | read | none |
| Film prep (fallback) | file-agent | ug-filesystem cat | read | none |
| Film prep | document-agent | ug-document translate (bilingual draft copy) | mixed | gateway |
| Film prep, Snap, Journal | knowledge-agent | ug-knowledge save-text | state-change | workflow |
| Film prep | media-agent | ug-video search with playback | state-change | none |
| Quiz me | file-agent | ug-filesystem find | read | none |
| Quiz me, Weekly summary | document-agent | ug-document qa (with citations) | read | none |
| Snap to learn | photo-agent | ug-photo vision-ocr | read | none |
| Song mode | media-agent | ug-music search, with playback after confirmation | read, then playback | none |
| Speak and check | knowledge-agent | ug-knowledge audio-transcription | mixed | workflow |
| Level shelf, Weekly plan | file-agent | ug-filemgr tag-list, tag-list-file | read | none |

## Known limits taken from the catalog

- Subtitle search is an online lookup by title or video. If the network or the subtitle service is unavailable, Level shelf and Film prep report that and stop.
- Audio transcription accepts zh, en, de and ja as named languages; other target languages use the value "other", so accuracy may be lower.
- The music library has no language field, so Song mode asks the user to confirm each song's language.
- Saved notes are verified on save, but a verified save does not mean the knowledge index has them yet. Quiz me therefore reads the sheets by exact path, not through knowledge search.
- Listing the files of a tag needs its numeric ID, so file-agent lists the tags first and uses the real IDs it returns.
