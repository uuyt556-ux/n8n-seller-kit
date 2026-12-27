/* ════════════════════════════════════════════════════════════════
   n8n 셀러 자동화 키트 v1.0 — 쇼케이스 랜딩 스크립트
   · 외부 CDN/API 의존 0 (데이터는 workflows-data.js 내장)
   · 기능: i18n(KO/EN), 워크플로우 카드, 상세 모달(개요·SVG 흐름도·JSON 복사/다운로드),
           ROI 계산기, 요금제, 설치 탭, FAQ 아코디언, 토스트
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var DATA = window.N8N_KIT_DATA || { workflows: [] };
  var WORKFLOWS = DATA.workflows || [];
  var state = { lang: 'ko', activeWf: null, activeTab: 'overview' };

  /* ────────────────────────────── i18n ────────────────────────────── */
  var I18N = {
    ko: {
      'meta.title': 'n8n 셀러 자동화 키트 v1.0 — 임포트만 하면 끝나는 셀러 업무 자동화 5종',
      'brand.name': 'n8n 셀러 자동화 키트',
      'brand.sub': '원철프로그램연구소 · v1.0',
      'nav.workflows': '워크플로우 5종',
      'nav.roi': '절약 계산기',
      'nav.pricing': '요금제',
      'nav.install': '설치 가이드',
      'nav.faq': 'FAQ',
      'nav.cta': '49,000원에 시작',
      'hero.badge': 'n8n 노코드 자동화 · 셀러·1인 사업자용 · v1.0',
      'hero.title': '매일 반복하는 셀러 업무,<br><span class="grad">n8n이 대신</span> 하게 하세요',
      'hero.lead': '임포트만 하면 바로 돌아가는 n8n 워크플로우 5종과 한글 설치 가이드. 코드 한 줄 없이 15분이면 첫 자동화가 매일 아침 알아서 돌아갑니다.',
      'hero.cta1': '워크플로우 5종 미리보기',
      'hero.cta2': '내 절약 시간 계산하기',
      'hero.check1': '실제 n8n에 임포트되는 표준 JSON 5종',
      'hero.check2': '무료 셀프호스팅(Docker)으로 유지비 0원부터',
      'hero.check3': '노드마다 한글 설명 + PDF 설치 가이드 포함',
      'hero.visual.title': '01 · RSS 아침 브리핑 — 실제 흐름도',
      'hero.visual.sub': '임포트 후 API 키만 연결하면 그대로 실행됩니다',
      'hero.visual.chip1': 'JSON 임포트 1분',
      'hero.visual.chip2': 'API 키 연결',
      'hero.visual.chip3': '15분이면 첫 실행',
      'hero.visual.caption': '전체 노드 흐름은 카드에서 확인',
      'stats.s1': '임포트 즉시 쓰는 워크플로우 JSON',
      'stats.s2': 'Docker 설치부터 첫 실행까지',
      'stats.s3': '무료 셀프호스팅·무료 API 한도로 시작',
      'stats.s4': '노드별 한글 설명 + PDF 가이드 수록',
      'wf.eyebrow': 'WORKFLOWS · 5종',
      'wf.title': '임포트만 하면 돌아가는 자동화 5종',
      'wf.lead': '노드 연결을 직접 그릴 필요 없습니다. JSON 파일을 가져와 API 키만 연결하면 끝. 카드를 누르면 실제 흐름도와 JSON을 그대로 볼 수 있습니다.',
      'wf.hint': '💡 모든 JSON은 이 페이지에 내장된 실제 파일과 동일합니다. 상세 창에서 복사하거나 .json으로 바로 내려받을 수 있어요.',
      'wf.nodes': '노드 {n}개',
      'wf.view': '흐름도 · JSON 보기',
      'wf.triggerPrefix': '',
      'roi.eyebrow': 'ROI CALCULATOR',
      'roi.title': '키트 하나로 매달 얼마를 아끼게 될까요?',
      'roi.lead': '하루 반복 업무 건수와 소요 시간을 움직여 보세요. 자동화가 줄여 주는 시간과 인건비 환산 금액을 바로 계산해 드립니다.',
      'roi.count': '하루 반복 업무 건수',
      'roi.minutes': '건당 처리 시간',
      'roi.days': '월 근무일',
      'roi.rate': '자동화 절감률',
      'roi.wage': '내 시간의 가치(시급)',
      'roi.reset': '기본값으로 되돌리기',
      'roi.resHours': '월 절약 시간',
      'roi.unitHours': '시간',
      'roi.resMoney': '월 절약 금액',
      'roi.resYear': '연간 절약 금액',
      'roi.resPayback': '스타터 49,000원 회수',
      'roi.resTasks': '월 자동화 건수',
      'roi.footnote': '계산식: 하루 건수 × 건당 소요시간 ÷ 60 × 월 근무일 × 절감률. 인건비 환산은 입력한 시급 기준의 단순 추정이며 세전·보수적 가정입니다.',
      'roi.uCount': '건',
      'roi.uMinutes': '분',
      'roi.uDays': '일',
      'roi.uTasks': '건',
      'roi.subDaily': '하루 약 {h}시간을 아낍니다',
      'roi.uDayShort': '일',
      'roi.uYearShort': '년',
      'roi.moneySuffix': '원',
      'pricing.eyebrow': 'PRICING · 크몽 3단 패키지',
      'pricing.title': '혼자 해도 되고, 맡겨도 됩니다 — 3가지 패키지',
      'pricing.lead': '가격은 부가세 포함·크몽 결제 기준입니다. 스타터는 결제 즉시 다운로드, 스탠다드·프리미엄은 원격 화면 공유로 1:1 진행합니다.',
      'pricing.p1tag': 'STARTER',
      'pricing.p1name': '스타터 · 템플릿 5종',
      'pricing.p1sub': '직접 따라 하며 내 손으로 세팅하고 싶은 분',
      'pricing.p1price': '49,000원',
      'pricing.once': '1회 결제',
      'pricing.p1f1': '워크플로우 JSON 5종 (무제한 사용)',
      'pricing.p1f2': '한글 설치·연동 가이드 PDF',
      'pricing.p1f3': '시트 머리글·노드별 체크리스트',
      'pricing.p1f4': '구매 후 7일 이내 질문 답변 1회',
      'pricing.p1f5': '수정 0회 · 결제 후 즉시 다운로드',
      'pricing.p1cta': '스타터 선택',
      'pricing.p2badge': '가장 많이 선택 ⭐',
      'pricing.p2tag': 'STANDARD',
      'pricing.p2name': '스탠다드 · 1:1 설치·연동 대행',
      'pricing.p2sub': '빨리, 확실하게 돌아가는 상태까지 맡기고 싶은 분',
      'pricing.p2price': '290,000원',
      'pricing.p2f1': '스타터 구성품 전부 포함',
      'pricing.p2f2': '원격 화면 공유 1:1 설치 (약 60분)',
      'pricing.p2f3': '텔레그램·구글시트·AI 키 연동 3종 설정',
      'pricing.p2f4': '실제 데이터로 테스트 실행까지 확인',
      'pricing.p2f5': '수정 1회 · 작업일 2~3일',
      'pricing.p2cta': '스탠다드 선택',
      'pricing.p3tag': 'PREMIUM',
      'pricing.p3name': '프리미엄 · 맞춤 자동화 구축',
      'pricing.p3sub': '우리 가게만의 반복 업무를 통째로 자동화하고 싶은 분',
      'pricing.p3price': '590,000원',
      'pricing.p3f1': '스탠다드 구성품 전부 포함',
      'pricing.p3f2': '내 업무 1개 맞춤 워크플로우 설계·구축',
      'pricing.p3f3': '쇼핑몰·폼·챗봇 연동 설계 (API 가능 범위 협의)',
      'pricing.p3f4': '30일 유지보수 (오류 수정·소규모 조정)',
      'pricing.p3f5': '수정 2회 · 작업일 5~7일',
      'pricing.p3cta': '프리미엄 선택',
      'pricing.note': '※ 모든 패키지 가격은 예시 판매가이며, 실제 크몽 등록 전 최종 확정됩니다. 외부 공개 문서에는 대표자 실명 대신 \'원철프로그램연구소\' 표기를 사용합니다.',
      'install.eyebrow': 'GETTING STARTED',
      'install.title': '15분이면 첫 자동화가 돌아갑니다',
      'install.lead': 'n8n을 준비하는 방법은 두 가지. 무료로 내 PC·서버에서 돌리거나, 가입만 하면 되는 n8n Cloud를 쓰면 됩니다. 모든 순서는 PDF 가이드에 더 자세히 담았습니다.',
      'install.step1t': 'n8n 준비',
      'install.step1d': 'Docker 무료 설치 또는 Cloud 가입',
      'install.step2t': 'JSON 가져오기',
      'install.step2d': 'Import from File로 5종 추가',
      'install.step3t': 'API 키 연결',
      'install.step3d': '텔레그램·시트·AI 자격증명',
      'install.step4t': '테스트 실행',
      'install.step4d': 'Execute workflow로 1회 확인',
      'install.step5t': 'Active 켜기',
      'install.step5d': '이제 매일 알아서 실행',
      'install.tabDocker': '무료 셀프호스팅 (Docker)',
      'install.tabCloud': 'n8n Cloud (가입형)',
      'install.docker.h': '내 PC나 저렴한 서버에서 무료로',
      'install.docker.p': 'Docker Desktop(무료)만 설치하면 됩니다. 아래 명령 한 줄로 n8n이 뜨고, 브라우저에서 localhost:5678로 접속합니다. 24시간 돌리려면 켜 둔 PC나 월 5천~1만 원대 VPS를 쓰면 됩니다.',
      'install.docker.l1': '비용: n8n 자체 0원 (Community Edition)',
      'install.docker.l2': '설치 시간: 약 10분',
      'install.docker.l3': '시간대: 아래 명령에 Asia/Seoul이 이미 들어 있습니다',
      'install.docker.cmdLabel': '터미널에 붙여넣기',
      'install.copy': '복사',
      'install.docker.s1': 'Docker Desktop 설치 후 터미널(맥) 또는 PowerShell(윈도우) 열기',
      'install.docker.s2': '위 명령 2줄 붙여넣고 실행',
      'install.docker.s3': '브라우저에서 http://localhost:5678 접속 → 관리자 계정 만들기',
      'install.docker.s4': '오른쪽 위 … 메뉴 → Import from File → 워크플로우 JSON 선택',
      'install.cloud.h': '가입만 하면 5분, PC를 꺼도 돌아감',
      'install.cloud.p': 'n8n.cloud에서 이메일로 가입하면 바로 브라우저에서 편집합니다. 무료 체험 후 유료(월 €20~ 내외, 환율·플랜에 따라 다름)로 전환됩니다. 서버 관리가 부담스러울 때 추천합니다.',
      'install.cloud.l1': '비용: 유료 구독 (무료 체험 제공)',
      'install.cloud.l2': '설치 시간: 약 5분, 유지보수 필요 없음',
      'install.cloud.l3': 'OAuth 리디렉션 주소: https://내-서브도메인.app.n8n.cloud/rest/oauth2-credential/callback',
      'install.cloud.s1': 'n8n.cloud 접속 → Start free trial → 이메일로 워크스페이스 생성',
      'install.cloud.s2': '설정(Settings)에서 시간대를 Asia/Seoul로 확인',
      'install.cloud.s3': '워크플로우 화면 오른쪽 위 … → Import from File → JSON 선택',
      'install.cloud.s4': 'Credentials에서 텔레그램·Google Sheets·Header Auth(AI) 만들기',
      'install.cloud.s5': 'Save → Active 켜기',
      'install.cloud.noteLabel': 'OAuth 리디렉션 주소 미리보기',
      'install.cmp.item': '항목',
      'install.cmp.r1': '비용',
      'install.cmp.r1a': '0원 (내 PC/서버 전기값·VPS 별도)',
      'install.cmp.r1b': '유료 구독 (무료 체험 후 월 €20~ 내외)',
      'install.cmp.r2': '설치·관리',
      'install.cmp.r2a': '명령 2줄, 업데이트는 직접',
      'install.cmp.r2b': '가입만 하면 끝, 업데이트 자동',
      'install.cmp.r3': 'PC를 꺼도 실행',
      'install.cmp.r3a': '아니요 — 켜 둔 PC나 VPS 필요',
      'install.cmp.r3b': '네 — 클라우드에서 24시간 실행',
      'install.cmp.r4': '추천 대상',
      'install.cmp.r4a': '비용을 0원으로 시작하고 싶은 분',
      'install.cmp.r4b': '관리 없이 바로 쓰고 싶은 분',
      'faq.eyebrow': 'FAQ',
      'faq.title': '자주 묻는 질문',
      'faq.lead': '결제 전 궁금한 점을 먼저 확인하세요. 정직하게 답해 드립니다.',
      'faq.q1': '비개발자인데 정말 따라 할 수 있나요?',
      'faq.a1': '네. JSON 파일 가져오기 → 자격증명 연결 → Active 켜기, 3단계뿐입니다. 모든 노드에 한글 설명을 달았고, 가이드 PDF에는 Google Cloud 콘솔에서 OAuth를 만드는 순서까지 하나씩 안내합니다. 혼자 하기 부담스러우면 스탠다드(1:1 원격 설치)를 선택하세요.',
      'faq.q2': '한 달 유지비는 얼마나 나오나요?',
      'faq.a2': 'Docker 무료 셀프호스팅이면 n8n 0원, Gemini 무료 한도 내 AI 0원, Telegram·Google Sheets·Gmail 모두 0원입니다. 단, PC를 꺼도 돌아가게 하려면 켜 둔 PC나 월 5천~1만 원대 VPS, 또는 n8n Cloud(유료)가 필요합니다. AI 사용량이 무료 한도를 넘으면 소액이 과금됩니다.',
      'faq.q3': 'AI API 비용이 많이 나오나요?',
      'faq.a3': 'Gemini Flash 무료 한도 안에서 5종 워크플로우를 며칠~몇 주 돌릴 수 있는 정도이고, 초과하면 요청 수천 건당 몇백 원 수준의 소액입니다. 무료 한도와 단가는 시점에 따라 달라질 수 있으니 Google AI Studio에서 최신 값을 확인하세요.',
      'faq.q4': '고객에게 자동으로 메일이 발송되나요?',
      'faq.a4': '아니요. 04번 워크플로우는 Gmail \'임시보관함\'에 답장 초안만 저장하며 발송하지 않습니다. 01번의 이메일, 02·05번의 텔레그램 알림도 모두 내 계정으로 오는 알림입니다.',
      'faq.q5': '스마트스토어·쿠팡 주문을 바로 가져올 수 있나요?',
      'faq.a5': '네이버·쿠팡 주문 API는 셀러 심사와 별도 연동이 필요해 키트 기본 범위에는 포함되지 않습니다. 대신 주문 알림 메일·신청 폼·챗봇을 03번 웹훅으로 보내면 똑같이 알림과 기록이 됩니다. 쇼핑몰 API 연동은 프리미엄 상담에서 가능한 범위를 먼저 확인해 드립니다.',
      'faq.q6': '환불·AS 기준은 어떻게 되나요?',
      'faq.a6': '디지털 상품 특성상 다운로드 전에는 100% 환불, 다운로드 후에는 단순 변심 환불이 어렵습니다. 대신 설치가 되지 않으면 원격 지원으로 해결해 드리고, 해결되지 않으면 환불해 드립니다. 작업 대행은 착수 전 전액 환불, 착수 후에는 진행률 기준으로 정산합니다. 크몽 결제 건은 크몽 환불 정책이 우선합니다.',
      'faq.q7': 'n8n 무료 버전과 유료 버전 차이가 있나요?',
      'faq.a7': '무료 Community Edition에서도 워크플로우·내장 노드는 제한 없이 쓸 수 있고, 이 키트의 5종 워크플로우는 모두 무료 버전에서 동작합니다. Enterprise는 SSO·역할 권한 같은 팀 기능이 추가된 유료 플랜입니다.',
      'cta.title': '오늘 반복 업무 하나를 n8n에게 맡기세요',
      'cta.lead': '워크플로우 5종 JSON과 가이드 PDF가 담긴 스타터, 49,000원부터.',
      'cta.btn1': '워크플로우 5종 미리보기',
      'cta.btn2': '요금제 보기',
      'footer.maker': '원철프로그램연구소 제작 · v1.0',
      'footer.desc': '셀러·1인 사업자의 반복 업무를 n8n으로 자동화하는 실전 키트. JSON 5종, 한글 가이드 PDF, 판매 세팅 패키지로 구성됩니다.',
      'footer.menu': '바로가기',
      'footer.notice': '안내',
      'footer.n1': '판매: 크몽 · woncheollab.com (등록 링크 준비 중)',
      'footer.n2': '본 제품은 n8n GmbH와 무관한 독립 제작 상품입니다.',
      'footer.n3': 'Google·Gmail·Telegram·Slack은 각사 상표입니다.',
      'footer.copy': '© 2026 원철프로그램연구소. All rights reserved.',
      'footer.tag': 'n8n Seller Automation Kit v1.0 · NO-CODE · 5 WORKFLOWS',
      'tab.overview': '개요',
      'tab.flow': '흐름도',
      'tab.json': 'JSON',
      'mo.effects': '기대 효과',
      'mo.apis': '필요한 API · 서비스',
      'mo.steps': '사용 순서',
      'mo.sheet': '구글 시트 준비',
      'mo.sheetTab': '탭 이름',
      'mo.sheetCols': '1행 머리글',
      'mo.required': '필수',
      'mo.optional': '선택',
      'mo.trigger': '실행 조건',
      'mo.level': '난이도',
      'mo.nodesLabel': '노드',
      'mo.edgesLabel': '연결',
      'mo.copy': 'JSON 복사',
      'mo.download': '.json 다운로드',
      'mo.copied': 'JSON이 클립보드에 복사되었습니다 ✓',
      'mo.downloaded': '.json 파일을 내려받았습니다 ✓',
      'mo.copyFail': '복사에 실패했습니다. 코드 영역을 길게 눌러 직접 복사해 주세요.',
      'mo.scrollHint': '← → 좌우로 스크롤해 전체 흐름을 보세요',
      'mo.jsonMeta': '노드 {n}개 · {kb} KB · UTF-8 · n8n Import from File 호환',
      'mo.close': '닫기',
      'mo.levelSuffix': '',
      'toast.ctaSoon': '크몽 등록 후 이 버튼이 실제 구매 링크로 연결됩니다 😊',
      'toast.cmdCopied': 'Docker 명령어가 복사되었습니다 ✓',
      'toast.cmdFail': '복사에 실패했습니다. 명령을 길게 눌러 직접 복사해 주세요.'
    },
    en: {
      'meta.title': 'n8n Seller Automation Kit v1.0 — 5 plug-and-play seller workflows',
      'brand.name': 'n8n Seller Automation Kit',
      'brand.sub': 'Woncheol Program Lab · v1.0',
      'nav.workflows': '5 Workflows',
      'nav.roi': 'ROI Calculator',
      'nav.pricing': 'Pricing',
      'nav.install': 'Setup Guide',
      'nav.faq': 'FAQ',
      'nav.cta': 'Start at ₩49,000',
      'hero.badge': 'No-code n8n automation · for sellers & solo founders · v1.0',
      'hero.title': 'Let <span class="grad">n8n</span> handle<br>your daily seller chores',
      'hero.lead': 'Five import-ready n8n workflows plus a Korean setup guide. No code, about 15 minutes, and your first automation runs on its own every morning.',
      'hero.cta1': 'Preview the 5 workflows',
      'hero.cta2': 'Calculate my time saved',
      'hero.check1': 'Standard n8n JSON x5 — import and run',
      'hero.check2': 'Start at ₩0 with free self-hosting (Docker)',
      'hero.check3': 'Korean notes on every node + PDF guide',
      'hero.visual.title': '01 · RSS Morning Briefing — actual flow',
      'hero.visual.sub': 'Import, connect your API keys, and it just runs',
      'hero.visual.chip1': 'Import in 1 min',
      'hero.visual.chip2': 'Connect API keys',
      'hero.visual.chip3': 'First run in 15 min',
      'hero.visual.caption': 'See the full flow on each card',
      'stats.s1': 'Import-ready workflow JSON files',
      'stats.s2': 'From Docker install to first run',
      'stats.s3': 'Start free with self-hosting & free API tiers',
      'stats.s4': 'Korean node notes + PDF guide included',
      'wf.eyebrow': 'WORKFLOWS · 5',
      'wf.title': 'Five automations that run right after import',
      'wf.lead': 'No need to draw nodes by hand. Import the JSON, connect your API keys, done. Tap a card to see the real node diagram and the exact JSON.',
      'wf.hint': '💡 Every JSON shown here is the actual file bundled with the kit — copy it or download the .json from the detail view.',
      'wf.nodes': '{n} nodes',
      'wf.view': 'View flow · JSON',
      'wf.triggerPrefix': '',
      'roi.eyebrow': 'ROI CALCULATOR',
      'roi.title': 'How much will one kit save you each month?',
      'roi.lead': 'Drag the sliders for your daily volume and time per task. We will instantly estimate the hours saved and what that time is worth.',
      'roi.count': 'Repetitive tasks per day',
      'roi.minutes': 'Minutes per task',
      'roi.days': 'Working days per month',
      'roi.rate': 'Automation saving rate',
      'roi.wage': 'Value of your time (hourly)',
      'roi.reset': 'Reset to defaults',
      'roi.resHours': 'Hours saved per month',
      'roi.unitHours': 'h',
      'roi.resMoney': 'Saved per month',
      'roi.resYear': 'Saved per year',
      'roi.resPayback': 'Starter ₩49,000 payback',
      'roi.resTasks': 'Tasks automated / month',
      'roi.footnote': 'Formula: tasks/day × minutes per task ÷ 60 × working days × saving rate. Money is a simple estimate at your hourly value, pre-tax and conservative.',
      'roi.uCount': '',
      'roi.uMinutes': ' min',
      'roi.uDays': ' d',
      'roi.uTasks': '',
      'roi.subDaily': '≈ {h} h saved every day',
      'roi.uDayShort': ' days',
      'roi.uYearShort': ' yr',
      'roi.moneySuffix': '',
      'pricing.eyebrow': 'PRICING · 3 packages',
      'pricing.title': 'Do it yourself or hand it over — three packages',
      'pricing.lead': 'Prices include VAT and follow Kmong checkout. Starter downloads instantly; Standard and Premium are done 1:1 over screen share.',
      'pricing.p1tag': 'STARTER',
      'pricing.p1name': 'Starter · 5 templates',
      'pricing.p1sub': 'For those who want to set it up hands-on',
      'pricing.p1price': '₩49,000',
      'pricing.once': 'one-time',
      'pricing.p1f1': '5 workflow JSON files (unlimited use)',
      'pricing.p1f2': 'Korean setup & integration guide PDF',
      'pricing.p1f3': 'Sheet headers + node-by-node checklist',
      'pricing.p1f4': 'One round of Q&A within 7 days',
      'pricing.p1f5': '0 revisions · instant download after payment',
      'pricing.p1cta': 'Choose Starter',
      'pricing.p2badge': 'Most popular ⭐',
      'pricing.p2tag': 'STANDARD',
      'pricing.p2name': 'Standard · 1:1 setup & integration',
      'pricing.p2sub': 'For those who want it running fast and right',
      'pricing.p2price': '₩290,000',
      'pricing.p2f1': 'Everything in Starter',
      'pricing.p2f2': 'Live 1:1 remote setup (about 60 min)',
      'pricing.p2f3': 'Telegram, Google Sheets and AI keys connected',
      'pricing.p2f4': 'Test run verified with your real data',
      'pricing.p2f5': '1 revision · 2–3 business days',
      'pricing.p2cta': 'Choose Standard',
      'pricing.p3tag': 'PREMIUM',
      'pricing.p3name': 'Premium · Custom automation build',
      'pricing.p3sub': 'For those who want their own repetitive work automated end-to-end',
      'pricing.p3price': '₩590,000',
      'pricing.p3f1': 'Everything in Standard',
      'pricing.p3f2': 'One custom workflow designed & built for your task',
      'pricing.p3f3': 'Store / form / chatbot integration plan (API scope agreed first)',
      'pricing.p3f4': '30-day maintenance (bug fixes, small tweaks)',
      'pricing.p3f5': '2 revisions · 5–7 business days',
      'pricing.p3cta': 'Choose Premium',
      'pricing.note': '※ Prices are indicative list prices and will be finalized before the Kmong listing. Public documents use the maker name "Woncheol Program Lab" (원철프로그램연구소) instead of a personal name.',
      'install.eyebrow': 'GETTING STARTED',
      'install.title': 'Your first automation runs in 15 minutes',
      'install.lead': 'There are two ways to get n8n: run it free on your own PC or server, or sign up for n8n Cloud. The PDF guide walks through every step in detail.',
      'install.step1t': 'Get n8n',
      'install.step1d': 'Free Docker install or Cloud signup',
      'install.step2t': 'Import JSON',
      'install.step2d': 'Add all 5 via Import from File',
      'install.step3t': 'Connect API keys',
      'install.step3d': 'Telegram, Sheets and AI credentials',
      'install.step4t': 'Test run',
      'install.step4d': 'Check once with Execute workflow',
      'install.step5t': 'Turn Active on',
      'install.step5d': 'Now it runs every day by itself',
      'install.tabDocker': 'Free self-hosting (Docker)',
      'install.tabCloud': 'n8n Cloud (signup)',
      'install.docker.h': 'Free, on your own PC or a small server',
      'install.docker.p': 'Install Docker Desktop (free), run the command below, and open localhost:5678 in your browser. To keep it running 24/7, leave a PC on or use a low-cost VPS.',
      'install.docker.l1': 'Cost: ₩0 for n8n itself (Community Edition)',
      'install.docker.l2': 'Setup time: about 10 minutes',
      'install.docker.l3': 'Timezone: Asia/Seoul is already set in the command',
      'install.docker.cmdLabel': 'Paste into your terminal',
      'install.copy': 'Copy',
      'install.docker.s1': 'Install Docker Desktop, then open Terminal (macOS) or PowerShell (Windows)',
      'install.docker.s2': 'Paste and run the two commands above',
      'install.docker.s3': 'Open http://localhost:5678 in your browser → create the admin account',
      'install.docker.s4': 'Top-right … menu → Import from File → pick a workflow JSON',
      'install.cloud.h': 'Sign up in 5 minutes; runs even when your PC is off',
      'install.cloud.p': 'Sign up at n8n.cloud and edit in the browser right away. After the free trial it becomes paid (around €20+/month, depending on plan and FX). Good if you would rather not manage a server.',
      'install.cloud.l1': 'Cost: paid subscription (free trial available)',
      'install.cloud.l2': 'Setup time: about 5 minutes, zero maintenance',
      'install.cloud.l3': 'OAuth redirect URL: https://your-subdomain.app.n8n.cloud/rest/oauth2-credential/callback',
      'install.cloud.s1': 'Go to n8n.cloud → Start free trial → create a workspace with your email',
      'install.cloud.s2': 'Confirm the timezone is Asia/Seoul in Settings',
      'install.cloud.s3': 'In the workflow view, top-right … → Import from File → pick a JSON',
      'install.cloud.s4': 'In Credentials, create Telegram, Google Sheets and Header Auth (AI)',
      'install.cloud.s5': 'Save → switch Active on',
      'install.cloud.noteLabel': 'OAuth redirect URL preview',
      'install.cmp.item': 'Item',
      'install.cmp.r1': 'Cost',
      'install.cmp.r1a': '₩0 (electricity / VPS extra)',
      'install.cmp.r1b': 'Paid subscription (around €20+/mo after trial)',
      'install.cmp.r2': 'Setup & upkeep',
      'install.cmp.r2a': 'Two commands; you run updates',
      'install.cmp.r2b': 'Sign up and go; updates automatic',
      'install.cmp.r3': 'Runs with PC off',
      'install.cmp.r3a': 'No — needs a PC left on or a VPS',
      'install.cmp.r3b': 'Yes — runs 24/7 in the cloud',
      'install.cmp.r4': 'Best for',
      'install.cmp.r4a': 'Starting at zero cost',
      'install.cmp.r4b': 'Using it with no maintenance',
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Frequently asked questions',
      'faq.lead': 'Check the honest answers before you buy.',
      'faq.q1': 'I am not a developer — can I really follow along?',
      'faq.a1': 'Yes. Import JSON → connect credentials → turn Active on: three steps. Every node has Korean notes, and the PDF guide covers creating the Google Cloud OAuth client step by step. If doing it alone feels heavy, choose Standard (1:1 remote setup).',
      'faq.q2': 'What is the monthly running cost?',
      'faq.a2': 'With free Docker self-hosting: n8n ₩0, AI within the Gemini free tier ₩0, and Telegram, Google Sheets and Gmail are all ₩0. To keep it running with your PC off you need an always-on PC, a low-cost VPS, or n8n Cloud (paid). AI usage beyond the free tier is charged in small amounts.',
      'faq.q3': 'Will AI API costs be high?',
      'faq.a3': 'The Gemini Flash free tier is enough to run all five workflows for days or weeks; past it, costs are small — a few hundred won per thousand calls. Free-tier limits and prices change, so check the latest numbers in Google AI Studio.',
      'faq.q4': 'Will emails be sent to customers automatically?',
      'faq.a4': 'No. Workflow 04 only saves a reply draft in Gmail Drafts — it never sends. Emails from 01 and Telegram alerts from 02/05 all go to your own accounts.',
      'faq.q5': 'Can it pull SmartStore or Coupang orders directly?',
      'faq.a5': 'Naver and Coupang order APIs require seller review and separate integration, so they are not part of the base kit. Instead, send order notification emails, forms or chatbot messages to webhook 03 for the same alerts and log. Store API integration can be scoped in a Premium consultation.',
      'faq.q6': 'What is the refund / support policy?',
      'faq.a6': 'As a digital product, full refund before download; after download, change-of-mind refunds are not possible. If installation fails, we fix it remotely — and refund if it cannot be fixed. Service work is fully refundable before it starts and settled by progress after. For Kmong payments, Kmong\'s refund policy takes precedence.',
      'faq.q7': 'What is the difference between free and paid n8n?',
      'faq.a7': 'The free Community Edition has no limit on workflows or built-in nodes, and all five workflows run on it. Enterprise adds team features such as SSO and role-based access.',
      'cta.title': 'Hand one repetitive task to n8n today',
      'cta.lead': 'Starter — 5 workflow JSON files and the PDF guide — from ₩49,000.',
      'cta.btn1': 'Preview the 5 workflows',
      'cta.btn2': 'See pricing',
      'footer.maker': 'Built by Woncheol Program Lab · v1.0',
      'footer.desc': 'A practical kit that automates repetitive seller and solo-founder work with n8n: 5 JSON workflows, a Korean PDF guide and a sales setup pack.',
      'footer.menu': 'Jump to',
      'footer.notice': 'Notes',
      'footer.n1': 'Available on Kmong · woncheollab.com (listing link coming soon)',
      'footer.n2': 'This product is independent and not affiliated with n8n GmbH.',
      'footer.n3': 'Google, Gmail, Telegram and Slack are trademarks of their owners.',
      'footer.copy': '© 2026 Woncheol Program Lab. All rights reserved.',
      'footer.tag': 'n8n Seller Automation Kit v1.0 · NO-CODE · 5 WORKFLOWS',
      'tab.overview': 'Overview',
      'tab.flow': 'Flow',
      'tab.json': 'JSON',
      'mo.effects': 'What you get',
      'mo.apis': 'APIs & services needed',
      'mo.steps': 'How to use',
      'mo.sheet': 'Google Sheet setup',
      'mo.sheetTab': 'Tab name',
      'mo.sheetCols': 'Row 1 headers',
      'mo.required': 'Required',
      'mo.optional': 'Optional',
      'mo.trigger': 'Trigger',
      'mo.level': 'Level',
      'mo.nodesLabel': 'nodes',
      'mo.edgesLabel': 'links',
      'mo.copy': 'Copy JSON',
      'mo.download': 'Download .json',
      'mo.copied': 'JSON copied to clipboard ✓',
      'mo.downloaded': '.json file downloaded ✓',
      'mo.copyFail': 'Copy failed. Long-press the code area to copy manually.',
      'mo.scrollHint': '← → scroll sideways to see the whole flow',
      'mo.jsonMeta': '{n} nodes · {kb} KB · UTF-8 · works with n8n Import from File',
      'mo.close': 'Close',
      'mo.levelSuffix': '',
      'toast.ctaSoon': 'This button will link to the real Kmong listing once it is live 😊',
      'toast.cmdCopied': 'Docker command copied ✓',
      'toast.cmdFail': 'Copy failed. Long-press the command to copy it manually.'
    }
  };

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.ko;
    var s = (dict[key] !== undefined ? dict[key] : (I18N.ko[key] !== undefined ? I18N.ko[key] : key));
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return s;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function escXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ────────────────────────── toast ────────────────────────── */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ────────────────────────── i18n apply ────────────────────────── */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('meta.title');
    $all('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    $all('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    var langBtn = $('#lang-toggle');
    if (langBtn) {
      langBtn.textContent = state.lang === 'ko' ? 'EN' : 'KO';
      langBtn.setAttribute('aria-label', state.lang === 'ko' ? 'Switch to English' : '한국어로 보기');
    }
  }

  /* ────────────────────────── workflow cards ────────────────────────── */
  function renderWorkflowCards() {
    var grid = $('#wf-grid');
    if (!grid) return;
    grid.innerHTML = WORKFLOWS.map(function (w) {
      var m = w[state.lang] || w.ko;
      return '' +
        '<article class="wf-card" data-accent="' + esc(w.accent) + '" data-wf="' + esc(w.id) + '" tabindex="0" role="group" aria-label="' + esc(m.title) + '">' +
          '<div class="wf-card-top"><span class="wf-ico" aria-hidden="true">' + w.icon + '</span><span class="wf-num">NO. ' + esc(w.id) + '</span></div>' +
          '<div class="wf-badges"><span class="badge badge-trigger">⏰ ' + esc(m.trigger) + '</span><span class="badge badge-level">' + esc(w.level[state.lang] || w.level.ko) + '</span></div>' +
          '<h3 class="wf-title">' + esc(m.title) + '</h3>' +
          '<p class="wf-sub">' + esc(m.subtitle) + '</p>' +
          '<ul class="wf-effects">' + m.effects.slice(0, 2).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' +
          '<div class="wf-foot"><span class="wf-nodes">' + esc(t('wf.nodes', { n: w.nodeCount })) + '</span>' +
          '<button type="button" class="btn btn-ghost btn-sm wf-open" data-open="' + esc(w.id) + '">' + esc(t('wf.view')) + ' →</button></div>' +
        '</article>';
    }).join('');
  }

  function getWorkflow(id) {
    for (var i = 0; i < WORKFLOWS.length; i++) if (WORKFLOWS[i].id === id) return WORKFLOWS[i];
    return null;
  }

  /* ────────────────────────── SVG flow builder ────────────────────────── */
  var NODE_STYLE = {
    scheduleTrigger: { color: '#d97706', bg: '#fff1da', glyph: '⏰', group: 'trigger' },
    webhook: { color: '#d97706', bg: '#fff1da', glyph: '🔌', group: 'trigger' },
    gmailTrigger: { color: '#d97706', bg: '#fff1da', glyph: '📥', group: 'trigger' },
    rssFeedRead: { color: '#2a6bff', bg: '#e7efff', glyph: '📰', group: 'source' },
    httpRequest: { color: '#7555e6', bg: '#eee9ff', glyph: '🤖', group: 'ai' },
    googleSheets: { color: '#10a87b', bg: '#e0f7ee', glyph: '📊', group: 'sheet' },
    telegram: { color: '#2a6bff', bg: '#e7efff', glyph: '📲', group: 'notify' },
    slack: { color: '#2a6bff', bg: '#e7efff', glyph: '💬', group: 'notify' },
    gmail: { color: '#2a6bff', bg: '#e7efff', glyph: '📧', group: 'notify' },
    'if': { color: '#5b6f97', bg: '#eef2fa', glyph: '🔀', group: 'logic' },
    switch: { color: '#5b6f97', bg: '#eef2fa', glyph: '🔀', group: 'logic' },
    merge: { color: '#5b6f97', bg: '#eef2fa', glyph: '🔗', group: 'logic' },
    set: { color: '#5b6f97', bg: '#eef2fa', glyph: '📝', group: 'logic' },
    code: { color: '#5b6f97', bg: '#eef2fa', glyph: '🧩', group: 'logic' },
    noOp: { color: '#8a9ab8', bg: '#f1f4f9', glyph: '⏹', group: 'stop' }
  };
  var LEGEND = [
    { group: 'trigger', label: { ko: '트리거', en: 'Trigger' }, color: '#d97706' },
    { group: 'ai', label: { ko: 'AI 호출', en: 'AI call' }, color: '#7555e6' },
    { group: 'sheet', label: { ko: '구글 시트', en: 'Sheets' }, color: '#10a87b' },
    { group: 'notify', label: { ko: '알림·메일', en: 'Notify' }, color: '#2a6bff' },
    { group: 'logic', label: { ko: '로직·가공', en: 'Logic' }, color: '#5b6f97' }
  ];

  function nstyle(type) {
    var short = String(type || '').replace('n8n-nodes-base.', '');
    return NODE_STYLE[short] || { color: '#5b6f97', bg: '#eef2fa', glyph: '⚙️', group: 'logic' };
  }

  function wrapLabel(label, maxChars) {
    var max = maxChars || 9;
    var clean = String(label || '').replace(/\s+/g, ' ').trim();
    var chars = Array.from(clean);
    var lines = [];
    var cur = '';
    for (var i = 0; i < chars.length; i++) {
      cur += chars[i];
      if (Array.from(cur).length >= max) { lines.push(cur); cur = ''; }
    }
    if (cur) lines.push(cur);
    if (lines.length > 2) {
      var second = Array.from(lines[1]).slice(0, max - 1).join('') + '…';
      lines = [lines[0], second];
    }
    return lines;
  }

  function graphOf(wf) {
    var nodes = wf.nodes.filter(function (n) { return n.type !== 'n8n-nodes-base.stickyNote'; });
    var byName = {};
    nodes.forEach(function (n) { byName[n.name] = n; });
    var preds = {}, succs = {};
    nodes.forEach(function (n) { preds[n.name] = []; succs[n.name] = []; });
    var edges = [];
    var conns = wf.connections || {};
    Object.keys(conns).forEach(function (src) {
      if (!byName[src]) return;
      var main = (conns[src] && conns[src].main) || [];
      main.forEach(function (targets, oi) {
        (targets || []).forEach(function (tg) {
          if (!byName[tg.node]) return;
          succs[src].push(tg.node);
          preds[tg.node].push(src);
          edges.push({ from: src, to: tg.node, out: oi });
        });
      });
    });
    return { nodes: nodes, byName: byName, preds: preds, succs: succs, edges: edges };
  }

  function layoutLayers(g) {
    var indeg = {}, layer = {}, order = [];
    g.nodes.forEach(function (n) { indeg[n.name] = g.preds[n.name].length; layer[n.name] = 0; });
    var queue = g.nodes.filter(function (n) { return indeg[n.name] === 0; }).map(function (n) { return n.name; });
    var q = queue.slice();
    while (q.length) {
      var u = q.shift();
      order.push(u);
      g.succs[u].forEach(function (v) {
        layer[v] = Math.max(layer[v], layer[u] + 1);
        indeg[v] -= 1;
        if (indeg[v] === 0) q.push(v);
      });
    }
    // 노드가 사라질 만큼의 사이클은 없지만, 안전하게 나머지도 배치
    g.nodes.forEach(function (n) { if (order.indexOf(n.name) === -1) order.push(n.name); });

    var layers = [];
    order.forEach(function (name) {
      var L = layer[name];
      while (layers.length <= L) layers.push([]);
      layers[L].push(name);
    });
    // barycenter 정렬: 앞 레이어 이웃의 평균 위치 순으로 다음 레이어 정렬
    for (var li = 1; li < layers.length; li++) {
      var posPrev = {};
      layers[li - 1].forEach(function (nm, idx) { posPrev[nm] = idx; });
      layers[li] = layers[li].map(function (nm, idx) {
        var ps = g.preds[nm].filter(function (p) { return posPrev[p] !== undefined; });
        var avg = ps.length ? ps.reduce(function (a, p) { return a + posPrev[p]; }, 0) / ps.length : idx;
        return { nm: nm, key: avg, idx: idx };
      }).sort(function (a, b) { return (a.key - b.key) || (a.idx - b.idx); }).map(function (x) { return x.nm; });
    }
    return { layers: layers, layer: layer };
  }

  function buildFlowSvg(wf, prefix, opts) {
    opts = opts || {};
    var g = graphOf(wf);
    var lay = layoutLayers(g);
    var layers = lay.layers;
    var BW = opts.boxW || 128, BH = opts.boxH || 46, GX = opts.gapX || 42, GY = opts.gapY || 18, PAD = 18;
    var maxCount = 0;
    layers.forEach(function (l) { maxCount = Math.max(maxCount, l.length); });
    var maxH = maxCount * BH + (maxCount - 1) * GY;
    var H = maxH + PAD * 2 + 8;
    var W = PAD * 2 + layers.length * BW + (layers.length - 1) * GX;
    var pos = {};
    layers.forEach(function (l, li) {
      var total = l.length * BH + (l.length - 1) * GY;
      var startY = PAD + (maxH - total) / 2;
      l.forEach(function (nm, i) {
        pos[nm] = { x: PAD + li * (BW + GX), y: startY + i * (BH + GY) };
      });
    });

    var edgePalette = ['#2a6bff', '#0c9a70', '#d97706', '#7555e6', '#94a3b8'];
    var markerColors = {};
    var defs = '';
    g.edges.forEach(function (e) {
      var src = g.byName[e.from];
      var color = '#a3b8de';
      if (src.type === 'n8n-nodes-base.if') color = e.out === 0 ? '#0c9a70' : '#9aa9c4';
      else if (src.type === 'n8n-nodes-base.switch') color = edgePalette[e.out % edgePalette.length];
      e.color = color;
      if (!markerColors[color]) {
        markerColors[color] = prefix + '-mk' + Object.keys(markerColors).length;
        defs += '<marker id="' + markerColors[color] + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
          '<path d="M0,0.5 L10,5 L0,9.5 z" fill="' + color + '"/></marker>';
      }
    });

    var edgesSvg = g.edges.map(function (e) {
      var a = pos[e.from], b = pos[e.to];
      if (!a || !b) return '';
      var x1 = a.x + BW, y1 = a.y + BH / 2;
      var x2 = b.x - 3, y2 = b.y + BH / 2;
      var dx = Math.max(22, (x2 - x1) * 0.48);
      var d = 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2;
      var dash = (e.color === '#9aa9c4') ? ' stroke-dasharray="5 4"' : '';
      var label = '';
      var src = g.byName[e.from];
      if (src.type === 'n8n-nodes-base.if') {
        label = e.out === 0 ? 'Yes' : 'No';
      }
      var lbl = label ? '<text x="' + (x1 + 6) + '" y="' + (y1 - 5) + '" font-size="8.5" font-weight="700" fill="' + e.color + '">' + escXml(label) + '</text>' : '';
      return '<path d="' + d + '" fill="none" stroke="' + e.color + '" stroke-width="1.8"' + dash + ' marker-end="url(#' + markerColors[e.color] + ')" opacity="0.92"/>' + lbl;
    }).join('');

    var nodesSvg = g.nodes.map(function (n) {
      var st = nstyle(n.type);
      var p = pos[n.name];
      var lines = wrapLabel(n.name, opts.maxChars || 9);
      var textX = p.x + 30;
      var lineH = 12.5;
      var startY = p.y + BH / 2 - ((lines.length - 1) * lineH) / 2 + 3.6;
      var text = lines.map(function (ln, i) {
        return '<text x="' + textX + '" y="' + (startY + i * lineH) + '" font-size="10.5" font-weight="700" fill="#0b1c3f">' + escXml(ln) + '</text>';
      }).join('');
      return '<g class="flow-node" data-node="' + escXml(n.name) + '">' +
        '<title>' + escXml(n.name + ' — ' + n.type.replace('n8n-nodes-base.', '')) + '</title>' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="' + BW + '" height="' + BH + '" rx="11" fill="' + st.bg + '" stroke="' + st.color + '" stroke-width="1.5"/>' +
        '<text x="' + (p.x + 15) + '" y="' + (p.y + BH / 2 + 4.5) + '" font-size="13" text-anchor="middle">' + st.glyph + '</text>' +
        text + '</g>';
    }).join('');

    return {
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="워크플로우 노드 흐름도">' +
        '<defs>' + defs + '</defs>' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="none"/>' +
        edgesSvg + nodesSvg + '</svg>',
      width: W, height: H, nodes: g.nodes.length, edges: g.edges.length, layers: layers.length
    };
  }

  /* ── Hero: 세로형 간략 흐름도 (읽기 쉬운 큰 글자) ── */
  function buildHeroFlowSvg(wf) {
    var g = graphOf(wf);
    // 가장 긴 경로(트리거 → 끝) 노드를 찾아 최대 6개로 샘플링
    var memo = {};
    function longest(name) {
      if (memo[name]) return memo[name];
      var best = [name];
      g.succs[name].forEach(function (v) {
        var cand = [name].concat(longest(v));
        if (cand.length > best.length) best = cand;
      });
      memo[name] = best;
      return best;
    }
    var starts = g.nodes.filter(function (n) { return g.preds[n.name].length === 0; });
    var path = [];
    starts.forEach(function (s) {
      var p = longest(s.name);
      if (p.length > path.length) path = p;
    });
    var picked = path;
    if (path.length > 6) {
      // 처음 2개(트리거·첫 단계)와 마지막 1개는 반드시 보여 주고, 가운데에서 3개를 고르게 샘플링
      picked = [path[0], path[1]];
      var start = 2, end = path.length - 2;
      for (var s = 0; s < 3; s++) {
        var idx = Math.round(start + (s * (end - start)) / 2);
        if (picked.indexOf(path[idx]) === -1) picked.push(path[idx]);
      }
      if (picked.indexOf(path[path.length - 1]) === -1) picked.push(path[path.length - 1]);
      picked = picked.slice(0, 6);
    }
    var BW = 372, BH = 44, GAP = 20, PADX = 10, PADY = 8;
    var H = PADY * 2 + picked.length * BH + (picked.length - 1) * GAP;
    var W = BW + PADX * 2;
    var parts = [];
    for (var k = 0; k < picked.length; k++) {
      var n = g.byName[picked[k]];
      var st = nstyle(n.type);
      var y = PADY + k * (BH + GAP);
      if (k < picked.length - 1) {
        parts.push('<line x1="' + (PADX + 26) + '" y1="' + (y + BH) + '" x2="' + (PADX + 26) + '" y2="' + (y + BH + GAP - 4) + '" stroke="#a9bde3" stroke-width="2" stroke-dasharray="3 3"/>');
        parts.push('<path d="M' + (PADX + 21) + ',' + (y + BH + GAP - 8) + ' L' + (PADX + 26) + ',' + (y + BH + GAP - 1) + ' L' + (PADX + 31) + ',' + (y + BH + GAP - 8) + '" fill="none" stroke="#7f9ad0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
      }
      var typeShort = n.type.replace('n8n-nodes-base.', '');
      var label = Array.from(n.name).slice(0, 19).join('') + (Array.from(n.name).length > 19 ? '…' : '');
      parts.push('<g>' +
        '<title>' + escXml(n.name) + '</title>' +
        '<rect x="' + PADX + '" y="' + y + '" width="' + BW + '" height="' + BH + '" rx="12" fill="' + st.bg + '" stroke="' + st.color + '" stroke-width="1.5"/>' +
        '<circle cx="' + (PADX + 26) + '" cy="' + (y + BH / 2) + '" r="13" fill="#ffffff" stroke="' + st.color + '" stroke-width="1.2"/>' +
        '<text x="' + (PADX + 26) + '" y="' + (y + BH / 2 + 4.5) + '" font-size="13" text-anchor="middle">' + st.glyph + '</text>' +
        '<text x="' + (PADX + 50) + '" y="' + (y + BH / 2 + 4.6) + '" font-size="13.5" font-weight="700" fill="#0b1c3f">' + escXml(label) + '</text>' +
        '<text x="' + (PADX + BW - 12) + '" y="' + (y + BH / 2 + 4) + '" font-size="10" font-weight="700" fill="' + st.color + '" text-anchor="end">' + escXml(typeShort) + '</text>' +
        '</g>');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="워크플로우 01 간략 흐름도">' + parts.join('') + '</svg>';
  }

  /* ────────────────────────── modal ────────────────────────── */
  var lastFocus = null;

  function renderOverview(wf) {
    var m = wf[state.lang] || wf.ko;
    var html = '';
    html += '<p class="ov-desc">' + esc(m.desc) + '</p>';
    html += '<div class="ov-meta">' +
      '<span class="badge badge-trigger">⏰ ' + esc(m.trigger) + '</span>' +
      '<span class="badge badge-level">' + esc(t('mo.level')) + ' · ' + esc(wf.level[state.lang] || wf.level.ko) + '</span>' +
      '<span class="badge badge-level">' + esc(t('wf.nodes', { n: wf.nodeCount })) + '</span>' +
      '</div>';

    html += '<div class="ov-block"><div class="ov-h">✅ ' + esc(t('mo.effects')) + '</div><ul class="ov-list">' +
      m.effects.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>';

    html += '<div class="ov-block"><div class="ov-h">🔑 ' + esc(t('mo.apis')) + '</div><div class="api-grid">' +
      m.apis.map(function (a) {
        var isFree = /무료|free/i.test(a.cost);
        var isOpt = a.need === '선택' || a.need === 'Optional';
        return '<div class="api-item"><div class="api-main"><b>' + esc(a.name) + '</b><small>' + esc(a.note) + '</small></div>' +
          '<div class="api-tags"><span class="tag ' + (isFree ? 'tag-free' : 'tag-paid') + '">' + esc(a.cost) + '</span>' +
          '<span class="tag ' + (isOpt ? 'tag-opt' : 'tag-need') + '">' + esc(isOpt ? t('mo.optional') : t('mo.required')) + '</span></div></div>';
      }).join('') + '</div></div>';

    if (m.sheet) {
      html += '<div class="ov-block"><div class="ov-h">📊 ' + esc(t('mo.sheet')) + '</div><div class="sheet-box">' +
        '<h5>' + esc(t('mo.sheetTab')) + ' · <code>' + esc(m.sheet.tab) + '</code></h5>' +
        '<p>' + esc(t('mo.sheetCols')) + '</p>' +
        '<div class="sheet-cols">' + m.sheet.columns.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join('') + '</div>' +
        '<p>' + esc(m.sheet.how) + '</p></div></div>';
    }

    html += '<div class="ov-block"><div class="ov-h">🚀 ' + esc(t('mo.steps')) + '</div><ol class="ov-steps">' +
      m.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
    return html;
  }

  function renderFlowPanel(wf) {
    var flow = buildFlowSvg(wf.workflow, 'm' + wf.id);
    var legend = LEGEND.map(function (l) {
      return '<span class="legend-i"><i class="legend-dot" style="background:' + l.color + '"></i>' + esc(l.label[state.lang]) + '</span>';
    }).join('');
    var trigger = (wf[state.lang] || wf.ko).trigger;
    return '' +
      '<div class="flow-tools"><div class="flow-legend">' + legend + '</div><span class="flow-hint">' + esc(t('mo.scrollHint')) + '</span></div>' +
      '<div class="flow-scroll" id="flow-scroll" data-nodes="' + flow.nodes + '">' + flow.svg + '</div>' +
      '<div class="flow-stats">' +
        '<span class="flow-stat">' + esc(t('mo.nodesLabel')) + ' ' + flow.nodes + '</span>' +
        '<span class="flow-stat">' + esc(t('mo.edgesLabel')) + ' ' + flow.edges + '</span>' +
        '<span class="flow-stat">⏰ ' + esc(trigger) + '</span>' +
      '</div>';
  }

  function jsonTextOf(wf) {
    return JSON.stringify(wf.workflow, null, 2);
  }

  function renderJsonMeta(wf) {
    var text = jsonTextOf(wf);
    var kb = (new Blob([text]).size / 1024).toFixed(1);
    var el = $('#json-meta');
    if (el) el.textContent = t('mo.jsonMeta', { n: wf.nodeCount, kb: kb });
    return text;
  }

  function switchModalTab(tab) {
    state.activeTab = tab;
    $all('.m-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $all('.m-panel').forEach(function (p) { p.classList.remove('active'); });
    var panel = $('#panel-' + tab);
    if (panel) panel.classList.add('active');
    var body = $('.modal-body');
    if (body) body.scrollTop = 0;
  }

  function renderModal(wf) {
    var m = wf[state.lang] || wf.ko;
    $('#modal-icon').textContent = wf.icon;
    $('#modal-icon').style.background = nstyleBadgeBg(wf.accent);
    $('#modal-title').textContent = wf.id + ' · ' + m.title;
    $('#modal-sub').textContent = m.subtitle;
    $('#tab-btn-overview').textContent = t('tab.overview');
    $('#tab-btn-flow').textContent = t('tab.flow');
    $('#tab-btn-json').textContent = t('tab.json');
    $('#modal-close').setAttribute('aria-label', t('mo.close'));

    $('#panel-overview').innerHTML = renderOverview(wf);
    $('#panel-flow').innerHTML = renderFlowPanel(wf);

    var text = jsonTextOf(wf);
    $('#json-filename').textContent = wf.file;
    $('#json-code').textContent = text;
    renderJsonMeta(wf);
    $('#btn-copy-json').querySelector('span').textContent = t('mo.copy');
    $('#btn-download-json').querySelector('span').textContent = t('mo.download');

    switchModalTab(state.activeTab);
  }

  function nstyleBadgeBg(accent) {
    return ({ blue: '#e7efff', emerald: '#e0f7ee', amber: '#fff1da', violet: '#eee9ff', rose: '#ffe8ef' })[accent] || '#e7efff';
  }

  function openModal(id) {
    var wf = getWorkflow(id);
    if (!wf) return;
    state.activeWf = wf;
    state.activeTab = 'overview';
    lastFocus = document.activeElement;
    renderModal(wf);
    var modal = $('#modal');
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = $('#modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.activeWf = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function refreshModalIfOpen() {
    if (state.activeWf && !$('#modal').hidden) renderModal(state.activeWf);
  }

  /* ────────────────────────── copy & download ────────────────────────── */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }

  function downloadJson(wf) {
    var text = jsonTextOf(wf) + '\n';
    var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = wf.file;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      URL.revokeObjectURL(url);
    }, 800);
  }

  /* ────────────────────────── ROI calculator ────────────────────────── */
  var ROI_DEFAULTS = { count: 12, minutes: 8, days: 22, rate: 80, wage: 15000 };
  var ROI_KEYS = ['count', 'minutes', 'days', 'rate', 'wage'];

  function fmtNum(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function moneyText(n) {
    if (state.lang === 'en') { return '₩' + Math.round(n).toLocaleString('en-US'); }
    return Math.round(n).toLocaleString('ko-KR') + '원';
  }
  function hoursText(h) {
    var v = h >= 100 ? Math.round(h) : Math.round(h * 10) / 10;
    return (state.lang === 'en' ? v.toLocaleString('en-US') : v.toLocaleString('ko-KR'));
  }

  function syncRangeFill(input) {
    var min = Number(input.min), max = Number(input.max), v = Number(input.value);
    var pct = ((v - min) / (max - min)) * 100;
    input.style.setProperty('--p', pct + '%');
  }

  function updateRoi() {
    var v = {};
    ROI_KEYS.forEach(function (k) {
      var el = $('#roi-' + k);
      v[k] = el ? Number(el.value) : ROI_DEFAULTS[k];
      if (el) syncRangeFill(el);
    });

    var countOut = $('#roi-count-out'), minOut = $('#roi-minutes-out'), daysOut = $('#roi-days-out'), rateOut = $('#roi-rate-out'), wageOut = $('#roi-wage-out');
    if (countOut) countOut.textContent = fmtNum(v.count) + t('roi.uCount');
    if (minOut) minOut.textContent = fmtNum(v.minutes) + t('roi.uMinutes');
    if (daysOut) daysOut.textContent = fmtNum(v.days) + t('roi.uDays');
    if (rateOut) rateOut.textContent = v.rate + '%';
    if (wageOut) wageOut.textContent = state.lang === 'en' ? ('₩' + fmtNum(v.wage) + '/h') : (fmtNum(v.wage) + '원');

    var tasks = v.count * v.days;
    var hours = (v.count * v.minutes * v.days * (v.rate / 100)) / 60;
    var money = hours * v.wage;
    var year = money * 12;
    var payback = money > 0 ? 49000 / (money / 30) : 0;

    var elH = $('#roi-hours'), elM = $('#roi-money'), elY = $('#roi-year'), elP = $('#roi-payback'), elT = $('#roi-tasks');
    if (elH) elH.textContent = hoursText(hours);
    if (elM) elM.textContent = moneyText(money);
    if (elY) elY.textContent = moneyText(year);
    if (elT) elT.textContent = fmtNum(tasks) + t('roi.uTasks');
    if (elP) {
      if (payback >= 365) elP.textContent = (Math.round((payback / 365) * 10) / 10).toLocaleString() + t('roi.uYearShort');
      else elP.textContent = fmtNum(Math.max(1, Math.ceil(payback))) + t('roi.uDayShort');
    }
    var sub = $('#roi-hours-sub');
    if (sub) {
      var perDay = (v.count * v.minutes * (v.rate / 100)) / 60;
      var perDayText = (Math.round(perDay * 10) / 10).toLocaleString();
      sub.textContent = t('roi.subDaily', { h: perDayText }) + (state.lang === 'en' ? '' : ' (' + t('roi.uDayShort') + ' 기준)');
    }
  }

  function resetRoi() {
    ROI_KEYS.forEach(function (k) {
      var el = $('#roi-' + k);
      if (el) el.value = ROI_DEFAULTS[k];
    });
    updateRoi();
  }

  /* ────────────────────────── events ────────────────────────── */
  function bindEvents() {
    // 언어 토글
    var langBtn = $('#lang-toggle');
    if (langBtn) langBtn.addEventListener('click', function () {
      state.lang = state.lang === 'ko' ? 'en' : 'ko';
      applyI18n();
      renderWorkflowCards();
      updateRoi();
      refreshModalIfOpen();
    });

    // 워크플로우 카드: 열기 버튼 + 카드 전체 클릭 + 키보드
    var grid = $('#wf-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-open]');
        if (btn) { openModal(btn.getAttribute('data-open')); return; }
        var card = e.target.closest('.wf-card');
        if (card) openModal(card.getAttribute('data-wf'));
      });
      grid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var card = e.target.closest('.wf-card');
        if (card && !e.target.closest('button')) { e.preventDefault(); openModal(card.getAttribute('data-wf')); }
      });
    }

    // 모달 닫기 / 탭 전환
    var modal = $('#modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target.closest('[data-close]') || e.target.closest('#modal-close')) closeModal();
      });
    }
    $all('.m-tab').forEach(function (btn) {
      btn.addEventListener('click', function () { switchModalTab(btn.getAttribute('data-tab')); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    // JSON 복사 / 다운로드
    var copyBtn = $('#btn-copy-json');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      if (!state.activeWf) return;
      copyText(jsonTextOf(state.activeWf)).then(function (ok) {
        showToast(ok ? t('mo.copied') : t('mo.copyFail'));
      });
    });
    var dlBtn = $('#btn-download-json');
    if (dlBtn) dlBtn.addEventListener('click', function () {
      if (!state.activeWf) return;
      downloadJson(state.activeWf);
      showToast(t('mo.downloaded'));
    });

    // ROI 슬라이더
    ROI_KEYS.forEach(function (k) {
      var el = $('#roi-' + k);
      if (el) el.addEventListener('input', updateRoi);
    });
    var resetBtn = $('#roi-reset');
    if (resetBtn) resetBtn.addEventListener('click', resetRoi);

    // 요금제 CTA
    $all('.pricing-cta').forEach(function (btn) {
      btn.addEventListener('click', function () { showToast(t('toast.ctaSoon')); });
    });

    // 설치 탭
    $all('.i-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-itab');
        $all('.i-tab').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        $all('.i-panel').forEach(function (p) {
          var on = p.id === 'ipanel-' + key;
          p.classList.toggle('active', on);
          if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
        });
      });
    });

    // Docker 명령 복사
    var cmdBtn = $('#copy-docker-cmd');
    if (cmdBtn) cmdBtn.addEventListener('click', function () {
      var cmd = $('#docker-cmd') ? $('#docker-cmd').textContent : '';
      copyText(cmd).then(function (ok) { showToast(ok ? t('toast.cmdCopied') : t('toast.cmdFail')); });
    });

    // FAQ 아코디언
    $all('.faq-item').forEach(function (item) {
      var q = $('.faq-q', item);
      if (!q) return;
      q.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        $all('.faq-item').forEach(function (it) {
          it.classList.remove('open');
          var b = $('.faq-q', it);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          q.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ────────────────────────── init ────────────────────────── */
  function init() {
    applyI18n();
    renderWorkflowCards();

    // 히어로 간략 흐름도 (워크플로우 01)
    var heroFlow = $('#hero-flow');
    if (heroFlow && WORKFLOWS.length) {
      heroFlow.innerHTML = buildHeroFlowSvg(WORKFLOWS[0].workflow) +
        '<div class="hero-flow-caption">' + esc(t('hero.visual.caption')) + ' →</div>';
    }

    // 첫 FAQ 항목 열어 두기
    var firstFaq = $('.faq-item');
    if (firstFaq) {
      firstFaq.classList.add('open');
      var fb = $('.faq-q', firstFaq);
      if (fb) fb.setAttribute('aria-expanded', 'true');
    }

    updateRoi();
    bindEvents();
    document.body.dataset.ready = '1';
    window.__n8nKit = { state: state, workflows: WORKFLOWS, buildFlowSvg: buildFlowSvg, jsonTextOf: jsonTextOf };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
