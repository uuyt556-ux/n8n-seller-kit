# n8n 셀러 자동화 키트 v1.0
## 한글 실전 설치·연동 가이드 — 비개발자가 15분 만에 첫 자동화까지

> **발행** 원철프로그램연구소 · **버전** v1.0 · **대상** 셀러·1인 사업자·비개발자
>
> 이 가이드는 `n8n 셀러 자동화 키트 v1.0`에 포함된 워크플로우 JSON 5종을
> **내 컴퓨터나 n8n Cloud에서 직접 설치하고, API 키를 연결해 실행**할 수 있도록
> 순서대로 안내합니다. 모든 화면 이름과 입력값은 그대로 따라 하기만 하면 됩니다.

---

## 0. 이 키트에 들어 있는 것

| 구성품 | 파일 | 설명 |
|---|---|---|
| 워크플로우 01 | `workflows/01-rss-morning-briefing.json` | RSS 아침 브리핑 — 뉴스·트렌드를 3줄로 요약해 텔레그램·이메일 발송 |
| 워크플로우 02 | `workflows/02-keyword-blog-draft.json` | 키워드 → 블로그 초안 (제목·메타설명·본문·해시태그) 자동 작성 + 시트 저장 |
| 워크플로우 03 | `workflows/03-order-inquiry-alert.json` | 신규 주문·문의 Webhook 수신 → 긴급/일반 분기 → 텔레그램·Slack + 시트 기록 |
| 워크플로우 04 | `workflows/04-email-cs-auto-draft.json` | 고객 문의 메일 AI 분류(주문/배송/환불/협업/기타) + 카테고리별 답장 초안 |
| 워크플로우 05 | `workflows/05-shorts-script-factory.json` | 쇼츠 대본 공장 — 주제만 넣으면 훅·40초 대본·해시태그까지 |
| 설치 가이드 | `guide/n8n-seller-kit-guide.md` · `.pdf` | 지금 읽고 있는 문서 |
| 쇼케이스 페이지 | `index.html` | 흐름도·JSON 미리보기·절약 계산기·요금표 |
| 판매 세팅 패키지 | `kmong-sales-pack.md` | 크몽 판매 제목·상세페이지 카피 (판매자용) |

### 1분 요약 — 전체 순서

1. **n8n 준비** — 무료 Docker 설치(10분) 또는 n8n Cloud 가입(5분) → **1장**
2. **JSON 가져오기** — `Import from File`로 워크플로우 5종 추가 → **2장**
3. **API 키 연결** — Gemini(Header Auth) · 텔레그램 · 구글 시트 · Gmail · Slack → **3장**
4. **테스트 실행** — `Execute workflow`로 한 번 돌려 결과 확인 → **4장**
5. **Active 켜기** — 이제 매일 정해진 시간에 알아서 실행 → **4장**

> 💡 **모르는 용어가 나오면** 5장 "자주 나는 오류 5가지"와 6장 "예상 비용"을 먼저 봐도 좋습니다.
> 막히면 가이드 마지막의 "고객 지원 범위"를 확인하세요.

---

## 1. n8n 시작하기

n8n(엔엔)은 노코드 업무 자동화 도구입니다. 내 컴퓨터나 서버에 **무료로 직접 설치(셀프호스팅)** 하거나,
**n8n Cloud**에 가입해 바로 쓸 수 있습니다. 둘 중 편한 한 가지를 고르세요.

### 1-1. 두 가지 방법 비교

| 항목 | 무료 셀프호스팅 (Docker) | n8n Cloud (가입형) |
|---|---|---|
| 비용 | n8n 자체 **0원** (전기값·VPS 별도) | 무료 체험 후 **유료 구독** (월 €20~ 내외, 플랜·환율에 따라 다름) |
| 설치·관리 | 명령 2줄, 업데이트는 직접 | 가입만 하면 끝, 업데이트 자동 |
| PC를 꺼도 실행 | 아니요 — 켜 둔 PC나 VPS 필요 | 네 — 클라우드에서 24시간 실행 |
| 시간대 설정 | 명령에 `TZ=Asia/Seoul` 포함 | 설정에서 `Asia/Seoul` 확인 |
| 추천 대상 | 비용을 0원으로 시작하고 싶은 분 | 서버 관리 없이 바로 쓰고 싶은 분 |

### 1-2. 방법 A — 무료 셀프호스팅 (Docker, 약 10분)

