# 🗂️ Projects — jaywapp

> **Junyoung Park (jaywapp)**의 공개 프로젝트 모음입니다.<br>
> 개발자의 반복 업무를 줄이는 도구를 만듭니다. AI 에이전트의 작업 인계, 세션 분석, 키 관리부터 웹 서비스와 .NET 라이브러리까지 정리했습니다.

📌 [GitHub](https://github.com/jaywapp) · 🌐 [포트폴리오](https://jaywapp.com/ko/) · 📝 [기술 블로그](https://jaywapp.tistory.com/) · 🧑‍💻 [이력서](./RESUME.md)

<br/>

## 🧰 Core Stack

![Claude](https://img.shields.io/badge/Claude_AI-D97757?style=flat-square&logo=anthropic&logoColor=white)
![Anthropic SDK](https://img.shields.io/badge/Anthropic_SDK-191919?style=flat-square&logo=anthropic&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-000000?style=flat-square&logo=modelcontextprotocol&logoColor=white)
![C#](https://img.shields.io/badge/C%23-%23239120.svg?style=flat-square&logo=c-sharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET_8-5C2D91?style=flat-square&logo=.net&logoColor=white)
![WPF](https://img.shields.io/badge/WPF-0078D7?style=flat-square&logo=windows&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

<br/>

---

## 🤖 AI · Agentic Engineering

> Claude Code와 Codex를 실제 작업에 연결하고 실행 기록을 확인하는 도구입니다.

### [p4-harness](https://github.com/jaywapp/p4-harness) — *Perforce 작업 인계*
> 두 에이전트가 같은 변경 목록을 사용하고, 검증 이후 파일이 달라졌는지 확인합니다.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Claude](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

- 편집 전 체크아웃과 작업별 변경 목록 관리
- 파일 상태와 검증 결과를 함께 기록해 에이전트 간 인계 지원

---

### [cc-jsonl-monitor](https://github.com/jaywapp/cc-jsonl-monitor) — *Claude Code 세션 뷰어*
> 로컬 JSONL 파일을 Chrome에서 열어 세션 기록을 탐색합니다.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)

- Chrome 확장에서 서버 없이 폴더·파일 연결
- 파일 트리에서 기록을 선택하고 최근 연결 복원

---

### [task-token-meter](https://github.com/jaywapp/task-token-meter) — *작업별 토큰 사용량*
> Claude Code와 Codex CLI에서 방금 끝난 작업이 사용한 토큰을 집계합니다.

![.NET](https://img.shields.io/badge/.NET-5C2D91?style=flat-square&logo=.net&logoColor=white)

- 로컬 사용 기록에서 입력·출력·캐시 사용량 구분
- 프롬프트와 메시지 본문을 따로 저장하지 않는 Windows CLI

---

### [AI Usage Dashboard](https://github.com/jaywapp/AiUsageWidget) — *로컬 AI 사용량 대시보드*
> Claude Code와 Codex CLI의 로컬 기록을 읽어 기간별, 모델별 토큰 사용량을 비교합니다.

- [Windows 설치 파일과 ZIP 다운로드](https://github.com/jaywapp/AiUsageWidget/releases)

---

### [TimeTree MCP](https://github.com/jaywapp/TimeTree-MCP) — *비공식 개인용 일정 연동*
> [원본 서버](https://github.com/ehs208/TimeTree-MCP)를 포크해 AI 도구가 일정을 조회할 때 쓸 수 있는 읽기 전용 모드를 추가했습니다.

- [읽기 전용 모드와 시간대 기본값](https://github.com/jaywapp/TimeTree-MCP/pull/4)
- [동시 요청 간 로그인 작업 공유](https://github.com/jaywapp/TimeTree-MCP/commit/5afafcdc0c80b1de4627049a4bd7c9bacd46a1cd)
- 비공식 API를 사용하므로 서비스 변경에 따라 동작이 달라질 수 있습니다.

---

### [AssetManagement](https://github.com/jaywapp/asset-management) — *Family Asset Management*
> Claude SDK로 자산 데이터를 분석·해설하는 **가족 자산관리 AI 대시보드**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Anthropic SDK](https://img.shields.io/badge/Anthropic_SDK-191919?style=flat-square&logo=anthropic&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=flat-square&logo=drizzle&logoColor=black)
![Neon](https://img.shields.io/badge/Neon_Postgres-00E599?style=flat-square&logo=postgresql&logoColor=white)

- `@anthropic-ai/sdk` 기반 자산 분석·리포트 자동 생성
- Next.js App Router + NextAuth 인증, Drizzle ORM + Neon(Serverless Postgres)
- `yahoo-finance2` 시세 연동, Recharts 시각화 / Vercel 배포

---

### [claude-buffett](https://github.com/jaywapp/claude-buffett) ⭐ — *AI 투자 분석*
> Claude AI 기반 **주식 투자 분석 자동화 시스템** — 종목 분석·일간/주간 시장 리포트 자동 작성

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Claude](https://img.shields.io/badge/Claude_AI-D97757?style=flat-square&logo=anthropic&logoColor=white)

- 요청·일간·주간 리포트를 마크다운으로 자동 생성하는 파이프라인
- GitHub Pages 웹 뷰어에서 리포트 열람

---

### [jaywapp-marketplace](https://github.com/jaywapp/jaywapp-marketplace) — *AI 플러그인 마켓플레이스*
> Claude Code 플러그인 · MCP 서버 · Codex · Cursor 확장을 등록·공유하는 **통합 마켓플레이스**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![MCP](https://img.shields.io/badge/MCP-000000?style=flat-square&logo=modelcontextprotocol&logoColor=white)

- 플러그인 공통 메타데이터 스키마 + 멀티 런타임(`.claude-plugin` / `.codex-plugin` / `.cursor-plugin`)
- `validate-plugin` 스키마 검증 + `build-registry`로 `registry.json` 자동 빌드

---

### [claude-plugin-qa](https://github.com/jaywapp/jaywapp-marketplace/tree/master/plugins/qa-workflow) — *QA 워크플로우 자동화*
> Claude for Chrome QA 리포트를 받아 **리포트 저장 → 태스크 분리 → 서브에이전트 실행 → GitHub PR 생성**까지 자동화하는 Claude Code 플러그인

![Claude](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

- `/qa` 슬래시 커맨드 한 번으로 QA 결과를 코드 수정 PR까지 연결
- 우선순위 분류(🔴 버그 / 🟡 UI / 🟢 기타) 후 서브에이전트 기반 자동 수정

---

### [claude-skills](https://github.com/jaywapp/claude-skills) — *개인 Claude 스킬 모음*
> 반복 작업을 표준화한 개인용 **Claude Code 스킬** 라이브러리

![Claude](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

- 각 스킬은 독립 `SKILL.md` 본체로 구성, `~/.claude/skills/`에 복사해 사용

---

### [AIInstaller](https://github.com/jaywapp/jaywapp-toy-projects-csharp/tree/master/src/AIInstaller) — *AI CLI 부트스트래퍼*
> Windows에서 **Claude Code / Codex CLI 설치·로그인·규칙 파일 생성**을 한 번에 처리하는 WPF 마법사

![C#](https://img.shields.io/badge/C%23-%23239120.svg?style=flat-square&logo=c-sharp&logoColor=white)
![.NET 8](https://img.shields.io/badge/.NET_8-5C2D91?style=flat-square&logo=.net&logoColor=white)
![WPF](https://img.shields.io/badge/WPF-0078D7?style=flat-square&logo=windows&logoColor=white)
![Prism](https://img.shields.io/badge/Prism-orange?style=flat-square)

- 설치 상태 확인 → 자동 설치 → 로그인 연결 → `RULE.md` / `CLAUDE.md` / `AGENTS.md` 생성
- CLIAdapters 구조로 Claude·Codex별 감지·설치 로직 분리

---

### [AICodeReviewRequester](https://github.com/jaywapp/jaywapp-toy-projects-csharp/tree/master/src/AICodeReviewRequester) — *AI 코드 리뷰 자동화*
> AI 코드 리뷰 요청을 자동화하는 C# 도구

![C#](https://img.shields.io/badge/C%23-%23239120.svg?style=flat-square&logo=c-sharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-5C2D91?style=flat-square&logo=.net&logoColor=white)

<br/>

---

## 🌐 Web · Full-stack 제품

### [Crewith](https://github.com/jaywapp/crewith) — *크루/팀 운영 웹·앱 솔루션*
> 관리자 웹과 모바일 앱에서 구성원, 회비, 일정, 공지사항을 관리합니다.

![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

- 기획(브리프·요구사항·MVP·로드맵)부터 설계(데이터 모델·API·UI·Firebase 보안 규칙), QA 체크리스트까지 **전 산출물 문서화**

---

### [squad-maker](https://github.com/jaywapp/squad-maker) — *축구 스쿼드 메이커*
> 라인업을 짜고 공격 패턴을 **GIF로 만들어 공유**하는 웹앱

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

- 5~11인제 포메이션 프리셋·드래그 배치·PNG 내보내기
- 공격 패턴 경로 그리기 → ease-in-out 애니메이션 → 단일/연속 GIF 저장

---

### [K리그 이적현황 데이터 보드](https://github.com/jaywapp/kleague-transfers) — *프로축구 이적 정보*
> K리그1·2 구단별 영입과 방출, 코칭스태프 변동을 한눈에 비교하는 웹앱

- 공식 발표, 언론 보도, 미확인 소문을 구분하고 구단별로 필터링
- [이적현황 보기](https://k-league-transfers.kr/)

---

### 축의함 — *축의금 계산기*
> 하객은 관계와 식대, 참석 인원에 맞춰 축의금을 추천받고 예비부부는 예식 비용을 계산하는 웹앱

- [축의금 계산하기](https://blessbox.vercel.app/)

---

### [동네화폐 지도](https://gift-certificate-map.vercel.app/) — *성남사랑상품권 가맹점 찾기*
> 경기도 가맹점 데이터를 바탕으로 성남사랑상품권을 쓸 수 있는 가게를 지역과 업종별로 검색합니다.

---

### 경충FC — *동호회 운영 서비스*

| Repository | 역할 | 스택 |
|-----------|------|------|
| [gyungchung-mcp](https://github.com/jaywapp/gyungchung-mcp) | 기존 웹 권한을 공유하는 관리자 API와 MCP 서버 | TypeScript · Supabase |
| [gyungchung-releases](https://github.com/jaywapp/gyungchung-releases) | 회원용 앱 다운로드 및 설치 안내 | Android |

---

### 위치 기반 React 서비스

| Repository | 설명 | 스택 |
|-----------|------|------|
| [proto-shop-finder](https://github.com/jaywapp/jaywapp-toy-projects-web/tree/master/src/proto-shop-finder) | 현재 위치를 기준으로 판매점 검색 | React · Kakao Map |
| [sijang-2-manchan](https://github.com/jaywapp/jaywapp-toy-projects-web/tree/master/src/sijang-2-manchan) | 전국 전통시장 맛집 정보 조회 | React · Kakao Map |

<br/>

---

## 📱 Mobile · Cross-platform (Flutter / Dart)

### [BabyRecorder](https://github.com/jaywapp/jaywapp-toy-projects-web/tree/master/src/baby-recorder) ⭐
> Google Nest Hub **음성 명령**으로 아기 육아 기록을 Google 스프레드시트에 자동 저장하는 스마트 육아 도우미

![Dart](https://img.shields.io/badge/Dart-0175C2?style=flat-square&logo=dart&logoColor=white)
![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-34A853?style=flat-square&logo=google-sheets&logoColor=white)

| Repository | 설명 |
|-----------|------|
| [be-my-colleague](https://github.com/jaywapp/jaywapp-toy-projects-web/tree/master/src/be-my-colleague) | Flutter 기반 동료 매칭 서비스 |
| [jaywapp-dart-google-sheet](https://github.com/jaywapp/jaywapp-toy-projects-web/tree/master/src/jaywapp-dart-google-sheet) | Dart용 Google Sheets 연동 패키지 |

<br/>

---

## 🖥️ Desktop Applications (C# / .NET / WPF)

### [KeyMan](https://github.com/jaywapp/key-man) — *Windows 개발용 키 관리*
> 여러 프로젝트의 API 키를 Windows 자격 증명 관리자에 보관합니다.

![C#](https://img.shields.io/badge/C%23-%23239120.svg?style=flat-square&logo=c-sharp&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-5C2D91?style=flat-square&logo=.net&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-000000?style=flat-square&logo=modelcontextprotocol&logoColor=white)

- GUI에서 서비스·환경별 검색, CLI에서 스크립트 연동, MCP에서 목록 조회 및 복사
- Windows x64용 알파 설치 파일과 체크섬 제공

---

### [UnrealEditorBridge](https://github.com/jaywapp/UnrealEditorBridge)
> UE5 에디터에서 외부 .NET·WPF 도구로 에셋 정보와 변경 이벤트를 전달하는 **공유 메모리 기반 IPC 브리지**

![C#](https://img.shields.io/badge/C%23-%23239120.svg?style=flat-square&logo=c-sharp&logoColor=white)
![.NET 8](https://img.shields.io/badge/.NET_8-5C2D91?style=flat-square&logo=.net&logoColor=white)
![Unreal Engine](https://img.shields.io/badge/UE5-0E1128?style=flat-square&logo=unrealengine&logoColor=white)

- Memory-Mapped File(MMF) 기반 단방향 IPC — 에셋 스냅샷(최대 4MB), Ring Buffer 이벤트 스트림(6,144 슬롯), Heartbeat 모니터링
- Protocol / Adapter / WPF 3계층 분리

| Repository | 설명 | 스택 |
|-----------|------|------|
| [TeamCityMayor](https://github.com/jaywapp/jaywapp-libs/tree/master/src/TeamCityMayor) | TeamCity CI/CD 파이프라인 관리 도구 | C# / WPF |
| [FMRookieScouter](https://github.com/jaywapp/jaywapp-toy-projects-csharp/tree/master/src/FMRookieScouter) | Football Manager 유망주 정보 조회 | C# / WPF |
| [Jaywapp.Toasket](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Toasket) | 프로토/토토 구매 내역 관리·통계 (Selenium 수집) | C# / WPF |

<br/>

---

## 📦 .NET Libraries & Packages

| Repository | 설명 | 스택 | NuGet |
|-----------|------|------|-------|
| [Jaywapp.Infrastructure](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Infrastructure) | 필터링·헬퍼·확장 메서드 공통 라이브러리 | C# / netstandard2.0 | – |
| [Jaywapp.Slack](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Slack) | Slack Web API (Block Kit) .NET 래퍼 | C# / netstandard2.1 | ✅ |
| [Jaywapp.Wpf](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Wpf) | WPF Converter · Helper 공통 패키지 | C# / WPF | ✅ |
| [Jaywapp.UI](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.UI) ⭐ | 커스텀 WPF UI 컴포넌트 | C# / WPF | – |
| [Jaywapp.Graphic.Geometry](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Graphic.Geometry) | 2D 그래픽 지오메트리 유틸리티 | C# | – |
| [Jaywapp.Algorithm](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Algorithm) | 알고리즘 구현 라이브러리 | C# | – |

<br/>

---

## 🔧 Utilities & Tools

| Repository | 설명 | 스택 |
|-----------|------|------|
| [Jaywapp.AppendableFilter](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.AppendableFilter) | 키워드 입력에 따라 후보를 줄여가는 목록 필터 컴포넌트 | C# |
| [Jaywapp.Utility.BuilderWizard](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Utility.BuilderWizard) | Builder 패턴 객체 생성을 돕는 Wizard 다이얼로그 | C# / WPF |
| [ExcelToResxConverter](https://github.com/jaywapp/ExcelToResxConverter) | Excel → .resx 리소스 파일 변환기 | C# |

<br/>

---

## 📚 Study & Reference

| Repository | 설명 |
|-----------|------|
| [csharp-tip](https://github.com/jaywapp/csharp-tip) | C# 개발 팁 모음집 |
| [Jaywapp.Algorithm.KMP](https://github.com/jaywapp/jaywapp-libs/tree/master/src/Jaywapp.Algorithm.KMP) | KMP 문자열 검색 알고리즘 예제 |
| [reverse-proxy-tutorial](https://github.com/jaywapp/reverse-proxy-tutorial) | YARP로 여러 웹앱을 한 도메인에 연결하는 예제 |
| [wiki](https://github.com/jaywapp/wiki) | [기술 위키 읽기](https://jaywapp-wiki.vercel.app/) · 개발 도구, AI 활용법과 문제 해결 기록 |

<br/>

---

## 🧾 프로젝트 메타데이터 계약

포트폴리오와 GitHub 프로필이 함께 쓸 수 있는 공개 프로젝트 정보는 [`data/projects.json`](./data/projects.json)에 있습니다. 대표 프로젝트는 저장소 단위로 기록하고, 통합 저장소의 개별 도구는 위 표에서 각 폴더로 연결합니다.

- 스키마: [`schema/projects.schema.json`](./schema/projects.schema.json) — 고유 `id`, 공개 범위(`visibility`), 상태(`status`), 저장소·서비스·릴리스 링크, 확인된 기능과 예정 기능을 나눠 관리합니다.
- 공개 정책: [`docs/public-metadata-policy.md`](./docs/public-metadata-policy.md) — 이 파일의 값은 모두 공개됩니다. 비공개 정보는 처음부터 넣지 않습니다.
- 검증 (Node 18+, 의존성 없음):

```sh
node scripts/validate-projects.mjs
node --test scripts/validate-projects.test.mjs
```

<br/>

---

<div align="center">
  <a href="https://github.com/jaywapp">
    <img src="https://github-readme-stats.vercel.app/api?username=jaywapp&show_icons=true&theme=default&hide_border=true" />
  </a>
</div>

<sub>📅 마지막 동기화: 2026-12-21 · 공개 저장소와 통합 저장소의 프로젝트 폴더를 연결했습니다.</sub>
