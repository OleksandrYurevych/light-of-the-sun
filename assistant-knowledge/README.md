# Sun project assistant — public knowledge snapshot
Release 2027-01-01. This is deterministic local retrieval, not a trained or generative model.

Shared browser API: `window.SLProjectAssistant.answer(query, language)` resolves to `{kind,title,text,links:[{label,url}],locale,navigate?}`. The caller decides whether to display a link; it must not send a response into a shared chat or execute an action automatically. No query is included in a fetch URL, sent to a model, saved, or logged by this module. It lazy-loads a single localized knowledge file and only the required country alphabet shard; three cached objects maximum, no polling. Primary natural-language question matching: Ukrainian, English, Russian. 40 UI/route locale labels and up to 40 public-content locales; where the project offers no translation, English source text is explicitly identified.

Source snapshot:
- `sunlight/country-voice-search.js`: 31 allow-listed navigation routes (read/open only).
- `sunlight-lifehack/index.html`: 72 listed resource entries and 3 featured ideas; `lifehack-locale-packs.js`: public descriptions already translated there.
- `charity-for-animals/index.html`: base catalogue (20 organisms/ecosystems); `animal-encyclopedia-batch1.js` (100), `animal-encyclopedia-batch2.js` (42), `catalog-media.js` (5 fish); `cfa-locales-a.js` and `cfa-locales-all.js`: base catalogue facts, names and descriptions. Total 167.
- Public `shelters-data.js`, `zoos-data.js`, `animal-protection-data.js`, `animal-trainers-data.js`, `hippodromes-data.js`: 2,075 listed rows across 222 country/territory codes (some categories contain directories rather than individual facilities). Exact category preserved, no live opening-hours or availability promises. Country directory sources link to `addresses.html?country=CODE`, which supports explicit country filtering.

No private account records, gated lessons/course content, chat messages, finance data or personal progress are indexed. An unmatched question returns no invented answer. This snapshot is versioned; regenerate source-derived shards after source datasets materially change. For live details use the source links. The voice client uses browser speech APIs only, and requires user action to listen.