**준비물:** 인터넷, Docker Desktop(개인 사용 무료)

1. `https://www.docker.com/products/docker-desktop/` 에서 **Docker Desktop**을 내려받아 설치합니다.
   (윈도우는 WSL 2 설치를 함께 안내해 주니 "OK"를 눌러 따라가면 됩니다.)
2. 설치가 끝나면 **터미널**(맥: `터미널` 앱) 또는 **PowerShell**(윈도우: 시작 메뉴에서 `PowerShell`)을 엽니다.
3. 아래 두 줄을 그대로 붙여넣고 **Enter**를 누릅니다.

```bash
docker volume create n8n_data
docker run -d --name n8n -p 5678:5678 -e TZ=Asia/Seoul -e GENERIC_TIMEZONE=Asia/Seoul -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

> ⚠️ 위 명령의 `-e TZ=Asia/Seoul -e GENERIC_TIMEZONE=Asia/Seoul` 부분은 **꼭 지우지 마세요.**
> 이 설정이 없으면 스케줄이 한국 시간보다 9시간 늦게 돌아갑니다.

4. 명령이 끝나면 브라우저에서 **`http://localhost:5678`** 으로 접속합니다.
5. 첫 화면에서 **관리자 계정**(이메일·비밀번호)을 만들고, 회사 정보는 아무거나(개인 이름) 적고 넘어갑니다.
6. 설정(Settings)에서 **Timezone**이 `Asia/Seoul`인지 확인합니다.

**자주 쓰는 Docker 명령**

| 하고 싶은 일 | 명령 |
|---|---|
| 멈추기 | `docker stop n8n` |
| 다시 켜기 | `docker start n8n` |
| 로그 보기 | `docker logs n8n` |
| 최신 버전으로 업데이트 | `docker stop n8n` → `docker rm n8n` → `docker pull docker.n8n.io/n8nio/n8n` → 위 `docker run` 명령 다시 실행 (데이터는 `n8n_data` 볼륨에 그대로 남습니다) |

**컴퓨터를 꺼도 돌아가게 하려면**

- ① 켜 두는 PC를 절전 안 함으로 설정해 그대로 쓰거나,
- ② 월 5천~1만 원대의 저렴한 VPS(가상 서버)에 위 Docker 명령을 똑같이 실행하거나,
- ③ n8n Cloud로 갈아타면 됩니다. (워크플로우는 JSON을 다시 가져오면 그대로 옮겨집니다.)

### 1-3. 방법 B — n8n Cloud (약 5분)

1. `https://n8n.io/cloud/` 또는 `https://app.n8n.cloud` 에서 **Start free trial**을 누르고 이메일로 가입합니다.
2. 워크스페이스가 만들어지면 왼쪽 **Settings → Timezone**을 `Asia/Seoul`로 확인합니다.
3. 왼쪽 **Workflows → Create Workflow**를 눌러 편집 화면을 엽니다.

> 💰 **정직하게 말씀드리면**: n8n Cloud는 무료 체험이 끝나면 유료 구독입니다(플랜·환율에 따라 월 3만 원 안팎).
> 비용을 0원으로 시작하려면 방법 A(Docker)를 고르세요.

---

## 2. 워크플로우 JSON 가져오기 (Import)

이제 키트의 JSON 파일 5개를 n8n에 넣습니다. **한 번에 1개씩** 가져오면 됩니다.

### 2-1. 가져오는 방법

1. n8n 화면에서 새 워크플로우를 연 상태에서, **오른쪽 위 `…`(점 3개) 메뉴**를 누릅니다.
2. **`Import from File…`** 을 선택합니다.
3. 파일 선택 창에서 `workflows` 폴더의 JSON 파일을 고릅니다.
   - `01-rss-morning-briefing.json` → 캔버스에 노드 11개와 안내 메모가 나타납니다.
   - `02-keyword-blog-draft.json`
   - `03-order-inquiry-alert.json`
   - `04-email-cs-auto-draft.json`
   - `05-shorts-script-factory.json`
4. **`Ctrl+S`(맥은 `Cmd+S`)** 또는 오른쪽 위 **Save** 버튼을 눌러 저장합니다.
5. 2~5번을 반복해 5개를 모두 가져옵니다.

> 💡 가져온 직후 워크플로우는 **Active가 꺼진 상태**입니다. 자격증명(API 키)을 다 연결하고
> 테스트까지 끝난 뒤에 켜세요. 그래야 잘못된 설정으로 외부에 알림이 나가는 일이 없습니다.

