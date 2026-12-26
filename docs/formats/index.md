# Formats

A **format** is the wire shape of one item file. The app registers an adapter per `(format, format_version)`. Unknown formats are stored with the pack version but not applied; they are never silently dropped.

| Format | Version | Semantic type | App adapter | Status |
|---|---|---|---|---|
| `ats_presets` | 1 | employer tenants on public ATS feeds | gallery / source creation | implemented |
| `endpoint_descriptors` | 1 | public API endpoint hints | endpoint explorer / wizard prefill | implemented |
| `job_families` | 1 | job-family tree nodes | catalog adapter (trusted pack) | implemented |
| `job_types` | 2 | curated occupation rows | catalog adapter (trusted pack) | implemented |
| `job_relations` | 1 | typed job-to-job edges | catalog adapter (trusted pack) | implemented |
| `career_paths` | 1 | curated starter paths | catalog adapter (trusted pack) | implemented |
| `skills` | 1 | skill ontology nodes | catalog adapter (trusted pack) | implemented |
| `interest_tags` | 1 | interest vocabulary | catalog adapter (trusted pack) | implemented |
| `companies` | 1 | company names/aliases/domains | organization alias proposals | planned |
| `roadmap_graph` | 1 | topic/skill graph | roadmap adapter | planned |
| `roadmap_content` | 1 | topic Markdown keyed by node | roadmap content adapter | planned |
| `external_reference` | 1 | link + attribution, no content | reference card | planned |
| `assessment_questions` | 1 | standardised assessment question bank | bank adapter (trusted pack) | implemented |
| `assessment_templates` | 1 | versioned assessment battery templates | bank adapter (trusted pack) | implemented |
| `cv_templates` | 1 | versioned CV layout templates | bank adapter (trusted pack) | implemented |
| `metric_dimensions` | 1 | metric registry entries | bank adapter (trusted pack) | implemented |
| `metric_category_anchors` | 1 | interest category → Holland letter map | bank adapter (trusted pack) | implemented |
| `skill_packs` | 1 | versioned AI skill-pack instructions | bank adapter (trusted pack, draft on apply) | implemented |
| `posting_snapshot` | 1 | one-shot job listings | snapshot importer (same posting identity) | future |

Adding a format is additive: a new `items/<format>/` directory and a new `format_version`. The repository layout does not change. A breaking change to an existing format bumps `format_version`; the app refuses to apply an unknown version but keeps the bytes.

All formats share the envelope in [`repo-contract.md`](../repo-contract.md) §4. Each format doc defines `items[]`, caps and license rules.
