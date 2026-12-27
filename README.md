# n8n 셀러 자동화 키트 v1.0 — 로컬 완성본

> 셀러·1인 사업자의 반복 업무 5가지를 n8n으로 자동화하는 **판매용 키트 로컬 완성본**입니다.
> 제작: **원철프로그램연구소** · 외부 배포·크몽 등록은 대표님 확인 후 진행합니다.

---

## 1. 폴더 구성

```
n8n-seller-kit/
├── index.html                       쇼케이스 랜딩 (히어로·워크플로우·ROI 계산기·요금제·설치·FAQ·KO/EN)
├── styles.css                       랜딩 스타일 (밝은 테마 · color-scheme: light only · 모바일 390 우선)
├── app.js                           랜딩 스크립트 (i18n, SVG 흐름도, 모달, JSON 복사/다운로드, ROI 계산)
├── workflows-data.js                랜딩 데이터 (workflows/*.json 원본 + 메타데이터, 자동 생성)
├── vendor/fonts/                    자체 호스팅 Noto Sans KR woff2 + OFL 라이선스 (외부 CDN 0)
├── workflows/                       ★ 실제 n8n 임포트용 워크플로우 JSON 5종
│   ├── 01-rss-morning-briefing.json
│   ├── 02-keyword-blog-draft.json
│   ├── 03-order-inquiry-alert.json
│   ├── 04-email-cs-auto-draft.json
│   └── 05-shorts-script-factory.json
├── guide/
│   ├── n8n-seller-kit-guide.md      한글 실전 설치·연동 가이드 (원본)
│   ├── n8n-seller-kit-guide.html    인쇄용 HTML (PDF 원본, 자체 폰트)
│   ├── n8n-seller-kit-guide.pdf     ★ 배포용 PDF (A4 · 17쪽 · 페이지 번호)
│   └── pdf-pages/                   PDF 페이지별 렌더 이미지 + contact sheet (검증용)
├── kmong-sales-pack.md              크몽 판매 세팅 패키지 (제목 3안·훅·패키지·상세페이지 전체 카피)
├── screenshots/                     E2E 검증 스크린샷 18장 (필수 4장 포함)
├── tools/
│   ├── generate_workflows.py        워크플로우 JSON 5종 생성기 (고정 UUID, 재현 가능)
│   ├── validate_workflows.py        JSON 무결성 검증기 → validation-report.json
│   ├── build_landing_data.py        workflows-data.js 생성기
│   ├── test_workflow_logic.py       Code 노드 48개 시나리오 실행 검증 → logic-test-report.json
│   ├── build_guide_pdf.py           가이드 PDF 빌드 + 렌더 검증 → pdf-report.json
│   └── e2e_test.py                  Playwright E2E + 스크린샷 → e2e-report.json
├── e2e-report.json                  Playwright E2E 결과
└── README.md                        이 문서
```

검증 리포트는 `tools/validation-report.json`, `tools/logic-test-report.json`, `tools/pdf-report.json`, `e2e-report.json`에 저장됩니다.

## 2. 워크플로우 5종 요약

| # | 파일 | 이름 | 노드 | 트리거 | 쓰는 서비스 | 구글 시트 |
|---|---|---|---|---|---|---|
| 01 | `01-rss-morning-briefing.json` | ☀️ RSS 아침 브리핑 | 11 | 매일 08:00 | RSS·Gemini·Telegram·Gmail(선택) | — |
| 02 | `02-keyword-blog-draft.json` | ✍️ 키워드 → 블로그 초안 | 9 | 매일 10:00 | Google Sheets·Gemini·Telegram(선택) | `키워드` |
| 03 | `03-order-inquiry-alert.json` | 🔔 주문·문의 즉시 알림 | 8 | Webhook `POST /webhook/seller-order-inquiry` | Webhook·Telegram·Slack(선택)·Sheets | `주문로그` |
| 04 | `04-email-cs-auto-draft.json` | 📩 고객 문의 메일 AI 분류 + 답장 초안 | 16 | Gmail Trigger (1분마다, 읽지 않은 새 메일) | Gmail·Gemini·Telegram(선택) | — |
| 05 | `05-shorts-script-factory.json` | 🎬 쇼츠 대본 공장 | 9 | 매일 18:00 | Google Sheets·Gemini·Telegram(선택) | `쇼츠` |

