# Comins document format

Use this guide when creating or restructuring a module document. It defines
shared locations, names and section order; each module still owns its content,
generators and documentation checks. Apply it to new documents, including full
rewrites. Do not move or reformat existing records only to match it.

## Locations

| Document | Path | Language |
|---|---|---|
| Documentation index | `docs/README.md` | Korean or English |
| User guide | `docs/user/NN-topic.md` | English |
| Korean user guide | `docs/ko/NN-topic.md`, same file name and section order | Korean |
| Next-version candidates | `docs/plans/<version>-candidates.md` | Korean |
| Research, spec and plan for one task | `<spec_dir>/YYYY-MM-DD-topic/` with `research.md`, `spec.md`, `plan.md` | Korean |
| Worklog, only when the Contract requires one | `reports/YYYY-MM-DD-topic.md` | Korean |
| Release history | `CHANGELOG.md` | Keep the module's language |

`spec_dir` comes from the module's `.agents/com.json`; use `docs/specs` when it is
unset. Where a module already uses another directory, keep old files there and create
new ones at the path above. If a module checker requires its own path, follow
the checker and record the exception in that module's `AGENTS.md`.

## Common rules

- Start with one H1 and one or two sentences on purpose. State the target
  version and date when the content depends on them.
- Separate what was run or read from inference. Name the version, environment
  and any measured value; list what was not checked.
- Keep API names, identifiers, commands and error codes in their original form.
- Use repository-relative paths. Follow `SENSITIVE_DATA_STANDARD.md`: no
  personal names, email addresses, local account paths or environment values.
- Report an unpatched vulnerability in a published version through the module's
  `SECURITY.md`, not in a public candidate document or worklog.
- Never describe a candidate or unpublished change as supported.

## Documentation index

Order: current version and status, user guides (a table with English, 한국어 and
Playground columns), maintainer documents, historical records.

## Next-version candidates

Keep one file for the nearest planned version. Group items by target version
(H2) and give each independent problem its own H3. Items without a detailed
entry yet stay in the `이후 버전` table. After a release, mark finished items
`배포` and move every `후보`, `확정` and `보류` item to the next file.

Status is one of `후보`, `확정`, `구현`, `배포`, `보류`, `제외`. List `보류` and
`제외` items with their reason under `제외하거나 보류한 항목`. Severity is `높음`,
`중간` or `낮음`. `현재 우회 방법` is optional.

```md
# <version> 후보

<version>과 이후 버전에 넣을 작업 후보를 모은다. 착수할 때 설계와 완료 조건을 확정한다.

- **조사일:** YYYY-MM-DD
- **기준:** 배포본 <version>, 실행 환경

## <version>

### <항목 이름>

- **상태:** 후보
- **종류와 심각도:** 결함, 높음
- **문제:** 사용자가 겪는 현상과 재현 조건
- **근거:** 실행 결과나 `파일` 위치. 직접 재현하지 않았으면 그렇게 적는다
- **영향 버전:** <version>
- **현재 우회 방법:** 있을 때만 적는다
- **방향:** 고치는 방법
- **완료 조건:** 확인할 수 있는 조건

## 이후 버전

| 항목 | 종류 | 목표 버전 | 이유 |
|---|---|---|---|

## 제외하거나 보류한 항목

## 확인하지 못한 것
```

## Implementation plan

```md
# <주제> 계획

## 목적과 범위
## 완료 조건
## 작업 순서
## 검증
## 잔여 리스크
```

## Worklog

```md
# <주제>

- **작업일:** YYYY-MM-DD KST
- **기준:** 브랜치와 커밋
- **상태:** 로컬 완료, PR, 배포 중 하나

무엇을 왜 바꿨는지 한두 문장으로 적는다.

## 변경
## 검증
## 잔여 리스크
```
