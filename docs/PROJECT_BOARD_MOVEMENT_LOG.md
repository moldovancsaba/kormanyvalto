# Project board review and manual movement / Scrum journal

Reviewed: 2026-11-15 UTC. Repository: moldovancsaba/kormanyvalto.

Canonical board: [project board](https://github.com/users/moldovancsaba/projects/18). **The board is the owner's source of truth and is read-only. Never add, remove, reorder or move cards or edit project fields.** This file records observations and conditional proposals for manual owner decisions only.

## Verified coverage and limitations

- Repository collection: 1 entries, including 1 issues and 0 pull requests; 1 issues are open.
- Board: all 1 returned items were read; totalCount matches the captured item count.
- Linked issue-state / Done-status discrepancies: 0. Open issues absent from this board snapshot: 0. Absence here does not prove absence from every board and does not authorize creating a card.
- Exact title-and-body duplicate groups among open issues: 0. Similar titles alone were not treated as duplicates.
- Issue and board reads succeeded. No access failure was observed for these captured collections. No board write was attempted.
- This is a documentation-only review. No runtime suite, production flow, user data mutation, external message, dependency upgrade or deployment action was performed. Source presence and previous Done status are not fresh acceptance evidence.

## Source observations and work clusters

The product is a civic/election-style simulation and voting/dashboard application. This repository review does not validate election data, real-world outcomes or mandate-estimation correctness, and does not change voting, authentication, analytics or anti-abuse behavior.

The sole open issue #1 concerns dashboard regression coverage and cleanup after the shared assembly layer was introduced. src/lib/dashboardDetailData.ts already exists, so the requirement is residual regression and renderer/identity consistency, not building a second dashboard data pipeline. Preserve the issue's county identity, ranking and preview-only boundary acceptance. No new chart SDK, model or framework is selected as a replacement.

Project 18 has one linked issue card. Keep its observed status until the original acceptance evidence supports a manual owner proposal; no new closure or move is justified by file presence alone. No duplicate issue was observed. No vote, user, political opinion, dashboard record or production endpoint was read or written.

Inspected sources: [README.md](../README.md), [package.json](../package.json), [src/lib/dashboardDetailData.ts](../src/lib/dashboardDetailData.ts). Documentation paths and register coverage were checked before publication. No new technology is selected or installed by this assessment.

## Per-card review register

A destination is a proposal, never an executed move. Historical closed cards stay historical; migrated or not-planned closures do not prove feature delivery. Open work remains subject to its issue's acceptance criteria and owner decision.

| Issue / card | Title | Issue state / reason | Observed current column | Proposed destination / next evidence | Owner decision / manual execution |
| --- | --- | --- | --- | --- | --- |
| [#1](https://github.com/moldovancsaba/kormanyvalto/issues/1) | Dashboard builder regression tests and preview-only cleanup | open / unspecified | Backlog (SOONER) | Remain; satisfy original issue acceptance before proposing Review or Done. | Pending / not executed |

## Append-only Scrum / manual movement journal

| Date / Scrum reference | Board and issue | Verified current column | Proposed destination | Evidence / rationale | Dependency / blocker | Owner decision | Manual execution / person | Verified new column | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11-15 review | Board and issues above | Snapshot above | No automatic move | Recorded source/issue/board review | See unresolved requirements | Pending | Not executed | Snapshot only | Preserve history |
| YYYY-MM-DD / meeting link | Board URL + issue URL | Exact observed value | Exact proposed value or remain | Acceptance link | Specific condition | Pending | Not executed | Not verified | — |

Read the issue and actual board before each future proposal. Retain previous observations when a decision changes. Record execution only after the owner performs it and the result is read back. Documentation rollback requires no product or board rollback.