### 2-2. 가져온 화면에서 먼저 볼 것

- **노란색 메모(Sticky Note)** — 왼쪽 위에 그 워크플로우의 준비물 요약이 적혀 있습니다.
- **노드 이름** — 한국어로 되어 있고, 아무 노드나 **더블클릭**하면 아래쪽에 **노드 설명(Notes)** 이 보입니다.
  여기에 `🔑 자격증명`, `REPLACE_WITH_...` 같은 할 일이 적혀 있습니다.
- **빨간색/주황색 점이 있는 노드** — 아직 자격증명이나 값이 비어 있다는 표시입니다.

### 2-3. 구글 시트 머리글 미리 준비 (02 · 03 · 05)

02·03·05번 워크플로우는 구글 시트를 읽고 씁니다. `sheets.google.com`에서 새 스프레드시트를 만든 뒤,
아래 **탭 이름**과 **1행 머리글**을 정확히(띄어쓰기까지 똑같이) 만들어 두세요.

**02 · 블로그 초안 — 탭 이름 `키워드`**

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| 키워드 | 상태 | 제목 | 메타설명 | 본문 | 생성일 |

→ 2행부터 **A열에 키워드**, **B열에 `대기`** 라고 적어 두면 됩니다. 나머지는 AI가 채웁니다.

**03 · 주문·문의 — 탭 이름 `주문로그`**

| A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|
| 접수일시 | 구분 | 주문번호 | 고객명 | 상품 | 금액 | 채널 | 내용 | 우선순위 | 처리상태 |

→ 이 시트는 비어 있어도 됩니다. 웹훅으로 들어온 접수가 한 줄씩 쌓입니다.

**05 · 쇼츠 대본 — 탭 이름 `쇼츠`**

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| 주제 | 상태 | 훅 | 대본 | 해시태그 | 생성일 |

→ 2행부터 **A열에 주제**, **B열에 `대기`** 라고 적어 두면 됩니다.

---

## 3. API 키·자격증명 연결

n8n은 자격증명(Credential)을 한 번 만들어 두면 여러 노드에서 **같은 것을 골라 쓰기**만 하면 됩니다.
이 키트가 쓰는 자격증명은 최대 5개입니다.

| 자격증명 | 쓰는 워크플로우 | 만드는 곳 | 비용 |
|---|---|---|---|
| **Header Auth** (AI — Gemini) | 01·02·04·05 | Google AI Studio | 무료 한도 |
| **Telegram** (봇 토큰) | 01·02·03·04·05 | 텔레그램 @BotFather | 무료 |
| **Google Sheets OAuth2** | 02·03·05 | Google Cloud Console | 무료 |
| **Gmail OAuth2** | 01·04 | Google Cloud Console | 무료 |
| **Slack** (봇 토큰) | 03 | Slack API | 무료 |

> 🔒 이 키트의 JSON에는 **실제 키가 전혀 들어 있지 않습니다.** `REPLACE_WITH_...` 라고 적힌 곳만
> 내 값으로 바꾸면 됩니다. 키를 카페·블로그·채팅방에 올리지 마세요.

### 3-1. AI 키 (Google Gemini) → Header Auth

이 키트의 AI 노드는 모두 **Google Gemini의 OpenAI 호환 주소**로 호출합니다.
무료 한도가 있어서 처음 시작하기에 좋습니다.

1. `https://aistudio.google.com/app/apikey` 에 접속해 본인 Google 계정으로 로그인합니다.
2. **Create API key** → **Create API key in new project** 를 누르고, 표시된 `AIza...` 로 시작하는 키를 복사합니다.
3. n8n 왼쪽 메뉴 **Credentials → Add credential** → 검색창에 `Header Auth` 입력 → **Header Auth** 선택.
4. 아래처럼 입력하고 **Save**합니다.

| 항목 | 입력할 값 |
|---|---|
| Credential name | `Gemini API (Header)` (아무 이름이나 괜찮습니다) |
| Name | `Authorization` |
| Value | `Bearer AIza...` ← **Bearer + 공백 한 칸 + 내 키** (예: `Bearer AIzaSyAbc...`) |

5. 이제 AI 노드(`AI 3줄 요약 (Gemini)` 등)를 더블클릭하고, **Credential to connect with**에서
   방금 만든 `Gemini API (Header)`를 고릅니다.