> 노드 수는 안내용 Sticky Note와 자격증명 설정용 액션 노드를 뺀 **실제 워크플로우 노드 수**입니다(전체 노드 수는 +1 Sticky).
> n8n 최신 버전(2025년 이후 릴리스, 예: 1.90+)에서 사용한 노드 타입 버전(scheduleTrigger 1.2, googleSheets 4.5, httpRequest 4.2, if 2.2, switch 3, set 3.4, gmail 2.1, telegram 1.2, slack 2.3 등)을 지원합니다.

### 공통 설계 원칙

- **실제 키·ID 없음**: 시트 주소·chat ID·채널 ID·이메일은 `REPLACE_WITH_...` 플레이스홀더.
- **자격증명은 일부러 비워 둠**: n8n JSON에는 자격증명 id를 넣지 않아(가져오기 후 노드에서 직접 선택) 다른 계정·인스턴스에서도 그대로 임포트됩니다.
- **노드마다 한글 `notes`**: 어떤 값을 바꾸고 무엇을 연결하는지 노드 설명에 적어 두었습니다. 안내용 Sticky Note가 캔버스 왼쪽 위에 있습니다.
- **AI 호출**: `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` (Gemini OpenAI 호환) + `gemini-2.5-flash`, Header Auth(`Authorization: Bearer <키>`). URL·모델 한 줄만 바꾸면 OpenAI 등으로 교체 가능.
- **시간대**: 모든 워크플로우 `settings.timezone = "Asia/Seoul"`.
- **안전장치**: 04는 Gmail **임시보관함에만** 답장 초안을 저장(발송 안 함). 03 Webhook은 `responseMode: onReceived`로 즉시 200 응답.

## 3. 미리보기·사용 방법

### 쇼케이스 페이지 열기

- 로컬 서버(권장): `cd n8n-seller-kit && python3 -m http.server 8080` → 브라우저에서 `http://localhost:8080/index.html`
- 파일을 더블클릭(`index.html`)해도 동작합니다(외부 fetch 없이 로컬 스크립트·폰트만 사용).

### n8n에 적용하기 (구매자용 순서)

1. `n8n-seller-kit-guide.pdf` 1장에 따라 n8n 준비(Docker 무료 설치 또는 n8n Cloud 가입)
2. n8n에서 `… → Import from File…`로 `workflows/*.json` 5종을 하나씩 가져와 Save
3. 가이드 3장대로 자격증명 연결 — Header Auth(Gemini) · Telegram · Google Sheets OAuth2 · Gmail OAuth2 · Slack
4. 노드 안의 `REPLACE_WITH_...` 값 교체 → `Execute workflow` 테스트 → **Active** 켜기

## 4. 검증 결과 (최신 실행 기준)

| 검증 | 스크립트 | 결과 | 리포트 |
|---|---|---|---|
| 워크플로우 JSON 5종 무결성 | `python3 tools/validate_workflows.py` | **990/990 PASS (100%)** — 필드·노드 타입/버전·ID/이름 중복·connections 참조·출력 index·도달성·플레이스홀더·시크릿 미포함·jsCode 괄호 균형 | `tools/validation-report.json` |
| Code 노드 로직 실행 | `python3 tools/test_workflow_logic.py` | **48/48 PASS** — Chromium JS 엔진으로 5종 Code 노드 11개 문법·시나리오 실행 | `tools/logic-test-report.json` |
| 랜딩 E2E (모바일 390×844 · 데스크톱 1280×800) | `python3 tools/e2e_test.py` | **72/72 PASS** — 콘솔 에러 0 · JS 예외 0 · 404 0 · 실패 요청 0 · 외부 요청 0 · ROI 계산 · 모달/탭/SVG 흐름도/JSON 복사·다운로드 · KO/EN · FAQ · 설치 탭 | `e2e-report.json` |
| 가이드 PDF | `python3 tools/build_guide_pdf.py` | **17쪽 · A4 · PASS** — 빈 페이지 0 · 한글 100% 렌더 · 여백 넘침 0 · 로컬 폰트 로드 | `tools/pdf-report.json` |

### 다시 검증하기 (순서대로)

```bash
cd n8n-seller-kit
python3 tools/generate_workflows.py     # 1) (필요 시) JSON 재생성
python3 tools/validate_workflows.py     # 2) JSON 무결성
python3 tools/test_workflow_logic.py    # 3) Code 노드 로직
python3 tools/build_landing_data.py     # 4) 랜딩 데이터 동기화
python3 tools/build_guide_pdf.py        # 5) PDF 빌드+검증
python3 tools/e2e_test.py               # 6) 랜딩 E2E + 스크린샷
```

