# 박준영 (Junyoung Park) — Developer Productivity & Tooling Engineer

> **개발팀이 반복해서 하는 일을 찾아 도구로 만듭니다.**<br>
> 2017년부터 C#과 .NET으로 설계 검증 소프트웨어를 개발했고, 지금은 게임 개발팀의 내부 도구와 빌드·배포 시스템을 만들고 있습니다.

📍 Pangyo, Korea · 🏢 Smilegate RPG · 🐙 [github.com/jaywapp](https://github.com/jaywapp) · 📝 [기술 블로그](https://jaywapp.tistory.com/)

> 📨 [LinkedIn](https://www.linkedin.com/in/jaywapp16/) · [포트폴리오](https://jaywapp.com/ko/) · [웹 이력서](https://jaywapp.com/ko/resume/)

---

## 🎯 한 줄 소개 (Headline)

**데이터 입력부터 빌드, 배포, 장애 분석까지 사람이 매번 확인하던 절차를 자동화합니다.**

- ✅ **내부 도구** — 기획자가 익숙한 표에서 데이터를 편집하고 입력 오류를 바로 확인할 수 있도록 구현했습니다.
- ✅ **개발 인프라** — 분산된 빌드 작업을 TeamCity에서 연결하고, 여러 사내 웹 도구에 하나의 도메인으로 접근할 수 있게 했습니다.
- ✅ **AI 연동** — 크래시 분석에 AI를 적용하고, 에이전트가 MCP를 통해 형상 관리와 업무 관리 도구를 사용할 수 있도록 연결했습니다.

---

## 🧠 핵심 역량

### 1. AI · Agentic Engineering
- **작업 인계** — Claude Code와 Codex가 Perforce 변경 목록과 검증 결과를 공유하도록 작업 절차를 설계했습니다.
- **분석 도구** — 세션 기록을 로컬에서 탐색하고 작업별 토큰 사용량을 확인하는 도구를 개발했습니다.

### 2. Backend & Desktop Engineering
- **데스크톱** — C#과 WPF로 설계 검증, 데이터 편집, 개발 환경 관리 도구를 구현했습니다.
- **확장성** — 플러그인 구조로 기능을 분리하고, 메모리 매핑 파일을 이용해 별도 프로세스의 데이터를 전달했습니다.

### 3. Full-stack & Cross-platform
- **웹과 모바일** — Next.js와 Flutter로 모임 운영진과 회원이 사용하는 관리 기능을 개발했습니다.
- **권한 관리** — 같은 사용자가 웹과 MCP에서 동일한 권한으로 작업하도록 인증과 권한 검사 로직을 공유했습니다.

---

## 🛠️ 기술 스택

| 구분 | 기술 |
|------|------|
| **AI / LLM** | Claude (Anthropic SDK), Claude Code 플러그인·스킬, MCP, Codex/Cursor 연동, 에이전트 워크플로우 설계 |
| **Languages** | C#, TypeScript, JavaScript, Python, Dart |
| **Backend / Desktop** | .NET, .NET Standard, ASP.NET Core, WPF(MVVM, Prism), IPC(MMF) |
| **Web** | Next.js, React, NextAuth, Drizzle ORM, Recharts |
| **Mobile** | Flutter, Dart |
| **Data / Infra** | PostgreSQL, Supabase, Neon, Firebase, MongoDB, Vercel, GitHub Actions |
| **Tooling** | Git, Perforce, TeamCity, Selenium, NuGet 패키징 |

---

## 🚀 대표 프로젝트

### 1. KeyMan — Windows 개발용 키 관리
> 프로젝트마다 흩어진 API 키를 한곳에서 찾고 스크립트에서도 사용합니다.

- **설계** — 실제 값은 Windows 자격 증명 관리자에 보관하고 GUI, CLI, MCP에서 같은 항목을 관리합니다.
- **배포** — Windows x64용 알파 설치 파일과 체크섬을 제공합니다.
- 🔗 [key-man](https://github.com/jaywapp/key-man)

### 2. p4-harness — Perforce 작업 인계
> Claude Code에서 시작한 변경을 Codex가 이어받을 때 작업 범위와 검증 상태를 함께 전달합니다.

- **흐름** — 파일 편집 전에 체크아웃하고 작업별 변경 목록에 파일을 묶습니다.
- **검증** — 검증 당시의 파일 상태를 저장해 이후 변경 여부를 구분합니다.
- 🔗 [p4-harness](https://github.com/jaywapp/p4-harness)

### 3. CC JSONL Monitor — Claude Code 세션 뷰어
> 원본 JSONL을 직접 읽어야 했던 세션 기록을 브라우저에서 탐색합니다.

- **구현** — Chrome 확장에서 로컬 폴더나 파일을 선택하면 별도 서버 없이 기록을 읽을 수 있습니다.
- 🔗 [cc-jsonl-monitor](https://github.com/jaywapp/cc-jsonl-monitor)

### 4. 경충FC MCP — 동호회 운영 도구 연동
> 운영진이 대화형 도구에서 클럽 데이터를 조회할 때도 웹과 동일한 권한을 적용합니다.

- **구조** — 관리자 API와 MCP 서버가 인증, 권한 검사, 조회 로직을 공유합니다.
- **스택** — TypeScript · Node.js · Supabase · MCP
- 🔗 [gyungchung-mcp](https://github.com/jaywapp/gyungchung-mcp)

### 5. UnrealEditorBridge — UE5와 .NET 간 실시간 통신
> 외부 WPF 도구에서 에디터의 에셋과 변경 이벤트를 확인합니다.

- **설계** — 메모리 매핑 파일로 에셋 스냅샷을 전달하고 링 버퍼에 이벤트를 기록합니다.
- **구조** — 통신 규약, 어댑터, WPF 화면을 분리했습니다.
- 🔗 [UnrealEditorBridge](https://github.com/jaywapp/UnrealEditorBridge)

> **[전체 프로젝트 보기](./README.md)**

---

## 💼 경력

### Smilegate RPG — Developer Productivity & Tooling Engineer
**2023.07 ~ 현재**

- TeamCity 빌드 체인을 구성하고 운영 프로그램의 배포 절차를 자동화했습니다.
- 리버스 프록시로 사내 웹 도구를 단일 도메인에 통합하고 공통 진입 페이지를 만들었습니다.
- 신규 입사자를 Slack 채널에 초대하면 업무 안내, 개발 환경 설정, Perforce 계정 생성 절차가 시작되도록 연동했습니다.
- Claude API로 크래시 분석 시스템을 구축하고, Perforce와 업무 관리 시스템을 MCP로 연결했습니다.

### Pentacube — Windows Client Software Developer
**2017.03 ~ 2023.06**

- 전자 CAD와 PCB 도면을 읽고 설계 규칙 위반을 검사하는 Windows 소프트웨어를 개발했습니다.
- SMT 제조 전 검증 솔루션의 아키텍처를 설계하고 개발을 이끌었습니다.
- 플러그인 구조를 설계하고 FlexLM 기반의 동시 사용 라이선스를 지원했습니다.

---

## 🎓 학력 · 기타

- 아주대학교 소프트웨어학과 · 2010.03 ~ 2017.02
- 정보처리기사
- 📝 [기술 블로그](https://jaywapp.tistory.com/) · 🐙 [GitHub](https://github.com/jaywapp)

---

## 🧭 지향점

> 좋은 도구의 기준은 팀원이 다음 작업을 혼자서도 이어갈 수 있는지입니다.<br>
> 작업에 필요한 정보와 검증 결과가 도구 사이를 오갈 때도 남도록 설계합니다.

<sub>📅 최종 수정: 2026-12-21</sub>