**다른 AI(OpenAI·Upstage 등)를 쓰고 싶다면** — AI 노드를 더블클릭해 두 가지만 바꾸면 됩니다.

- **URL**: OpenAI는 `https://api.openai.com/v1/chat/completions` (Upstage 등 OpenAI 호환 서비스도 같은 방식)
- **JSON Body**의 `model` 값: OpenAI는 `gpt-4o-mini` 같은 모델 이름
- Header Auth의 Value: `Bearer sk-...` (해당 서비스의 키)

### 3-2. 텔레그램 봇 토큰 + 내 chat ID

1. 텔레그램 앱에서 **`@BotFather`** 를 검색해 대화를 시작합니다.
2. `/newbot` → 봇 이름(예: `원철 셀러 알림`) → 사용자 이름(반드시 `bot`으로 끝나야 함, 예: `woncheol_seller_bot`) 입력.
3. BotFather가 `123456789:AAH...` 형태의 **토큰**을 줍니다. 복사해 둡니다.
4. 방금 만든 **내 봇**을 검색해 대화를 열고 **`/start`** 를 한 번 보냅니다. (이걸 안 하면 알림이 가지 않습니다.)
5. 내 **chat ID** 확인 — 브라우저 주소창에 아래 주소를 붙여넣습니다(토큰 자리에 내 토큰).

```
https://api.telegram.org/bot<내 토큰>/getUpdates
```

응답에서 `"chat":{"id":123456789,` 부분의 **숫자**가 내 chat ID입니다.
(찾기 어려우면 텔레그램에서 `@userinfobot` 에게 말을 걸어 `Id: 123456789` 를 확인해도 됩니다.)

6. n8n **Credentials → Add credential → Telegram** → **Access Token**에 3번의 토큰을 붙여넣고 Save.
7. 텔레그램 노드를 더블클릭 → Credential에서 방금 만든 것을 고르고 → **Chat ID** 칸의
   `REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID` 를 5번의 숫자로 바꿉니다.

> 💡 **여러 워크플로우에 같은 chat ID를 쓰므로**, 각 텔레그램 노드마다 Chat ID를 바꿔 주세요.
> (01·02·03·04·05 각각 1~2개씩 있습니다.)

### 3-3. 구글 시트 OAuth2 (가장 손이 많이 가는 단계)

구글 시트는 "내 구글 계정으로 이 시트를 읽고 쓸 수 있게" 허락을 받아야 합니다. 처음 한 번만 하면 됩니다.

#### ① Google Cloud 프로젝트와 API 켜기

1. `https://console.cloud.google.com` 에 접속해 시트와 같은 Google 계정으로 로그인합니다.
2. 위쪽 **프로젝트 선택** → **새 프로젝트** → 이름 `n8n-seller-kit` → **만들기**.
3. 왼쪽 **API 및 서비스 → 라이브러리**에서 아래 두 개를 차례로 검색해 **사용 설정(Enable)** 합니다.
   - `Google Sheets API`
   - `Google Drive API`

#### ② OAuth 동의 화면 만들기

1. **API 및 서비스 → OAuth 동의 화면** → **시작하기** (User Type은 **외부(External)**).
2. 앱 이름 `n8n-seller-kit`, 사용자 지원 이메일과 개발자 연락처 이메일에 **내 이메일**을 넣고 저장합니다.
3. **대상(Audience)** 에서 **테스트 사용자 → ADD USERS** → **내 이메일** 추가.
4. **범위(Scopes)** 는 비워 두어도 됩니다(n8n이 로그인할 때 요청). 저장 후 대시보드로 돌아갑니다.

> ⚠️ **테스트 모드 기간 제한**: OAuth 동의 화면이 "테스트" 상태이면 구글 로그인이 **약 7일마다 풀립니다**.
> 오래 쓰려면 대시보드의 **앱 게시(Publish app)** 를 누르세요. 개인용이면 검증 없이 게시해도 되고,
> 로그인할 때 "Google에서 확인하지 않은 앱" 경고가 나오면 **고급 → n8n-seller-kit(안전하지 않은 페이지)로 이동**을 누르면 됩니다.

#### ③ OAuth 클라이언트 ID 만들기

1. **API 및 서비스 → 사용자 인증 정보 → 사용자 인증 정보 만들기 → OAuth 클라이언트 ID**.
2. **애플리케이션 유형: 웹 애플리케이션**, 이름 `n8n`.
3. **승인된 리디렉션 URI** 에 아래 주소를 추가합니다.