> 워크플로우를 고쳤다면 1 → 2 → 4 → 5(가이드 변경 시) → 6 순으로 다시 실행해 주세요.
> `workflows-data.js`, `n8n-seller-kit-guide.html`, `guide/pdf-pages/`, `screenshots/`는 도구가 만드는 산출물입니다.

## 5. 스크린샷

필수 4장 (브리프 지정)

| 파일 | 내용 |
|---|---|
| `screenshots/01-hero-mobile.png` | 모바일 390×844 히어로 |
| `screenshots/02-roi-workflows-mobile.png` | 모바일 ROI 계산기 카드 전체 |
| `screenshots/03-workflow-modal-mobile.png` | 모바일 워크플로우 01 상세 모달(개요) |
| `screenshots/04-pricing-desktop.png` | 데스크톱 1280×800 요금제 3단 섹션 |

추가 14장: `02b-workflows-mobile`, `03b-workflow-flow-mobile`, `03c-workflow-json-mobile`, `04b-pricing-mobile`, `05-roi-desktop`, `06-install-mobile`, `06b-install-desktop`, `07-faq-mobile`, `08-hero-desktop`, `09-workflows-desktop`, `10-modal-flow-desktop`, `10b-modal-json-desktop`, `10c-modal-flow04-desktop`, `12-footer-mobile`.

## 6. 팔기 전 확인할 것 (대표님 확인 후 진행)

1. **가격·구성 확정** — 49,000 / 290,000 / 590,000원, 수정 횟수·작업일은 초안입니다.
2. **크몽 등록** — `kmong-sales-pack.md`의 제목·카피를 크몽 페이지에 그대로 붙여 넣으면 됩니다(링크·실제 결제는 등록 후 연결).
3. **배포 파일 묶음** — 스타터 상품은 `workflows/` + `guide/n8n-seller-kit-guide.pdf` + `index.html`(+`styles.css`·`app.js`·`workflows-data.js`·`vendor/`)를 zip으로 전달합니다. `tools/`·`kmong-sales-pack.md`·`screenshots/`는 판매자 내부용입니다.
4. **실제 n8n 인스턴스에서 임포트 1회 확인** — 이 작업 환경에는 Docker·n8n이 없어, n8n 공개 템플릿에서 확인한 노드 파라미터 스키마로 정적 검증 + Code 노드 실행 검증 + JS 문법 검증까지 마쳤습니다. 판매 전 n8n Cloud 무료 체험에서 5종을 한 번씩 Import·Execute 해 보시길 권합니다.
5. **외부 공개 문서 표기** — 대표자 실명 대신 `원철프로그램연구소`만 사용했습니다(가이드·랜딩·판매 세팅 패키지 전부).

## 7. 알려진 한계·주의사항

- 이 환경에 Node.js/n8n이 없어 실제 n8n 실행(노드 간 런타임)은 시험하지 못했습니다. JSON 스키마는 n8n 공개 템플릿(2025~2026년 배포본)의 실제 노드 파라미터를 기준으로 맞췄고, `validate_workflows.py`가 990개 항목을 검사합니다.
- AI 응답 파싱 실패·빈 응답은 Code 노드에서 안전한 기본값으로 처리하도록 설계했습니다(`test_workflow_logic.py`로 확인).
- 외부 서비스(Google·Telegram·Slack) 약관·무료 한도·요금은 시점에 따라 달라질 수 있어 랜딩·가이드에 "시점에 따라 변동" 문구를 넣었습니다.
- 03번 Webhook의 `seller-order-inquiry` 경로는 외부에서 공개 접근 가능해야 웹훅이 동작합니다(n8n Cloud는 자동 공개 URL, 셀프호스팅은 리버스 프록시·터널 필요 — 가이드에 안내).
- 랜딩의 요금제 버튼은 크몽 등록 전까지 토스트 안내만 표시합니다(가짜 구매 링크 없음).

## 8. 변경 이력

- **v1.0 (2026-12-28)** — 최초 완성본: 워크플로우 JSON 5종, 쇼케이스 랜딩(KO/EN·ROI 계산기·SVG 흐름도·JSON 복사/다운로드), 한글 가이드 MD+PDF(17쪽), 크몽 판매 세팅 패키지, 검증 스크립트 4종·리포트.
