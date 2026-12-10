# project-metadata-contract — 작업 계획

- orchestrator: Claude
- 모든 작업은 같은 파일 묶음을 순서대로 다루므로 순차 실행했다(병렬 이득 없음).

| # | 작업 | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 이슈·저장소·읽는 쪽 조사 | Claude | opus | low | - | A | - | 읽기 | done |
| 2 | JSON Schema 정의 | Claude | opus | low | 1 | B | `schema/projects.schema.json` | 검증 스크립트 | done |
| 3 | README 항목 이관 (34개) | Claude | opus | low | 2 | B | `data/projects.json` | `node scripts/validate-projects.mjs` | done |
| 4 | 검증 스크립트와 테스트 | Claude | opus | low | 2 | B | `scripts/validate-projects.mjs`, `scripts/validate-projects.test.mjs` | `node --test scripts/validate-projects.test.mjs` | done |
| 5 | 공개 정책·README·문서 인덱스 | Claude | opus | low | 2 | B | `docs/public-metadata-policy.md`, `README.md`, `docs/README.md` | 수동 확인 | done |

모델 선택 이유: 허브 리더가 띄운 구현 서브에이전트 한 세션에서 처리했다. 작업 규모가 작아 추가 위임을 하지 않았다.