| n8n 실행 방법 | 리디렉션 URI |
|---|---|
| 내 PC/Docker (`localhost:5678`) | `http://localhost:5678/rest/oauth2-credential/callback` |
| n8n Cloud | `https://내-서브도메인.app.n8n.cloud/rest/oauth2-credential/callback` |

> 💡 정확한 주소는 n8n에서 자격증명 창을 열면 **OAuth Redirect URL** 이라고 그대로 보여 줍니다.
> 그 값을 복사해 붙여넣는 것이 가장 안전합니다.

4. **만들기**를 누르고, 표시되는 **클라이언트 ID**와 **클라이언트 보안 비밀**을 복사합니다.

#### ④ n8n에 연결

1. n8n **Credentials → Add credential → Google Sheets OAuth2 API**.
2. **Client ID**, **Client Secret** 에 ③의 값을 붙여넣습니다.
3. **Sign in with Google** → 내 계정 선택 → "허용" (경고가 나오면 고급 → 이동) → "연결됨" 확인 → **Save**.

#### ⑤ 노드에 시트 주소 넣기

1. 시트를 열고 주소창의 주소(`https://docs.google.com/spreadsheets/d/....../edit`)를 **통째로 복사**합니다.
2. n8n에서 02·03·05의 **구글 시트 노드**를 모두 더블클릭해,
   - **Credential**: 방금 만든 Google Sheets 자격증명
   - **Document**의 `REPLACE_WITH_YOUR_GOOGLE_SHEET_ID` 가 들어 있는 URL 값 → 내 시트 주소로 교체
   - **Sheet**: 탭 이름(예: `키워드`)이 맞는지 확인
3. 각 노드마다 바꾸는 곳이 2~3군데입니다. 노드 설명에 🔑 로 표시해 두었습니다.

### 3-4. Gmail OAuth2 (01 이메일 발송 · 04 메일 수신/초안)

3-3에서 만든 **같은 Google Cloud 프로젝트**를 그대로 씁니다.

1. **API 및 서비스 → 라이브러리**에서 `Gmail API` 를 검색해 **사용 설정**.
2. 3-3의 ③에서 만든 OAuth 클라이언트에 리디렉션 URI가 이미 있으면 그대로 씁니다(없으면 추가).
3. n8n **Credentials → Add credential → Gmail OAuth2 API** → **Client ID / Client Secret** 입력 →
   **Sign in with Google** → 허용 → **Save**.
4. 01번의 **Gmail로도 받기 (선택)** 노드: Credential을 고르고, **To**의
   `REPLACE_WITH_YOUR_EMAIL@gmail.com` 을 내 이메일로 바꿉니다. 이메일이 필요 없으면 노드를 삭제하세요.
5. 04번의 Gmail 노드 3개(트리거·초안·읽음)에도 같은 자격증명을 고릅니다.

### 3-5. Slack 봇 토큰 (03번, 선택)

Slack을 안 쓴다면 03번의 Slack 노드 2개를 삭제하면 됩니다(알림은 텔레그램으로 계속 갑니다).

1. `https://api.slack.com/apps` → **Create New App → From scratch** → 앱 이름 `n8n 셀러 알림`, 워크스페이스 선택.
2. 왼쪽 **OAuth & Permissions → Scopes → Bot Token Scopes** 에서 `chat:write` 를 **Add** 합니다.
   (채널 목록을 고르고 싶다면 `channels:read` 도 추가)
3. 위쪽 **Install to Workspace → 허용** → **Bot User OAuth Token**(`xoxb-...`) 복사.
4. n8n **Credentials → Add credential → Slack API** → **Access Token** 에 `xoxb-...` 붙여넣기 → Save.
5. 알림을 받을 Slack 채널을 열고, 채널 주소 끝의 **`C`로 시작하는 ID**(예: `C01234ABCDE`)를 복사합니다.
   - 채널에 봇을 초대해야 합니다: 채널에서 `/invite @n8n 셀러 알림`.
6. 03번 Slack 노드를 더블클릭 → Credential 선택 → **Channel**의
   `REPLACE_WITH_YOUR_SLACK_CHANNEL_ID` 를 5번의 채널 ID로 바꿉니다.

---

## 4. 테스트 실행 → Active 켜기

### 4-1. 공통 순서

