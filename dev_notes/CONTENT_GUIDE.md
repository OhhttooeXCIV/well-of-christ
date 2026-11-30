# Content and evidence governance

The existing public lesson source is `src/data/manual-data.js`. Add content to the correct module's lessons list using unique stable IDs. Existing block types include header, text, scripture, research-task, reflection, word-study and case-study; inspect `src/components/layout/lesson-reader.jsx` before adding types. Keep English/Sesotho UI translations in `src/data/translations.js`.

## Private research and formation

Private source files, transcripts, original paragraphs, personal journal records, source archives and database exports belong outside the repository. The local service accepts a source identifier supplied by the user; it does not contain the private corpus. For future ingestion, require stable source ID, title, author/attribution, rights status, source hash, version label, paragraph locator and review state. Repeated hashes are deduplicated; distinct revisions remain linked rather than overwritten.

A comparison must distinguish explicit version lineage, a documented teaching sequence, editorial thematic connections and uncertain chronology. Preserve original wording, record corrections separately, and never invent missing teaching days. A source quotation is not an editorial conclusion. Rights for Bible translations, third-party books, recordings and ministry materials must be confirmed before public inclusion.

## Review criteria

A content change needs source provenance, consent/rights approval where applicable, context-sensitive interpretation, accessible presentation and review of English/Sesotho wording. Keep historical notes separate from current devotional entries. Use synthetic fixtures in tests, no personal details. See [vision](THEOLOGY_AND_VISION.md) for pastoral safeguards and [roadmap](ROADMAP.md) for ingestion work.
