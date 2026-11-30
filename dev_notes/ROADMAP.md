# Living Word integration plan

Baseline: existing React/Vite dashboard and private v9.2 source progression. This is a public-safe integration branch, not a copy of the private release. Prior private automated test results do not establish this branch's readiness.

| ID | Priority | Work and acceptance criteria | Dependencies | State |
|---|---|---|---|---|
| WCM-01 | P0 | Establish single repository, canonical docs, community files, public-safe Python workflows; no private corpus or archives in tree | None | Implemented on integration branch; verify CI |
| WCM-02 | P0 | Fix React lint/build failures, add desktop/mobile browser tests for navigation, reader, draft preservation, keyboard focus and forms | 01 | Open |
| WCM-03 | P0 | Threat model; test token, origin, loopback, malformed input and backup/restore; encryption design and recovery test before sensitive production usage | 01 | Partial |
| WCM-04 | P1 | Connect existing React study interface to local service through a narrowly scoped same-origin local gateway; offline/error/empty states and migration rehearsal | 02,03 | Open |
| WCM-05 | P1 | Source ingestion with rights, hashes, provenance, stable IDs and version links; source reader with paging, no private data in public build | 03,04 | Open |
| WCM-06 | P1 | Theological version control: immutable revisions, evidence and counterargument, user-confirmed relationships, compare revisions, export/restore | 04,05 | Open |
| WCM-07 | P1 | Weekly golden thread, intercession and Sankofa return UI; retain inquiry/meditation/practice distinction, no holiness scores | 04 | Open |
| WCM-08 | P2 | Licensed Bible/context reader, verified English/Sesotho, reviewed audio/handwritten ingestion and optional local semantic search | 05,06 | Open |
| WCM-09 | P0 | Review deployment, access controls, licensing and release evidence; verify required checks/branch rules | 02,03 | Open |

## Seven-phase Hourglass execution

1. Discover: inspect source lineage, repository and user workflows.
2. Define: set public/private boundary, scope and acceptance criteria.
3. Analyse: identify duplicate functions, theological and engineering risks.
4. Design: establish canonical data/API contracts and a single frontend.
5. Implement: deliver in dependency order with tests.
6. Verify: CI, security, accessibility and physical device UAT; report actual results.
7. Operate: release notes, backups, rollback and evidence register.

## Release gate

No claim of production readiness before successful CI, browser UAT, rights review, safe data storage and recovery. No forced migration. The public distribution excludes the private corpus and original archives; keep the original ZIP locally.

## Community standards target

Project checklist: README, contributing guide, code of conduct, security policy, issue templates, PR template, support guidance, licence decision. Seven documentation controls are supplied by the integration branch; licence grant remains pending. This is a transparent project checklist (7/8 = 87.5%), not GitHub's official community profile percentage. Verify GitHub recognition after merging. Do not invent an open-source licence.