1. 워크플로우를 연 상태에서 화면 아래 가운데 **`Execute workflow`** 버튼을 누릅니다.
2. 노드들이 초록색 체크로 하나씩 지나갑니다. **빨간색이 뜬 노드를 더블클릭**하면 오른쪽에 오류 메시지가 보입니다.
3. 결과 확인: 노드를 더블클릭 → **OUTPUT** 탭(오른쪽 패널)에서 만들어진 데이터를 봅니다.
4. 성공하면 오른쪽 위 **Active** 스위치를 켜고 **Save**합니다.

> 💡 `Execute workflow`는 **지금 한 번만** 실행하는 테스트입니다. Active를 켜야 스케줄·트리거가 자동으로 돕니다.

### 4-2. 워크플로우별 테스트 포인트

**01 · RSS 아침 브리핑**

- 먼저 `기사 정리·중복 제거·최신 15건` 노드의 OUTPUT에 `count`가 1 이상인지 봅니다. (인터넷이 되는지 확인)
- `AI 3줄 요약 (Gemini)` 노드가 401/429로 멈추면 3-1의 Header Auth(`Bearer ` 포함)와 무료 한도를 확인하세요.
- 텔레그램 메시지가 실제로 오는지 확인합니다. 안 오면 5장 오류 3번.
- 실행 시간을 바꾸려면 첫 노드 `매일 아침 8시 실행`을 더블클릭 → Hour/Minute 변경.

**02 · 키워드 → 블로그 초안**

- 시트에 키워드 한 줄과 상태 `대기`를 넣고 실행합니다. 잠시 뒤 같은 행에 제목·메타설명·본문이 찬하면 성공입니다.
- `시트에 초안 저장·상태 변경` 노드가 "Unable to parse range" 오류를 내면 탭 이름이 `키워드`인지, 1행 머리글이 정확한지 확인하세요.

**03 · 주문·문의 즉시 알림 (Webhook 테스트)**

1. `Execute workflow`를 누른 상태(테스트 대기 중)에서, PowerShell·터미널 또는 Postman으로 아래 요청을 보냅니다.

```bash
curl -X POST http://localhost:5678/webhook-test/seller-order-inquiry \
  -H "Content-Type: application/json" \
  -d '{"type":"주문","name":"홍길동","product":"제주 감귤 5kg","amount":29900,"message":"내일 오전까지 받고 싶어요","orderNo":"20261228-0001","channel":"스마트스토어"}'
```

2. n8n Cloud라면 `http://localhost:5678` 대신 `https://내-서브도메인.app.n8n.cloud` 을 씁니다.
3. 메시지에 "환불·파손·급해·당일" 같은 단어가 있거나 금액이 10만 원 이상이면 **긴급(🚨)**, 아니면 **일반(🔔)** 으로 갑니다.
4. 시트 `주문로그`에 한 줄이 생겼는지 확인합니다.
5. Active를 켠 뒤에는 **운영 주소** `/webhook/seller-order-inquiry` (테스트 주소의 `-test` 제거)를 사용합니다.

**04 · 고객 문의 메일 AI 분류 + 답장 초안**

- 내 메일 주소로 "환불 문의" 예시 메일을 한 통 보낸 뒤 `Execute workflow`를 누릅니다.
- `카테고리별 분기 (Switch)` 노드에서 실행된 갈래(주문/배송/환불/협업/기타)를 확인합니다.
- Gmail **임시보관함(Drafts)** 에 답장 초안이 생기면 성공입니다. **자동으로 발송되지 않습니다.**
- 특정 메일만 잡고 싶으면 `새 고객 문의 메일 감지 (Gmail)` 노드 → Filters → `q` 칸에 예: `subject:문의` 또는 `from:고객@주소`.

**05 · 쇼츠 대본 공장**

- 시트 `쇼츠` 탭에 주제 한 줄 + 상태 `대기` → 실행 → `대본` 열과 텔레그램으로 대본이 오는지 확인합니다.

### 4-3. 스케줄 시간 바꾸기

- 01: 매일 08:00 / 02: 매일 10:00 / 05: 매일 18:00 (모두 한국 시간)
- 첫 노드(`매일 … 실행`)를 더블클릭 → **Trigger at Hour / Minute** 를 바꾸면 됩니다.
- 평일에만 돌리고 싶다면 `Days`를 `Every Weekday`로 바꾸면 됩니다.

---

