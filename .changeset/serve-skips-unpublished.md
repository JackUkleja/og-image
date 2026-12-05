---
"@quartz-community/og-image": patch
---

While serving (`quartz build --serve`), notes your filters don't publish (drafts, notes without `publish: true`, …) no longer get a social image when they change. A full build already skipped them; on a rebuild their image, with the note's title and description, was written to the output folder.
