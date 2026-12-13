# Governance v1.13 로컬 반영

- 작업 일시: 2026-10-24 20:53 KST.
- 범위: 요청된 추론 수준 조정과 문서 자동 갱신 완료 기준을 Governance에만 반영.
- 상태: local, unpublished. 기존 `codex-governance-v111` 브랜치와 미커밋 작업을 보존.
- 기준 HEAD: `c1ea9cb08edeecc3912b0d32fc17736f5ad3d006`. 아래 검증은 커밋이 아닌 이번 변경을 포함한 로컬 파일 기준이다.

## 반영 결과

모든 역할의 모델은 기존 값을 유지했다. 실행과 Plan 추론은 역할별로 동일하다.

| 역할 | 모델 | 실행 / Plan |
|---|---|---|
| orchestrator, planner, reviewer | GPT-6 Astra | medium / medium |
| architect, debugger, integrator | GPT-6 Astra | high / high |
| worker, operator | GPT-6.1 Sol | medium / medium |
| explorer, verifier | GPT-6.1 Sol | low / low |

기본 실행·Plan·미지정 서브에이전트는 GPT-6.1 Sol / medium이다.
CLI 조율 실행기도 Astra / medium / medium으로 일치시켰다. 복잡성에 따른
명시적 상향 기준을 역할 문서에 기록했으며 실패 횟수만으로 자동 상향하지 않는다.

[Contract](../COMINS_CONTRACT.md#documentation-and-completion)에 개발 변경의
README/API/예제/변경 이력 영향 확인, 영향 문서의 별도 요청 없는 갱신,
생성 원본·기존 동기화 명령 사용, 관련 문서 검증을 완료 조건으로 추가했다.
미구현·미검증·미발행 상태를 구분하고, 문서 영향이 없으면 불필요한 수정 대신
사유를 보고한다. 문서 경로·명령은 각 모듈 소유이며 외부 게시 권한은 확대하지 않는다.

Contract 예산은 새 완료 기준 15줄을 수용하도록 5,600 → 6,800바이트로
조정했다. 실제 크기는 5,580 → 6,506바이트이다. 기존 권한·보안·릴리스·재검증
경계는 유지했다. Governance는 제품 API 문서를 제공하지 않으므로 README의
정책 링크와 역할 문서를 갱신했다. 모듈용 템플릿은 이 저장소 안에서만 갱신했다.

## 변경 파일

- `COMINS_CONTRACT.md`, `CHANGELOG.md`, `README.md`.
- `docs/agent-roles.md`, `.codex/agent-roles.md`.
- `.codex/config.toml`, `templates/module/.codex/config.toml`.
- `.codex/agents/comins_orchestrator.toml`, `.codex/agents/comins_planner.toml`.
- `.codex/agents/comins_reviewer.toml`, `.codex/agents/comins_worker.toml`.
- `.codex/agents/comins_explorer.toml`, `.codex/agents/comins_verifier.toml`.
- `.codex/comins-role-installation.json`, `scripts/comins-orchestrator.sh`.
- `templates/module/AGENTS.template.md`, `OSS_LICENSE_POLICY.md` (버전 참조만).
- `.agents/skills/comins-updatemd/references/audit-rubric.md` (기본 Plan 설명만).
- `test/agent-roles.test.mjs`, `test/policy-contract.test.mjs`.
- 이 리포트.

역할 사본·설치 기록은 검토된 Governance 내부 변경을 대상으로
`node scripts/sync-agent-roles.mjs --target <governance-root> --reviewed-migration`
명령으로 갱신했다. 다른 저장소나 개인 역할에 설치 명령을 실행하지 않았다.

## 수행한 검증

- **PASS** — `node --test --test-reporter=tap test/*.test.mjs`: 84/84,
  fail 0, skipped 0. 새 완료 기준, 역할표/설정/설치 해시 일치와 CLI 인자 전달을
  검증한다. CLI 테스트는 가짜 `codex` 실행기로 인자를 수집하며 모델을 호출하지 않는다.
- **PASS** — Python `tomllib`로 기본/템플릿/역할 TOML 12개 구문 검사.
- **PASS** — 기본 설정과 템플릿, 원본과 역할 문서 사본 일치 및 설치 해시 12개 검사.
- **PASS** — 변경 문서의 로컬 링크·앵커 14개 검사.
- **PASS** — `sh -n scripts/comins-orchestrator.sh`, `git diff --check`.
- **PASS** — 지침 인벤토리 실행. 자동 지침 932바이트, 공통 Contract 6,506바이트.
  7개 휴리스틱 항목은 조건부 역할 모델 설명과 감사 기준 설명이며 새 필수 단계로
  판단하지 않았다. 활성 에이전트 측정은 인벤토리의 범위 밖이다.
- **PASS** — 작업 전 스냅샷 대비 다른 모듈·개인 지침 76개 파일이 바이트 단위로
  동일함을 확인했다. Governance 기존 파일 78개도 변경 없이 보존했고 삭제는 없다.
- **환경 차단** — 추가 `quick_validate.py`는 기본 Python과 제공 런타임 모두
  `ModuleNotFoundError: No module named 'yaml'`로 검증 본문 실행 전에 종료했다.
  패키지 설치나 검증기 수정은 수행하지 않았다. 기존 저장소의 관련 스킬 테스트
  6개는 위 전체 테스트에 포함되어 통과했으며 `SKILL.md`와 메타데이터는 변경하지 않았다.

## 잔여 한계와 후속 범위

실제 모델 호출, 낮춘 추론 수준의 품질·지연·사용량 비교, 새 세션의 역할 로딩은
검증하지 않았다. 파일 검증만으로 현재 실행 중인 채팅의 모델·추론 변경을 주장하지 않는다.
추가 스킬 검증기의 실행 환경 문제는 위와 같이 남는다.

다른 모듈 적용과 개인 역할 갱신은 미수행이다. 제품·브라우저·배포·원격 CI 검증은
이번 Governance 지침/설정 작업 범위가 아니므로 실행하지 않았다. 커밋, push,
공개 배포와 자동 문서 커밋·게시 워크플로는 생성하지 않았다.