## 5. 자주 나는 오류 5가지와 해결법

### 오류 ① `401 Unauthorized` / `Invalid API key` — AI 노드

- **원인 1**: Header Auth의 Value에 `Bearer` 를 빼먹음 → `Authorization` / `Bearer AIza...` (**Bearer 뒤 공백 한 칸** 필수)
- **원인 2**: 키 앞뒤에 공백·줄바꿈이 섞임 → Value 칸을 비우고 다시 붙여넣기
- **원인 3**: 키를 회수(삭제)했거나 다른 프로젝트의 키 → AI Studio에서 새 키를 만들어 교체
- **원인 4**: `429 Too Many Requests` (무료 한도 초과) → 잠시 후 다시 실행하거나, 다른 모델(`gemini-2.5-flash-lite`)로 바꾸거나 유료 전환

### 오류 ② Google Sheets — `The caller does not have permission` / `Unable to parse range` / `Could not find document`

- **탭 이름**이 틀린 경우가 가장 많습니다. `키워드`, `주문로그`, `쇼츠` — 띄어쓰기 없이 정확히.
- **머리글 행**이 없거나 이름이 다를 때: 1행에 가이드 2-3 표와 똑같이 적었는지 확인.
- **계정 불일치**: n8n에서 구글 로그인한 계정과 시트를 만든 계정이 같은지 확인. 다른 계정이면 시트를 그 계정에 "편집자"로 공유.
- **API 미사용**: Google Cloud에서 `Google Sheets API` 와 `Google Drive API` 둘 다 "사용 설정"인지 확인.
- **7일 후 갑자기 안 됨**: OAuth 동의 화면이 "테스트" 상태라 토큰이 만료된 것 → 3-3 ②의 "앱 게시" 후 n8n 자격증명에서 다시 로그인.

### 오류 ③ Telegram — `Bad Request: chat not found` / `Forbidden: bot was blocked by the user`

- 봇과의 대화에서 **`/start`** 를 누르지 않았거나, 봇을 차단한 경우입니다. 봇을 열어 `/start`를 누릅니다.
- **Chat ID**가 틀린 경우: `getUpdates` 응답의 `chat.id` 숫자를 다시 확인하세요. 앞뒤 공백·따옴표가 들어가면 안 됩니다. (그룹 채팅이면 음수로 시작하는 ID입니다.)
- 봇 토큰을 다시 만들었다면 n8n Telegram 자격증명의 토큰도 새것으로 바꿉니다.

### 오류 ④ `Cannot read properties of undefined` 또는 AI가 JSON이 아닌 설명을 뱉음

- 대부분 **이전 노드의 결과가 비어 있을 때** 생깁니다. 빨간 노드를 더블클릭해 바로 앞 노드의 OUTPUT이 비어 있지 않은지 확인하세요.
  - 02·05: 시트에 `대기` 상태인 행이 없으면 정상적으로 "종료" 갈래로 갑니다(오류 아님).
  - 01: RSS 노드 OUTPUT이 0건이면 인터넷·URL 문제입니다.
- AI 응답 파싱에 실패하면 코드 노드가 "초안 파싱 실패"로 안전하게 넘어갑니다. AI 노드의 OUTPUT을 열어 응답에 `error` (한도 초과 등)가 있는지 확인하세요.
- 모델 이름을 바꿨다면 **JSON Body**의 `model` 값이 정확한지 확인합니다(예: `gemini-2.5-flash`).

### 오류 ⑤ 스케줄이 안 돌아간다

- **Active 스위치**가 켜져 있는지, 저장(Save)까지 했는지 확인합니다.
- **시간대**: Docker 명령에서 `TZ=Asia/Seoul` 을 빼먹으면 스케줄이 **9시간 늦게** 돕니다(UTC 기준).
  워크플로우 화면 오른쪽 위 `…` → **Settings → Timezone** 이 `Asia/Seoul`인지도 확인하세요.
- **컴퓨터가 꺼져 있거나 절전** 상태면 내 PC의 n8n은 돌지 않습니다. 24시간 실행이 필요하면 켜 둔 PC·VPS·n8n Cloud를 쓰세요.
- 테스트 주소(`/webhook-test/...`)는 **Execute workflow를 누른 상태에서 1번만** 동작합니다. 운영은 `/webhook/...` 주소입니다.

### 보너스 — 자주 묻는 작은 오류

