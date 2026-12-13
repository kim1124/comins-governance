# Claude 메인 역할 정책 반영

- 작업일: 2026-12-13 KST. 범위: Governance와 배포용 템플릿. 모듈별 채택은 포함하지 않는다.
- 근거: 메인테이너 지시. Claude가 메인으로서 Codex CLI에 작업을 지시하고, 조사·계획·리뷰는 교차 검증하며, 작성은 Claude Opus, 문서와 그 외 작업은 Sol/medium이 맡는다.
- 변경: 역할 문서와 설치 사본, Codex 역할 설정, Contract의 모델 구성, 변경 이력, 관련 테스트.

## 모델 표기

지침에는 Sol, Astra, Claude Opus처럼 계열명만 쓴다. Codex CLI 0.177.3은 ChatGPT
로그인에서 `gpt-sol`, `sol`, `gpt-astra`, `astra`를 거부했다. 그래서 설정 파일에는
호출이 확인된 `gpt-6.2-sol`과 기존 `gpt-6-astra`를 쓴다.

## 검증

- `node --test test/*.test.mjs`: 86/86 통과.
- `codex exec`로 두 모델 ID의 호출과 `web_search="live"` 검색 동작을 확인했다.
- Sol/high가 변경을 독립 리뷰했고, Claude가 원문과 대조해 확인한 지적을 반영했다.
- 새 역할 배정의 품질·지연·사용량은 비교하지 않았다. 역할 파일을 새 Codex 세션에서 불러오는 동작도 확인하지 않았다.
