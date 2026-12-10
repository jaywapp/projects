# project-metadata-contract — 설계

## 파일 구조

| 파일 | 역할 |
|---|---|
| `data/projects.json` | 공개 프로젝트 메타데이터. 목표는 단일 기준 데이터이지만, 지금은 README와 내용이 겹치고 읽는 쪽이 없다 |
| `schema/projects.schema.json` | JSON Schema (draft 2020-12) |
| `scripts/validate-projects.mjs` | 스키마 검증 + 계약 규칙 검사. 의존성 없음 |
| `scripts/validate-projects.test.mjs` | `node:test` 기반 검증기 테스트 |
| `docs/public-metadata-policy.md` | 공개 정책 |

## 형식 선택

- JSON을 초안으로 택했다. 상태 값 6개와 카테고리 7개도 초안이며, 읽는 쪽이 생길 때 다시 정할 수 있다. Next.js(TypeScript) 포트폴리오가 `import`나 raw URL로 바로 읽을 수 있고, Node 기본 기능만으로 파싱된다.
- YAML·Markdown front matter는 사람이 쓰기 편하지만 파서 의존성이 필요하다. 이 저장소에는 `package.json`도 없어서 의존성을 새로 들이지 않는 쪽을 택했다.
- 기존 `README.md`는 그대로 두고 사람이 읽는 화면으로 유지한다. README 자동 생성은 이번 범위가 아니다.

## 스키마 요지

- 최상위: `schemaVersion`(현재 `1`), `projects` 배열.
- 항목 필수 필드: `id`(kebab-case), `name`, `visibility`(`public`|`private`), `status`(`operating`|`released`|`alpha`|`in-development`|`discontinued`|`unknown`), `category`, `summary`, `techStack`, `links{repository, service, release}`, `features{confirmed, planned}`, `lastUpdated`(YYYY-MM|null), `lastVerifiedAt`(YYYY-MM-DD|null).
- 선택 필드: `group`(여러 저장소로 된 제품 묶음), `featured`, `evidence[{label,url}]`.
- `additionalProperties: false`로 정의되지 않은 필드(내부 메모 등)가 들어오지 못하게 한다.
- 링크는 `https://`만 허용한다.

## 스키마 밖 계약 규칙 (검증 스크립트)

- `id` 중복, 저장소 링크 중복 금지.
- `visibility: private`이면 `links.repository`는 `null`이고, 서비스·릴리스·근거 링크에도 저장소 호스트 주소를 쓸 수 없다.
- `status: operating`이면 `links.service` 필수, `released`이면 `links.repository` 또는 `links.release` 필수.
- 같은 기능이 `confirmed`와 `planned`에 동시에 있으면 안 된다.
- 모든 문자열 값에서 금지 패턴 검사: 개인 키, GitHub·API·AWS·Google·Slack 토큰, JWT, `password=` 류 할당, `http://`, localhost·사설 IP·내부 도메인, 로컬 경로, 이메일, 휴대전화 번호.

## 대안과 트레이드오프

- `ajv` 같은 검증 라이브러리: 표준 준수가 완전하지만 의존성과 `package.json`이 생긴다. 대신 스크립트는 스키마에 쓴 키워드만 지원하고, 시작할 때 스키마 전체를 훑어 모르는 키워드가 있으면 실패하게 해 조용히 무시되는 일을 막았다.
- 비공개 저장소 이름 금지 목록: 공개 저장소에 비공개 이름을 적는 것 자체가 노출이라 두지 않았다.

## 호환성

- 읽는 쪽 두 저장소는 이 저장소의 파일 내용을 읽지 않는다. 새 파일만 추가하고 `README.md`의 기존 내용은 바꾸지 않으므로 깨지는 곳이 없다.
- 이후 포트폴리오가 이 데이터를 쓰려면 `data/projects.json`을 raw URL이나 빌드 시 복사로 읽으면 된다. 그 전환은 별도 작업이다.

## 검증 전략

- `node scripts/validate-projects.mjs` — 실제 데이터 검사.
- `node --test scripts/validate-projects.test.mjs` — 규칙별 실패 사례 테스트.