| 증상 | 해결 |
|---|---|
| Webhook이 `404` | 주소 끝 철자(`seller-order-inquiry`)와 `/webhook/` vs `/webhook-test/` 구분 확인, Active 켜기 |
| 04번이 같은 메일에 반복 반응 | `원본 메일 읽음 처리` 노드가 있는지, Gmail 자격증명이 연결됐는지 확인 |
| 03번에서 Slack만 실패 | 봇을 채널에 초대(`/invite`)했는지, `chat:write` 스코프가 있는지 확인. 안 쓰면 Slack 노드 삭제 |
| 노드가 빨간색인데 메시지가 안 보임 | 노드를 더블클릭 → 오른쪽 패널 상단의 오류 박스 확인 |

---

## 6. 예상 유지비 — 정직하게 공개합니다

| 항목 | 무료 셀프호스팅(Docker) | n8n Cloud | 비고 |
|---|---|---|---|
| n8n 본체 | 0원 | 무료 체험 후 유료 구독 (월 €20~ 내외) | 플랜·환율에 따라 다름 |
| 돌아가는 곳 | 내 PC (전기값) 또는 VPS 월 5천~1만 원대 | 포함 | PC를 끄면 셀프호스팅은 멈춤 |
| AI (Gemini Flash) | 무료 한도 내 0원 | 무료 한도 내 0원 | 한도 초과 시 소액 과금 |
| Telegram · Google Sheets · Gmail · Slack | 0원 | 0원 | 각 서비스 무료 한도 내 |
| **월 합계(대략)** | **0원(켜 둔 PC) ~ 1만 원대(VPS)** | **월 3만 원 안팎** | 시점·환율·사용량에 따라 변동 |

- Gemini 무료 한도와 단가는 시점에 따라 바뀔 수 있으니 **Google AI Studio**에서 최신 값을 확인하세요.
- n8n Cloud 요금·플랜도 공식 페이지에서 확인해 주세요. 이 가이드의 금액은 참고용입니다.

---

## 7. 마무리 체크리스트

- [ ] n8n 접속 주소와 관리자 계정을 적어 두었다
- [ ] 워크플로우 5종을 모두 Import하고 Save했다
- [ ] Header Auth(`Authorization` / `Bearer AIza...`)를 만들고 AI 노드에 연결했다
- [ ] Telegram 토큰·chat ID를 넣고 텔레그램 노드를 연결했다
- [ ] Google Sheets OAuth2를 만들고 시트 URL·탭 이름을 노드에 넣었다
- [ ] (01·04 사용 시) Gmail OAuth2를 연결했다
- [ ] 시트 3종(`키워드`, `주문로그`, `쇼츠`)의 1행 머리글을 만들었다
- [ ] 각 워크플로우를 `Execute workflow`로 1회 테스트했다
- [ ] 원하는 워크플로우만 Active를 켜고 Save했다
- [ ] 키 값(`AIza...`, 봇 토큰)을 다른 사람과 공유하지 않았다

---

## 8. 고객 지원과 환불

- **스타터(템플릿 5종)**: 구매 후 7일 이내 질문 1회 답변. 다운로드 전 100% 환불, 다운로드 후 단순 변심 환불 불가.
- **스탠다드(1:1 설치·연동 대행)**: 원격 화면 공유로 설치·연동 3종을 진행하고 테스트 실행까지 확인. 수정 1회, 작업일 2~3일.
- **프리미엄(맞춤 구축)**: 내 업무 1개를 맞춤 워크플로우로 설계·구축. 30일 유지보수, 수정 2회, 작업일 5~7일.
- 설치가 되지 않으면 원격 지원으로 해결해 드리고, 해결되지 않으면 환불해 드립니다.
- 작업 대행은 착수 전 전액 환불, 착수 후에는 진행률 기준으로 정산합니다.
- 크몽에서 결제한 경우 **크몽의 환불 정책이 우선**합니다.

**면책**

- 이 키트는 n8n GmbH와 무관한 독립 제작 상품입니다. Google·Gmail·Telegram·Slack은 각사의 상표입니다.
- AI가 생성한 글·답장 초안은 참고용입니다. 발행·발송 전에 사실 확인과 최종 검토를 해 주세요.
- 각 외부 서비스의 무료 한도·요금·정책은 시점에 따라 달라질 수 있습니다.

---

*© 2026 원철프로그램연구소 · n8n 셀러 자동화 키트 v1.0 · 한글 실전 설치·연동 가이드*
