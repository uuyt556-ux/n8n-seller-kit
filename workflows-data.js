/* 자동 생성 파일 — tools/build_landing_data.py 로 workflows/*.json 에서 생성. 직접 수정하지 마세요. */
window.N8N_KIT_DATA = {
  "version": "1.0.0",
  "brand": {
    "ko": "n8n 셀러 자동화 키트",
    "en": "n8n Seller Automation Kit",
    "maker": "원철프로그램연구소"
  },
  "workflows": [
    {
      "id": "01",
      "file": "01-rss-morning-briefing.json",
      "icon": "☀️",
      "accent": "blue",
      "level": {
        "ko": "초급",
        "en": "Easy"
      },
      "nodeCount": 11,
      "name": "01 · RSS 아침 브리핑 (뉴스·트렌드 3줄 요약)",
      "ko": {
        "title": "RSS 아침 브리핑",
        "subtitle": "매일 아침 뉴스·트렌드 3줄 요약 → 텔레그램·이메일",
        "desc": "이커머스·마케팅, AI 자동화 뉴스를 매일 아침 모아 AI가 셀러가 바로 쓸 3가지로 요약하고 텔레그램과 이메일로 보내 줍니다. 아침마다 뉴스 10개를 뒤지는 20분을 없애 줍니다.",
        "effects": [
          "아침 뉴스·트렌드 정리 20분 → 1분",
          "제목이 같은 기사는 자동 제거, 최신 15건만 AI에 전달",
          "텔레그램 + Gmail(선택) 동시 발송"
        ],
        "trigger": "매일 08:00",
        "sheet": null,
        "apis": [
          {
            "name": "Telegram Bot",
            "cost": "무료",
            "need": "필수",
            "note": "봇 토큰 + 내 chat ID"
          },
          {
            "name": "Google Gemini API",
            "cost": "무료 한도",
            "need": "필수",
            "note": "OpenAI 호환 주소로 호출. 무료 한도 소진 시 소액 과금"
          },
          {
            "name": "Gmail",
            "cost": "무료",
            "need": "선택",
            "note": "이메일로도 받고 싶을 때만"
          }
        ],
        "steps": [
          "Schedule Trigger 시간 확인 (기본 매일 08:00)",
          "Header Auth 자격증명에 Gemini API 키 연결 (Value: Bearer AIza...)",
          "텔레그램 노드에 봇 토큰·chat ID 입력",
          "(선택) Gmail 노드의 받는 주소를 내 메일로 변경",
          "Execute workflow 1회 테스트 → Active 켜기"
        ]
      },
      "en": {
        "title": "RSS Morning Briefing",
        "subtitle": "Daily 3-line news & trend digest → Telegram · Email",
        "desc": "Pulls e-commerce, marketing and AI-automation RSS feeds every morning, lets AI pick three things a seller can act on today, and sends them to Telegram and email. Turns a 20-minute news scan into one minute.",
        "effects": [
          "Morning news scan: 20 min → 1 min",
          "Duplicate headlines removed; only the latest 15 reach AI",
          "Delivered to Telegram + Gmail (optional)"
        ],
        "trigger": "Daily 08:00",
        "sheet": null,
        "apis": [
          {
            "name": "Telegram Bot",
            "cost": "Free",
            "need": "Required",
            "note": "Bot token + your chat ID"
          },
          {
            "name": "Google Gemini API",
            "cost": "Free tier",
            "need": "Required",
            "note": "Called via OpenAI-compatible URL; paid only past the free tier"
          },
          {
            "name": "Gmail",
            "cost": "Free",
            "need": "Optional",
            "note": "Only if you also want email"
          }
        ],
        "steps": [
          "Check the Schedule Trigger (default 08:00 daily)",
          "Connect a Header Auth credential with your Gemini key (Value: Bearer AIza...)",
          "Fill in your Telegram bot token and chat ID",
          "(Optional) Change the Gmail recipient address",
          "Run 'Execute workflow' once → turn Active on"
        ]
      },
      "workflow": {
        "name": "01 · RSS 아침 브리핑 (뉴스·트렌드 3줄 요약)",
        "nodes": [
          {
            "parameters": {
              "content": "## ☀️ 01 · RSS 아침 브리핑\n매일 아침 뉴스·트렌드 RSS를 모아 AI가 3줄로 요약하고 텔레그램·이메일로 보내 줍니다.\n\n**사용 전 3가지**\n1. AI 노드에 Header Auth 자격증명 연결\n2. 텔레그램 노드에 봇 토큰 + chat ID\n3. (선택) Gmail 노드의 받는 주소\n\n자세한 순서는 `guide/n8n-seller-kit-guide.md` 3장.",
              "height": 210,
              "width": 580,
              "color": 4
            },
            "id": "b572acb7-c022-57ac-9f8b-d58a3e308888",
            "name": "안내 01",
            "type": "n8n-nodes-base.stickyNote",
            "typeVersion": 1,
            "position": [
              -80,
              60
            ]
          },
          {
            "parameters": {
              "rule": {
                "interval": [
                  {
                    "field": "days",
                    "daysInterval": 1,
                    "triggerAtHour": 8,
                    "triggerAtMinute": 0
                  }
                ]
              }
            },
            "id": "e9ee12af-97aa-555e-953c-4a2ac71e8048",
            "name": "매일 아침 8시 실행",
            "type": "n8n-nodes-base.scheduleTrigger",
            "typeVersion": 1.2,
            "position": [
              0,
              380
            ],
            "notes": "⏰ 실행 시간: 매일 08:00 (한국 시간). 시간을 바꾸려면 이 노드를 더블클릭하세요. 지금 바로 시험해 보려면 화면 아래 'Execute workflow' 버튼을 누르세요."
          },
          {
            "parameters": {
              "url": "https://news.google.com/rss/search?q=%EC%9D%B4%EC%BB%A4%EB%A8%B8%EC%8A%A4+OR+%EC%98%A8%EB%9D%BC%EC%9D%B8%EC%8C%80%ED%95%91+OR+%EC%8A%A4%EB%A7%88%ED%8A%B8%EC%8A%A4%ED%86%A0%EC%96%B4+OR+%EB%A7%88%EC%BC%80%ED%8C%85&hl=ko&gl=KR&ceid=KR:ko",
              "options": {}
            },
            "id": "934f1324-10cd-5ea1-b28f-c7b636530737",
            "name": "RSS ① 이커머스·마케팅 뉴스",
            "type": "n8n-nodes-base.rssFeedRead",
            "typeVersion": 1.1,
            "position": [
              250,
              230
            ],
            "notes": "📰 구글 뉴스 RSS 검색 결과를 읽습니다. 필요 없으면 URL을 다른 RSS 주소로 바꾸거나 이 노드를 삭제하세요."
          },
          {
            "parameters": {
              "url": "https://news.google.com/rss/search?q=n8n+OR+AI+%EC%9E%90%EB%8F%99%ED%99%94+OR+%EC%97%85%EB%AC%B4%ED%9A%A8%EC%9C%A8+OR+1%EC%9D%B8%EC%82%AC%EC%97%85%EC%9E%90&hl=ko&gl=KR&ceid=KR:ko",
              "options": {}
            },
            "id": "1be5906c-f47a-5706-9734-75f6c0ba22c8",
            "name": "RSS ② AI 자동화·생산성 뉴스",
            "type": "n8n-nodes-base.rssFeedRead",
            "typeVersion": 1.1,
            "position": [
              250,
              520
            ],
            "notes": "📰 두 번째 RSS 채널입니다. 구글 뉴스 검색어(q=)를 내 업종에 맞게 바꿔도 됩니다."
          },
          {
            "parameters": {
              "mode": "append",
              "numberInputs": 2
            },
            "id": "72767386-9e10-5286-8253-da45b743fe16",
            "name": "두 RSS 합치기",
            "type": "n8n-nodes-base.merge",
            "typeVersion": 3,
            "position": [
              510,
              380
            ],
            "notes": "🔀 두 RSS에서 온 기사 항목을 한 줄로 이어 붙입니다. 설정을 바꿀 필요 없습니다."
          },
          {
            "parameters": {
              "jsCode": "// 두 RSS에서 들어온 기사를 하나로 합쳐 중복을 제거하고 최신 15건만 남깁니다.\nconst items = $input.all();\nconst seen = new Set();\nconst articles = [];\n\nfor (const item of items) {\n  const j = item.json || {};\n  const title = String(j.title || '').trim();\n  const link = String(j.link || j.guid || '').trim();\n  if (!title || seen.has(title)) continue;\n  seen.add(title);\n  articles.push({\n    title,\n    link,\n    pubDate: String(j.pubDate || j.isoDate || ''),\n    source: String(j.creator || (j.source && j.source.title) || 'RSS'),\n  });\n}\n\narticles.sort((a, b) => (Date.parse(b.pubDate) || 0) - (Date.parse(a.pubDate) || 0));\nconst top = articles.slice(0, 15);\n\nconst prompt = [\n  '아래 뉴스 기사 제목 목록에서 온라인 셀러·1인 사업자가 오늘 바로 활용할 만한 내용 3가지를 골라 한국어로 요약해 주세요.',\n  '형식: 번호를 붙인 3줄. 각 줄은 \"1) 핵심 한 줄 2) 오늘 해볼 일 한 줄\" 순서로, 한 줄에 2문장 이내.',\n  '마크다운 기호(**, #, ```)는 쓰지 말고, 전체 350자 이내로.',\n  '',\n  '기사 목록:',\n  top.map((a, i) => `${i + 1}. ${a.title}`).join('\\n'),\n].join('\\n');\n\nreturn [{ json: { count: top.length, articles: top, prompt } }];"
            },
            "id": "442fa5da-3c03-58ab-b39e-de9b11cb7d97",
            "name": "기사 정리·중복 제거·최신 15건",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              770,
              380
            ],
            "notes": "🧹 제목이 같은 기사는 빼고 최신순으로 15건만 고른 뒤 AI에 보낼 질문을 만듭니다."
          },
          {
            "parameters": {
              "options": {},
              "conditions": {
                "options": {
                  "version": 2,
                  "leftValue": "",
                  "caseSensitive": true,
                  "typeValidation": "loose"
                },
                "combinator": "and",
                "conditions": [
                  {
                    "id": "0f501e5f-9409-55e2-af0f-a55dfe6e156b",
                    "operator": {
                      "type": "number",
                      "operation": "gte"
                    },
                    "leftValue": "={{ $json.count }}",
                    "rightValue": 1
                  }
                ]
              }
            },
            "id": "0b88cbb9-fdaa-523a-8ebe-baee381b93f3",
            "name": "기사가 1건 이상?",
            "type": "n8n-nodes-base.if",
            "typeVersion": 2.2,
            "position": [
              1030,
              380
            ],
            "notes": "🔀 수집된 기사가 1건 이상이면 AI 요약으로, 없으면 '새 기사 없음'으로 갑니다."
          },
          {
            "parameters": {
              "method": "POST",
              "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
              "authentication": "genericCredentialType",
              "genericAuthType": "httpHeaderAuth",
              "sendBody": true,
              "specifyBody": "json",
              "jsonBody": "={{ JSON.stringify({ model: 'gemini-2.5-flash', temperature: 0.3, messages: [{ role: 'system', content: \"당신은 온라인 셀러와 1인 사업자의 아침 브리핑을 작성하는 똑똑한 비서입니다. 제공된 기사 목록에 없는 내용은 지어내지 않습니다.\" },{ role: 'user', content: $json.prompt }] }) }}",
              "options": {
                "timeout": 60000
              }
            },
            "id": "75880fb0-8760-59c6-b25b-6afc2b91781d",
            "name": "AI 3줄 요약 (Gemini)",
            "type": "n8n-nodes-base.httpRequest",
            "typeVersion": 4.2,
            "position": [
              1290,
              250
            ],
            "notes": "🤖 Google Gemini(무료 한도 있음)를 호출합니다. 🔑 자격증명 필요: 'Header Auth' — Name: Authorization / Value: Bearer (내 Gemini API 키). URL과 모델은 OpenAI·다른 AI로 바꿔도 됩니다(가이드 3장)."
          },
          {
            "parameters": {
              "jsCode": "// AI 응답(OpenAI 호환 형식)에서 요약문만 꺼내 텔레그램(HTML)과 이메일 본문을 만듭니다.\nconst res = $input.first().json || {};\nconst content = (res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || '';\nconst summary = String(content).trim() || '요약을 만들지 못했습니다. AI API 키와 사용 한도를 확인해 주세요.';\nconst src = $('기사 정리·중복 제거·최신 15건').first().json;\nconst today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);\nconst esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst top3 = (src.articles || []).slice(0, 3);\n\nconst html = [\n  '☀️ <b>' + today + ' 아침 브리핑</b>',\n  '',\n  esc(summary),\n  '',\n  '<b>참고 기사</b>',\n  top3.map((a, i) => (i + 1) + '. <a href=\"' + esc(a.link) + '\">' + esc(a.title) + '</a>').join('\\n'),\n].join('\\n');\n\nconst emailHtml = [\n  '<h2>☀️ ' + today + ' 아침 브리핑</h2>',\n  esc(summary).split('\\n').map((l) => '<p>' + l + '</p>').join(''),\n  '<h3>참고 기사</h3>',\n  '<ol>' + top3.map((a) => '<li><a href=\"' + esc(a.link) + '\">' + esc(a.title) + '</a></li>').join('') + '</ol>',\n].join('');\n\nreturn [{ json: { date: today, summary, html, emailHtml } }];"
            },
            "id": "1b9e4f11-6375-59d7-a5af-3c32d892b651",
            "name": "요약문 정리 (텔레그램·이메일용)",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              1550,
              250
            ],
            "notes": "📝 AI 답변에서 요약문만 꺼내 텔레그램 HTML과 이메일 HTML을 만듭니다."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "={{ $json.html }}",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "1fc00a42-69ed-5f38-89ca-490b17f64c62",
            "name": "텔레그램으로 브리핑 발송",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              1810,
              170
            ],
            "notes": "📲 텔레그램 봇으로 브리핑을 보냅니다. 🔑 자격증명: Telegram(봇 토큰) 를 만든 뒤 선택하세요. chatId에는 내 chat ID를 넣으세요(받는 방법은 가이드 3장)."
          },
          {
            "parameters": {
              "sendTo": "REPLACE_WITH_YOUR_EMAIL@gmail.com",
              "subject": "=☀️ {{ $json.date }} 아침 브리핑",
              "emailType": "html",
              "message": "={{ $json.emailHtml }}",
              "options": {
                "appendAttribution": false
              }
            },
            "id": "9c555e9b-3064-5dc6-9608-2f05afb9e98c",
            "name": "Gmail로도 받기 (선택)",
            "type": "n8n-nodes-base.gmail",
            "typeVersion": 2.1,
            "position": [
              2070,
              170
            ],
            "notes": "📧 이메일로도 받고 싶을 때만 사용하세요. 🔑 자격증명: Gmail OAuth2. 필요 없으면 이 노드를 삭제하면 됩니다. 받는 주소(REPLACE_WITH_...)를 내 이메일로 바꾸세요."
          },
          {
            "parameters": {},
            "id": "c0356662-5f2a-5641-9c7b-86c09cc4fdd9",
            "name": "새 기사 없음 → 종료",
            "type": "n8n-nodes-base.noOp",
            "typeVersion": 1,
            "position": [
              1290,
              540
            ],
            "notes": "😴 수집된 기사가 없으면 아무것도 보내지 않고 끝냅니다."
          }
        ],
        "pinData": {},
        "connections": {
          "매일 아침 8시 실행": {
            "main": [
              [
                {
                  "node": "RSS ① 이커머스·마케팅 뉴스",
                  "type": "main",
                  "index": 0
                },
                {
                  "node": "RSS ② AI 자동화·생산성 뉴스",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "RSS ① 이커머스·마케팅 뉴스": {
            "main": [
              [
                {
                  "node": "두 RSS 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "RSS ② AI 자동화·생산성 뉴스": {
            "main": [
              [
                {
                  "node": "두 RSS 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "두 RSS 합치기": {
            "main": [
              [
                {
                  "node": "기사 정리·중복 제거·최신 15건",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "기사 정리·중복 제거·최신 15건": {
            "main": [
              [
                {
                  "node": "기사가 1건 이상?",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "기사가 1건 이상?": {
            "main": [
              [
                {
                  "node": "AI 3줄 요약 (Gemini)",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "새 기사 없음 → 종료",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "AI 3줄 요약 (Gemini)": {
            "main": [
              [
                {
                  "node": "요약문 정리 (텔레그램·이메일용)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "요약문 정리 (텔레그램·이메일용)": {
            "main": [
              [
                {
                  "node": "텔레그램으로 브리핑 발송",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "텔레그램으로 브리핑 발송": {
            "main": [
              [
                {
                  "node": "Gmail로도 받기 (선택)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "active": false,
        "settings": {
          "executionOrder": "v1",
          "timezone": "Asia/Seoul"
        },
        "versionId": "25243987-6f71-56a0-8174-0e2ab922b558",
        "meta": {
          "templateCredsSetupCompleted": false
        },
        "tags": [
          {
            "name": "셀러 자동화"
          },
          {
            "name": "n8n 셀러 키트 v1.0"
          }
        ]
      }
    },
    {
      "id": "02",
      "file": "02-keyword-blog-draft.json",
      "icon": "✍️",
      "accent": "emerald",
      "level": {
        "ko": "초급",
        "en": "Easy"
      },
      "nodeCount": 9,
      "name": "02 · 키워드 → 블로그 초안·SEO 자동 작성",
      "ko": {
        "title": "키워드 → 블로그 초안",
        "subtitle": "시트에 키워드만 적으면 제목·메타·본문 초안 완성",
        "desc": "구글 시트에 키워드를 한 줄 추가하고 상태를 '대기'로 적으면, AI가 제목·메타설명·소제목 4개 본문·해시태그까지 초안을 써서 같은 행에 채워 넣습니다. 네이버 블로그·스토어 상세글 초안에 그대로 쓰세요.",
        "effects": [
          "키워드 1건 → 제목·메타설명·본문·해시태그 자동 작성",
          "키워드를 넣은 제목·요약으로 검색 노출을 겨냥",
          "완성되면 텔레그램으로 알림, 시트 상태는 '초안완료'로 변경"
        ],
        "trigger": "매일 10:00",
        "sheet": {
          "tab": "키워드",
          "columns": [
            "키워드",
            "상태",
            "제목",
            "메타설명",
            "본문",
            "생성일"
          ],
          "how": "1행에 머리글을 적고, 2행부터 키워드 + 상태 '대기'만 입력하면 됩니다."
        },
        "apis": [
          {
            "name": "Google Sheets",
            "cost": "무료",
            "need": "필수",
            "note": "OAuth2 연결, 시트 URL만 넣으면 됩니다"
          },
          {
            "name": "Google Gemini API",
            "cost": "무료 한도",
            "need": "필수",
            "note": "글 초안 생성"
          },
          {
            "name": "Telegram Bot",
            "cost": "무료",
            "need": "선택",
            "note": "완성 알림"
          }
        ],
        "steps": [
          "구글 시트에 '키워드' 탭과 머리글 6칸 만들기",
          "Google Sheets OAuth2 자격증명 연결",
          "Header Auth(Gemini 키) 연결",
          "시트에 키워드 + 상태 '대기' 한 줄 추가",
          "Execute workflow 테스트 → Active 켜기"
        ]
      },
      "en": {
        "title": "Keyword → Blog Draft",
        "subtitle": "Type a keyword in a sheet, get title, meta and full draft",
        "desc": "Add a keyword row in Google Sheets with status '대기' (pending) and AI writes the title, meta description, four sections and hashtags right into the same row — ready to paste into your blog or product page.",
        "effects": [
          "One keyword → title, meta, body and hashtags",
          "SEO-style title and summary that include the keyword",
          "Telegram notification on completion; status flips to '초안완료'"
        ],
        "trigger": "Daily 10:00",
        "sheet": {
          "tab": "키워드",
          "columns": [
            "키워드",
            "상태",
            "제목",
            "메타설명",
            "본문",
            "생성일"
          ],
          "how": "Write the headers in row 1, then add keyword + status '대기' from row 2."
        },
        "apis": [
          {
            "name": "Google Sheets",
            "cost": "Free",
            "need": "Required",
            "note": "OAuth2; just paste your sheet URL"
          },
          {
            "name": "Google Gemini API",
            "cost": "Free tier",
            "need": "Required",
            "note": "Writes the draft"
          },
          {
            "name": "Telegram Bot",
            "cost": "Free",
            "need": "Optional",
            "note": "Completion alert"
          }
        ],
        "steps": [
          "Create a '키워드' tab with the 6 header cells",
          "Connect a Google Sheets OAuth2 credential",
          "Connect Header Auth with your Gemini key",
          "Add one keyword row with status '대기'",
          "Run 'Execute workflow' → turn Active on"
        ]
      },
      "workflow": {
        "name": "02 · 키워드 → 블로그 초안·SEO 자동 작성",
        "nodes": [
          {
            "parameters": {
              "content": "## ✍️ 02 · 키워드 → 블로그 초안\n구글 시트에 키워드를 적어 두면 AI가 제목·메타설명·본문까지 초안을 써서 같은 시트에 채워 넣습니다.\n\n**시트 준비**\n탭 이름 `키워드` · 1행 머리글: `키워드 | 상태 | 제목 | 메타설명 | 본문 | 생성일`\n키워드를 한 줄 추가하고 상태에 `대기`라고 적으면 끝!\n\n**사용 전** Google Sheets OAuth2 · Header Auth(AI) 연결",
              "height": 250,
              "width": 640,
              "color": 4
            },
            "id": "05b57b44-f563-54c8-ad24-3f128011cd46",
            "name": "안내 02",
            "type": "n8n-nodes-base.stickyNote",
            "typeVersion": 1,
            "position": [
              -80,
              60
            ]
          },
          {
            "parameters": {
              "rule": {
                "interval": [
                  {
                    "field": "days",
                    "daysInterval": 1,
                    "triggerAtHour": 10,
                    "triggerAtMinute": 0
                  }
                ]
              }
            },
            "id": "04d880a4-bb81-5600-9160-16f5cb925820",
            "name": "매일 오전 10시 실행",
            "type": "n8n-nodes-base.scheduleTrigger",
            "typeVersion": 1.2,
            "position": [
              0,
              380
            ],
            "notes": "⏰ 매일 10:00(한국 시간)에 시트를 확인합니다. 대기 키워드가 없으면 조용히 끝납니다."
          },
          {
            "parameters": {
              "documentId": {
                "__rl": true,
                "mode": "url",
                "value": "https://docs.google.com/spreadsheets/d/REPLACE_WITH_YOUR_GOOGLE_SHEET_ID/edit"
              },
              "sheetName": {
                "__rl": true,
                "mode": "name",
                "value": "키워드"
              },
              "options": {}
            },
            "id": "8943201b-c3a9-5e0c-9513-ab3049af2405",
            "name": "키워드 시트 읽기",
            "type": "n8n-nodes-base.googleSheets",
            "typeVersion": 4.5,
            "position": [
              260,
              380
            ],
            "notes": "📊 구글 시트에서 키워드 목록을 읽습니다. 시트 탭 이름은 반드시 '키워드'로, 첫 줄(1행)은 키워드 | 상태 | 제목 | 메타설명 | 본문 | 생성일 순서로 적어 주세요. 시트 주소(REPLACE_WITH_...)를 내 시트 URL로 바꾸세요. 🔑 자격증명: Google Sheets OAuth2."
          },
          {
            "parameters": {
              "jsCode": "// 구글 시트에서 '상태'가 '대기'인 첫 번째 키워드를 골라 AI 프롬프트를 만듭니다.\nconst rows = $input.all().map((i) => i.json || {});\nconst target = rows.find((r) => String(r['상태'] || '').trim() === '대기' && String(r['키워드'] || '').trim() !== '');\n\nif (!target) {\n  return [{ json: { hasKeyword: false, keyword: '', prompt: '' } }];\n}\n\nconst keyword = String(target['키워드']).trim();\nconst prompt = [\n  '당신은 네이버 블로그 상위 노출에 능숙한 한국어 콘텐츠 작가입니다.',\n  '키워드: \"' + keyword + '\"',\n  '아래 키를 가진 JSON 객체 하나만 출력하세요. 설명, 인사말, 코드블록(```) 금지.',\n  '{\"title\":\"제목(키워드 포함, 30자 내외)\",\"meta\":\"검색 결과에 보일 요약(키워드 포함, 80자 내외)\",\"intro\":\"도입부 2~3문장\",\"sections\":[{\"heading\":\"소제목\",\"body\":\"본문 3~5문장\"}],\"outro\":\"마무리 2문장\",\"hashtags\":[\"#해시태그1\",\"#해시태그2\",\"#해시태그3\",\"#해시태그4\",\"#해시태그5\"]}',\n  '조건: sections는 정확히 4개, 정보형 존댓말, 과장·허위·의학적 단정 금지, 독자가 바로 따라 할 수 있는 구체적인 내용.',\n].join('\\n');\n\nreturn [{ json: { hasKeyword: true, keyword, prompt } }];"
            },
            "id": "9c0ce675-717d-5dda-af0e-750d3d9d9274",
            "name": "대기 키워드 1건 고르기",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              520,
              380
            ],
            "notes": "🎯 시트에서 상태가 '대기'인 첫 키워드를 골라 AI에 보낼 프롬프트를 만듭니다."
          },
          {
            "parameters": {
              "options": {},
              "conditions": {
                "options": {
                  "version": 2,
                  "leftValue": "",
                  "caseSensitive": true,
                  "typeValidation": "loose"
                },
                "combinator": "and",
                "conditions": [
                  {
                    "id": "4f0e2dfb-a758-5a47-8f2e-b53f68319a4e",
                    "operator": {
                      "type": "boolean",
                      "operation": "true",
                      "singleValue": true
                    },
                    "leftValue": "={{ $json.hasKeyword }}",
                    "rightValue": ""
                  }
                ]
              }
            },
            "id": "226f7ac5-a616-5657-9ac3-2db138a5ac19",
            "name": "대기 키워드 있음?",
            "type": "n8n-nodes-base.if",
            "typeVersion": 2.2,
            "position": [
              780,
              380
            ],
            "notes": "🔀 대기 키워드가 있으면 AI 초안 작성으로, 없으면 종료로 갑니다."
          },
          {
            "parameters": {
              "method": "POST",
              "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
              "authentication": "genericCredentialType",
              "genericAuthType": "httpHeaderAuth",
              "sendBody": true,
              "specifyBody": "json",
              "jsonBody": "={{ JSON.stringify({ model: 'gemini-2.5-flash', temperature: 0.3, messages: [{ role: 'system', content: \"당신은 네이버 블로그 정보형 글을 잘 쓰는 한국어 작가입니다. 요청한 JSON 형식만 정확히 지킵니다.\" },{ role: 'user', content: $json.prompt }] }) }}",
              "options": {
                "timeout": 60000
              }
            },
            "id": "199bf4dd-be46-55c7-ad27-81341f7e5aaf",
            "name": "AI 블로그 초안 작성 (Gemini)",
            "type": "n8n-nodes-base.httpRequest",
            "typeVersion": 4.2,
            "position": [
              1040,
              250
            ],
            "notes": "🤖 Google Gemini 호출. 🔑 자격증명: 'Header Auth' (Name: Authorization, Value: Bearer 내 Gemini API 키)."
          },
          {
            "parameters": {
              "jsCode": "// AI가 돌려준 JSON을 꺼내 블로그 본문(마크다운)으로 조립합니다.\nconst res = $input.first().json || {};\nconst raw = String((res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || '');\nconst cleaned = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();\n\nlet data = {};\ntry {\n  data = JSON.parse(cleaned.slice(cleaned.indexOf('{'), cleaned.lastIndexOf('}') + 1));\n} catch (e) {\n  data = { title: '초안 파싱 실패', meta: '', intro: cleaned, sections: [], outro: '', hashtags: [] };\n}\n\nconst prev = $('대기 키워드 1건 고르기').first().json;\nconst body = [\n  data.intro || '',\n  ...(data.sections || []).map((s, i) => '## ' + (i + 1) + '. ' + (s.heading || '') + '\\n' + (s.body || '')),\n  data.outro || '',\n  (data.hashtags || []).join(' '),\n].filter((s) => String(s).trim() !== '').join('\\n\\n');\n\nconst today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);\n\nreturn [{ json: {\n  keyword: prev.keyword,\n  status: '초안완료',\n  title: data.title || '',\n  meta: data.meta || '',\n  body,\n  date: today,\n} }];"
            },
            "id": "948817d7-8316-5da3-a617-ac86f1204108",
            "name": "제목·메타·본문 조립",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              1300,
              250
            ],
            "notes": "🧩 AI 답변을 JSON으로 읽어 제목·메타설명·본문으로 정리합니다."
          },
          {
            "parameters": {
              "operation": "update",
              "documentId": {
                "__rl": true,
                "mode": "url",
                "value": "https://docs.google.com/spreadsheets/d/REPLACE_WITH_YOUR_GOOGLE_SHEET_ID/edit"
              },
              "sheetName": {
                "__rl": true,
                "mode": "name",
                "value": "키워드"
              },
              "columns": {
                "mappingMode": "defineBelow",
                "value": {
                  "키워드": "={{ $json.keyword }}",
                  "상태": "={{ $json.status }}",
                  "제목": "={{ $json.title }}",
                  "메타설명": "={{ $json.meta }}",
                  "본문": "={{ $json.body }}",
                  "생성일": "={{ $json.date }}"
                },
                "schema": [
                  {
                    "id": "키워드",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "키워드",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "상태",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "상태",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "제목",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "제목",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "메타설명",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "메타설명",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "본문",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "본문",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "생성일",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "생성일",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  }
                ],
                "matchingColumns": [
                  "키워드"
                ]
              },
              "options": {}
            },
            "id": "ea54a9eb-9842-5102-aa84-b19bfba120fe",
            "name": "시트에 초안 저장·상태 변경",
            "type": "n8n-nodes-base.googleSheets",
            "typeVersion": 4.5,
            "position": [
              1560,
              250
            ],
            "notes": "💾 같은 '키워드' 행을 찾아 제목·메타설명·본문을 채우고 상태를 '초안완료'로 바꿉니다. 시트 ID와 탭 이름('키워드')을 확인하세요. 🔑 자격증명: Google Sheets OAuth2."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "=✍️ 블로그 초안 완성!\n키워드: {{ $json.keyword }}\n제목: {{ $json.title }}\n\n시트의 '본문' 열을 복사해 네이버 블로그에 붙여넣으세요.",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "c8a9344c-1c74-5cba-a2fa-9e5cce24d1b6",
            "name": "완성 알림 보내기",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              1820,
              250
            ],
            "notes": "📲 완성 알림을 받을 텔레그램 chat ID를 넣으세요. 🔑 자격증명: Telegram. 알림이 필요 없으면 이 노드를 삭제하세요."
          },
          {
            "parameters": {},
            "id": "d2ca7733-fd51-5e87-95b6-21cec8459e17",
            "name": "대기 키워드 없음 → 종료",
            "type": "n8n-nodes-base.noOp",
            "typeVersion": 1,
            "position": [
              1040,
              540
            ],
            "notes": "😴 시트에 상태가 '대기'인 키워드가 없으면 아무 일도 하지 않고 끝냅니다. 시트에 키워드를 추가하고 상태를 '대기'로 적어 두세요."
          }
        ],
        "pinData": {},
        "connections": {
          "매일 오전 10시 실행": {
            "main": [
              [
                {
                  "node": "키워드 시트 읽기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "키워드 시트 읽기": {
            "main": [
              [
                {
                  "node": "대기 키워드 1건 고르기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "대기 키워드 1건 고르기": {
            "main": [
              [
                {
                  "node": "대기 키워드 있음?",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "대기 키워드 있음?": {
            "main": [
              [
                {
                  "node": "AI 블로그 초안 작성 (Gemini)",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "대기 키워드 없음 → 종료",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "AI 블로그 초안 작성 (Gemini)": {
            "main": [
              [
                {
                  "node": "제목·메타·본문 조립",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "제목·메타·본문 조립": {
            "main": [
              [
                {
                  "node": "시트에 초안 저장·상태 변경",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "시트에 초안 저장·상태 변경": {
            "main": [
              [
                {
                  "node": "완성 알림 보내기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "active": false,
        "settings": {
          "executionOrder": "v1",
          "timezone": "Asia/Seoul"
        },
        "versionId": "d9da218a-142d-592d-8132-19397a274acb",
        "meta": {
          "templateCredsSetupCompleted": false
        },
        "tags": [
          {
            "name": "셀러 자동화"
          },
          {
            "name": "n8n 셀러 키트 v1.0"
          }
        ]
      }
    },
    {
      "id": "03",
      "file": "03-order-inquiry-alert.json",
      "icon": "🔔",
      "accent": "amber",
      "level": {
        "ko": "중급",
        "en": "Medium"
      },
      "nodeCount": 8,
      "name": "03 · 신규 주문·문의 즉시 알림 (긴급/일반 분기)",
      "ko": {
        "title": "주문·문의 즉시 알림",
        "subtitle": "Webhook 수신 → 긴급/일반 분기 → 텔레그램·Slack + 시트 기록",
        "desc": "쇼핑몰·신청 폼·챗봇에서 주문이나 문의 JSON을 보내면, 내용을 분석해 '긴급(환불·파손·당일 등)'과 '일반'으로 나눠 텔레그램과 Slack으로 즉시 알리고 구글 시트 '주문로그'에 빠짐없이 쌓습니다.",
        "effects": [
          "긴급 단어·10만 원 이상·환불/취소 건을 자동으로 '긴급' 분류",
          "텔레그램·Slack으로 즉시 알림 (긴급은 🚨 표시)",
          "모든 접수를 구글 시트에 자동 기록 (처리상태 '미처리')"
        ],
        "trigger": "Webhook POST /webhook/seller-order-inquiry",
        "sheet": {
          "tab": "주문로그",
          "columns": [
            "접수일시",
            "구분",
            "주문번호",
            "고객명",
            "상품",
            "금액",
            "채널",
            "내용",
            "우선순위",
            "처리상태"
          ],
          "how": "POST JSON 예시: {\"type\":\"주문\",\"name\":\"홍길동\",\"product\":\"제주 감귤 5kg\",\"amount\":29900,\"message\":\"내일 오전까지 받고 싶어요\",\"orderNo\":\"20261228-0001\",\"channel\":\"스마트스토어\"}"
        },
        "apis": [
          {
            "name": "Webhook",
            "cost": "무료",
            "need": "필수",
            "note": "n8n 내장 기능, 추가 가입 없음"
          },
          {
            "name": "Telegram Bot",
            "cost": "무료",
            "need": "필수",
            "note": "봇 토큰 + 내 chat ID"
          },
          {
            "name": "Slack",
            "cost": "무료",
            "need": "선택",
            "note": "봇 토큰(chat:write) + 채널 ID. 안 쓰면 노드 삭제"
          },
          {
            "name": "Google Sheets",
            "cost": "무료",
            "need": "필수",
            "note": "주문로그 기록"
          }
        ],
        "steps": [
          "Telegram · Slack · Google Sheets 자격증명 연결",
          "노드 안의 REPLACE_WITH_... 값을 내 chat ID·채널 ID·시트 URL로 교체",
          "Execute workflow를 누른 상태에서 테스트 주소 /webhook-test/seller-order-inquiry 로 JSON 1회 POST",
          "긴급/일반 알림과 시트 기록 확인",
          "Active 켜기 → 운영 주소 /webhook/seller-order-inquiry 사용"
        ]
      },
      "en": {
        "title": "Order & Inquiry Instant Alert",
        "subtitle": "Webhook → urgent/normal branch → Telegram · Slack + sheet log",
        "desc": "Point any store, form or chatbot at the webhook. Each order or inquiry is classified as urgent (refund, damage, same-day…) or normal, pushed straight to Telegram and Slack, and logged in a Google Sheets '주문로그' tab.",
        "effects": [
          "Auto-classifies urgent when keywords, ₩100k+ or refund/cancel appear",
          "Instant Telegram + Slack alerts (urgent flagged 🚨)",
          "Every submission logged to Google Sheets with status '미처리'"
        ],
        "trigger": "Webhook POST /webhook/seller-order-inquiry",
        "sheet": {
          "tab": "주문로그",
          "columns": [
            "접수일시",
            "구분",
            "주문번호",
            "고객명",
            "상품",
            "금액",
            "채널",
            "내용",
            "우선순위",
            "처리상태"
          ],
          "how": "Sample POST JSON: {\"type\":\"주문\",\"name\":\"홍길동\",\"product\":\"제주 감귤 5kg\",\"amount\":29900,\"message\":\"내일 오전까지 받고 싶어요\",\"orderNo\":\"20261228-0001\",\"channel\":\"스마트스토어\"}"
        },
        "apis": [
          {
            "name": "Webhook",
            "cost": "Free",
            "need": "Required",
            "note": "Built into n8n, no extra signup"
          },
          {
            "name": "Telegram Bot",
            "cost": "Free",
            "need": "Required",
            "note": "Bot token + your chat ID"
          },
          {
            "name": "Slack",
            "cost": "Free",
            "need": "Optional",
            "note": "Bot token (chat:write) + channel ID; delete nodes if unused"
          },
          {
            "name": "Google Sheets",
            "cost": "Free",
            "need": "Required",
            "note": "Order log"
          }
        ],
        "steps": [
          "Connect Telegram, Slack and Google Sheets credentials",
          "Replace REPLACE_WITH_... with your chat ID, channel ID and sheet URL",
          "With 'Execute workflow' running, POST one JSON to /webhook-test/seller-order-inquiry",
          "Confirm urgent/normal alerts and the sheet row",
          "Turn Active on → use /webhook/seller-order-inquiry in production"
        ]
      },
      "workflow": {
        "name": "03 · 신규 주문·문의 즉시 알림 (긴급/일반 분기)",
        "nodes": [
          {
            "parameters": {
              "content": "## 🔔 03 · 신규 주문·문의 즉시 알림\n쇼핑몰·신청 폼·챗봇에서 JSON을 보내면 긴급/일반으로 나눠 텔레그램·Slack으로 바로 알리고 시트에 기록합니다.\n\n**사용 전** Telegram(봇 토큰) · Slack(선택) · Google Sheets OAuth2 연결, 노드 안의 REPLACE_WITH_... 교체\n\n**보내는 JSON** `type, name, product, amount, message, orderNo, channel`",
              "height": 240,
              "width": 640,
              "color": 4
            },
            "id": "32f4206c-2536-56d7-9df4-4120c3d4f0c0",
            "name": "안내 03",
            "type": "n8n-nodes-base.stickyNote",
            "typeVersion": 1,
            "position": [
              -80,
              60
            ]
          },
          {
            "parameters": {
              "httpMethod": "POST",
              "path": "seller-order-inquiry",
              "responseMode": "onReceived",
              "options": {}
            },
            "id": "605a3e85-42f4-5ac0-b677-ec57e0e86d91",
            "name": "주문·문의 수신 (Webhook)",
            "type": "n8n-nodes-base.webhook",
            "typeVersion": 2,
            "position": [
              0,
              380
            ],
            "notes": "🔌 외부(쇼핑몰·신청 폼·챗봇·Zapier 등)가 아래 주소로 POST JSON을 보내면 바로 실행됩니다.\n· 셀프호스팅 주소: http://내 n8n 주소/webhook/seller-order-inquiry\n· 테스트용 주소: http://내 n8n 주소/webhook-test/seller-order-inquiry (Execute workflow 누른 상태에서 1회)\n· 받는 JSON 예시: {\"type\":\"주문\",\"name\":\"홍길동\",\"product\":\"제주 감귤 5kg\",\"amount\":29900,\"message\":\"내일 오전까지 받고 싶어요\",\"orderNo\":\"20261228-0001\",\"channel\":\"스마트스토어\"}"
          },
          {
            "parameters": {
              "jsCode": "// 외부(쇼핑몰·폼·챗봇)에서 보낸 JSON을 정리하고 긴급/일반을 판정합니다.\nconst first = $input.first().json || {};\nconst body = first.body && typeof first.body === 'object' ? first.body : first;\n\nconst type = String(body.type || '문의');\nconst name = String(body.name || body.customer || '이름 없음');\nconst product = String(body.product || body.item || '-');\nconst amount = Number(body.amount || 0);\nconst channel = String(body.channel || '웹훅');\nconst message = String(body.message || body.content || '');\nconst orderNo = String(body.orderNo || body.order_no || ('NO-' + Date.now()));\n\nconst urgentWords = ['급해', '급한', '급하게', '환불', '취소', '불량', '파손', '상했', '상하', '냄새', '오배송', '잘못', '당일', '오늘', '내일', '빠르게', '클레임', '신고', '소비자원', '보상'];\nconst urgent = urgentWords.some((w) => message.includes(w)) || amount >= 100000 || type === '환불' || type === '취소';\nconst priority = urgent ? '긴급' : '일반';\nconst now = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().replace('T', ' ').slice(0, 19);\nconst esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst amountText = amount ? amount.toLocaleString('ko-KR') + '원' : '-';\n\nconst telegramHtml = [\n  urgent ? '🚨 <b>[긴급 ' + esc(type) + ']</b> 고객 응대가 필요합니다!' : '🔔 <b>[일반 ' + esc(type) + ']</b> 새 접수가 들어왔어요.',\n  '',\n  '<b>고객</b> ' + esc(name) + ' (' + esc(channel) + ')',\n  '<b>상품</b> ' + esc(product),\n  '<b>금액</b> ' + amountText,\n  '<b>주문번호</b> ' + esc(orderNo),\n  '<b>내용</b> ' + (esc(message) || '-'),\n  '',\n  '<b>우선순위</b> ' + priority + ' · 접수 ' + now,\n].join('\\n');\n\nconst slackText = [\n  urgent ? ':rotating_light: *[긴급 ' + type + ']* 고객 응대가 필요합니다!' : ':bell: *[일반 ' + type + ']* 새 접수가 들어왔어요.',\n  '*고객* ' + name + ' (' + channel + ')',\n  '*상품* ' + product + ' / ' + amountText,\n  '*주문번호* ' + orderNo,\n  '*내용* ' + (message || '-'),\n  '*우선순위* ' + priority + ' · 접수 ' + now,\n].join('\\n');\n\nconst row = {\n  '접수일시': now,\n  '구분': type,\n  '주문번호': orderNo,\n  '고객명': name,\n  '상품': product,\n  '금액': amount,\n  '채널': channel,\n  '내용': message,\n  '우선순위': priority,\n  '처리상태': '미처리',\n};\n\nreturn [{ json: { urgent, priority, type, orderNo, telegramHtml, slackText, row } }];"
            },
            "id": "9bdfc1fe-3c38-5fa5-9f36-3ff3fee1482a",
            "name": "주문 정보 정리·긴급도 판정",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              240,
              380
            ],
            "notes": "⚖️ 내용에 '환불·파손·급해·당일' 같은 단어가 있거나, 금액 10만 원 이상이거나, 환불/취소 건이면 '긴급'으로 분류합니다. 기준은 이 노드 코드에서 자유롭게 고치세요."
          },
          {
            "parameters": {
              "options": {},
              "conditions": {
                "options": {
                  "version": 2,
                  "leftValue": "",
                  "caseSensitive": true,
                  "typeValidation": "loose"
                },
                "combinator": "and",
                "conditions": [
                  {
                    "id": "089a7b47-ae70-54aa-ab1a-ef2f270bb883",
                    "operator": {
                      "type": "string",
                      "operation": "equals"
                    },
                    "leftValue": "={{ $json.priority }}",
                    "rightValue": "긴급"
                  }
                ]
              }
            },
            "id": "0c62c98f-931f-573f-bb9d-09d9bf903ef7",
            "name": "긴급인가?",
            "type": "n8n-nodes-base.if",
            "typeVersion": 2.2,
            "position": [
              500,
              380
            ],
            "notes": "🔀 긴급(True) → 위쪽 🚨 알림 / 일반(False) → 아래쪽 🔔 알림."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "={{ $json.telegramHtml }}",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "18cbfeb0-3e1c-511d-8d49-65ffc4b61007",
            "name": "🚨 긴급 텔레그램 알림",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              760,
              230
            ],
            "notes": "📲 긴급 건을 텔레그램으로 즉시 받습니다. 🔑 자격증명: Telegram, chatId는 내 chat ID로 바꾸세요."
          },
          {
            "parameters": {
              "select": "channel",
              "channelId": {
                "__rl": true,
                "mode": "id",
                "value": "REPLACE_WITH_YOUR_SLACK_CHANNEL_ID"
              },
              "text": "={{ $('주문 정보 정리·긴급도 판정').first().json.slackText }}",
              "otherOptions": {}
            },
            "id": "9a80de69-3a41-54a3-b4ae-0ba9aeae361a",
            "name": "🚨 긴급 Slack 알림",
            "type": "n8n-nodes-base.slack",
            "typeVersion": 2.3,
            "position": [
              1020,
              230
            ],
            "notes": "💬 긴급 건을 Slack 채널로도 보냅니다. 🔑 자격증명: Slack(봇 토큰, chat:write 권한). 채널 ID는 채널 주소 끝의 C로 시작하는 값입니다. Slack을 안 쓰면 이 노드를 삭제하세요."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "={{ $json.telegramHtml }}",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "aa0eb5c7-18dc-5d68-92d9-48f0febaa032",
            "name": "🔔 일반 텔레그램 알림",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              760,
              530
            ],
            "notes": "📲 일반 건을 텔레그램으로 받습니다. 🔑 자격증명: Telegram, chatId는 내 chat ID로 바꾸세요."
          },
          {
            "parameters": {
              "select": "channel",
              "channelId": {
                "__rl": true,
                "mode": "id",
                "value": "REPLACE_WITH_YOUR_SLACK_CHANNEL_ID"
              },
              "text": "={{ $('주문 정보 정리·긴급도 판정').first().json.slackText }}",
              "otherOptions": {}
            },
            "id": "19a01040-7d98-5b37-95d3-7b4f70e23993",
            "name": "🔔 일반 Slack 알림",
            "type": "n8n-nodes-base.slack",
            "typeVersion": 2.3,
            "position": [
              1020,
              530
            ],
            "notes": "💬 일반 건을 Slack 채널로 보냅니다. 🔑 자격증명: Slack. 필요 없으면 삭제하세요."
          },
          {
            "parameters": {
              "operation": "append",
              "documentId": {
                "__rl": true,
                "mode": "url",
                "value": "https://docs.google.com/spreadsheets/d/REPLACE_WITH_YOUR_GOOGLE_SHEET_ID/edit"
              },
              "sheetName": {
                "__rl": true,
                "mode": "name",
                "value": "주문로그"
              },
              "columns": {
                "mappingMode": "defineBelow",
                "value": {
                  "접수일시": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['접수일시'] }}",
                  "구분": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['구분'] }}",
                  "주문번호": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['주문번호'] }}",
                  "고객명": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['고객명'] }}",
                  "상품": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['상품'] }}",
                  "금액": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['금액'] }}",
                  "채널": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['채널'] }}",
                  "내용": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['내용'] }}",
                  "우선순위": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['우선순위'] }}",
                  "처리상태": "={{ $('주문 정보 정리·긴급도 판정').first().json.row['처리상태'] }}"
                },
                "schema": [
                  {
                    "id": "접수일시",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "접수일시",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "구분",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "구분",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "주문번호",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "주문번호",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "고객명",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "고객명",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "상품",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "상품",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "금액",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "금액",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "채널",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "채널",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "내용",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "내용",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "우선순위",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "우선순위",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "처리상태",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "처리상태",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  }
                ]
              },
              "options": {}
            },
            "id": "991cfd4a-2c68-5101-89d6-2ad6dd96ec26",
            "name": "주문·문의 시트에 기록",
            "type": "n8n-nodes-base.googleSheets",
            "typeVersion": 4.5,
            "position": [
              1280,
              380
            ],
            "notes": "💾 모든 접수를 구글 시트 '주문로그' 탭에 한 줄씩 쌓습니다. 1행 머리글: 접수일시 | 구분 | 주문번호 | 고객명 | 상품 | 금액 | 채널 | 내용 | 우선순위 | 처리상태. 시트 주소와 탭 이름을 확인하세요. 🔑 자격증명: Google Sheets OAuth2."
          }
        ],
        "pinData": {},
        "connections": {
          "주문·문의 수신 (Webhook)": {
            "main": [
              [
                {
                  "node": "주문 정보 정리·긴급도 판정",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "주문 정보 정리·긴급도 판정": {
            "main": [
              [
                {
                  "node": "긴급인가?",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "긴급인가?": {
            "main": [
              [
                {
                  "node": "🚨 긴급 텔레그램 알림",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "🔔 일반 텔레그램 알림",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "🚨 긴급 텔레그램 알림": {
            "main": [
              [
                {
                  "node": "🚨 긴급 Slack 알림",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "🚨 긴급 Slack 알림": {
            "main": [
              [
                {
                  "node": "주문·문의 시트에 기록",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "🔔 일반 텔레그램 알림": {
            "main": [
              [
                {
                  "node": "🔔 일반 Slack 알림",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "🔔 일반 Slack 알림": {
            "main": [
              [
                {
                  "node": "주문·문의 시트에 기록",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "active": false,
        "settings": {
          "executionOrder": "v1",
          "timezone": "Asia/Seoul"
        },
        "versionId": "d344db74-ca20-5368-940c-88aa2b8fce20",
        "meta": {
          "templateCredsSetupCompleted": false
        },
        "tags": [
          {
            "name": "셀러 자동화"
          },
          {
            "name": "n8n 셀러 키트 v1.0"
          }
        ]
      }
    },
    {
      "id": "04",
      "file": "04-email-cs-auto-draft.json",
      "icon": "📩",
      "accent": "violet",
      "level": {
        "ko": "고급",
        "en": "Advanced"
      },
      "nodeCount": 16,
      "name": "04 · 고객 문의 메일 AI 분류 + 답장 초안",
      "ko": {
        "title": "고객 문의 메일 AI 분류 + 답장 초안",
        "subtitle": "Gmail 문의 → 5개 카테고리 분류 → 카테고리별 답장 초안을 임시보관함에",
        "desc": "Gmail로 들어온 고객 문의를 AI가 주문/배송/환불/협업/기타로 나누고, 카테고리별 지침에 맞춰 정중한 답장 초안을 씁니다. 초안은 Gmail 임시보관함에만 저장되며 자동으로 발송하지 않습니다.",
        "effects": [
          "2단계 AI: 카테고리·긴급도 분류 → 카테고리별 답장 작성",
          "Switch 5갈래 분기로 주문·배송·환불·협업·기타 맞춤 지침 적용",
          "답장은 임시보관함에만 저장(자동 발송 없음) + 원본은 읽음 처리"
        ],
        "trigger": "새 메일 1분마다 확인 (Gmail Trigger)",
        "sheet": null,
        "apis": [
          {
            "name": "Gmail (Gmail Trigger + Draft)",
            "cost": "무료",
            "need": "필수",
            "note": "OAuth2 연결. 읽지 않은 새 메일만 확인"
          },
          {
            "name": "Google Gemini API",
            "cost": "무료 한도",
            "need": "필수",
            "note": "분류 1회 + 답장 1회 호출"
          },
          {
            "name": "Telegram Bot",
            "cost": "무료",
            "need": "선택",
            "note": "새 문의 알림"
          }
        ],
        "steps": [
          "Gmail OAuth2 · Header Auth(Gemini) 자격증명 연결",
          "(선택) Gmail Trigger의 검색어(q)로 특정 주소·제목만 감지하도록 제한",
          "내 메일 주소로 테스트 문의 메일 1통 보내기",
          "Gmail 임시보관함에 초안이 생겼는지 확인",
          "Active 켜기 — 초안을 읽고 고친 뒤 직접 발송"
        ]
      },
      "en": {
        "title": "Customer Email AI Triage + Reply Draft",
        "subtitle": "Gmail inquiry → 5-way classification → tailored draft in Drafts",
        "desc": "AI reads each new Gmail inquiry, classifies it as order / shipping / refund / partnership / other, and writes a polite reply draft using category-specific guidance. The draft is saved to Gmail Drafts only — never sent automatically.",
        "effects": [
          "Two-stage AI: classify category & urgency → write the reply",
          "Switch with five branches: order, shipping, refund, partnership, other",
          "Draft saved only (never auto-sent) + original marked as read"
        ],
        "trigger": "Checks for new mail every minute (Gmail Trigger)",
        "sheet": null,
        "apis": [
          {
            "name": "Gmail (Trigger + Draft)",
            "cost": "Free",
            "need": "Required",
            "note": "OAuth2; only unread new mail"
          },
          {
            "name": "Google Gemini API",
            "cost": "Free tier",
            "need": "Required",
            "note": "One call to classify, one to draft"
          },
          {
            "name": "Telegram Bot",
            "cost": "Free",
            "need": "Optional",
            "note": "New inquiry alert"
          }
        ],
        "steps": [
          "Connect Gmail OAuth2 and Header Auth (Gemini) credentials",
          "(Optional) Narrow the Gmail Trigger query (q) to specific senders or subjects",
          "Send one test inquiry to your own inbox",
          "Check that a draft appeared in Gmail Drafts",
          "Turn Active on — review and edit each draft before sending"
        ]
      },
      "workflow": {
        "name": "04 · 고객 문의 메일 AI 분류 + 답장 초안",
        "nodes": [
          {
            "parameters": {
              "content": "## 📩 04 · 고객 문의 메일 AI 분류 + 답장 초안\nGmail로 들어온 고객 문의를 AI가 주문/배송/환불/협업/기타로 나누고, 카테고리에 맞는 답장 초안을 Gmail 임시보관함에 만들어 둡니다. (자동 발송 안 함)\n\n**사용 전** Gmail OAuth2 · Header Auth(AI) · Telegram(선택)",
              "height": 230,
              "width": 640,
              "color": 4
            },
            "id": "3d329cd7-35b4-5399-994b-e6b8ef400823",
            "name": "안내 04",
            "type": "n8n-nodes-base.stickyNote",
            "typeVersion": 1,
            "position": [
              -80,
              60
            ]
          },
          {
            "parameters": {
              "pollTimes": {
                "item": [
                  {
                    "mode": "everyMinute"
                  }
                ]
              },
              "simple": false,
              "filters": {
                "readStatus": "unread",
                "includeSpamTrash": false,
                "q": ""
              },
              "options": {}
            },
            "id": "77550f02-2727-5d08-9ca1-f61f94a8f0e3",
            "name": "새 고객 문의 메일 감지 (Gmail)",
            "type": "n8n-nodes-base.gmailTrigger",
            "typeVersion": 1.2,
            "position": [
              0,
              420
            ],
            "notes": "📥 Gmail 받은편지함에 '읽지 않은' 새 메일이 오면 1분마다 확인해 실행합니다. 🔑 자격증명: Gmail OAuth2. 특정 주소만 보게 하려면 filters의 q에 `from:고객주소` 나 `subject:문의` 를 넣으세요."
          },
          {
            "parameters": {
              "jsCode": "// Gmail에서 받은 메일에서 제목·보낸 사람·본문을 꺼내 분류 프롬프트를 만듭니다.\nconst mail = $input.first().json || {};\nconst headers = mail.headers || {};\nconst subject = String(headers.subject || headers.Subject || mail.subject || '(제목 없음)');\nconst fromRaw = String(headers.from || headers.From || (mail.from && mail.from.text) || '');\nconst m = fromRaw.match(/<([^>]+)>/);\nconst fromEmail = (m ? m[1] : fromRaw).trim();\n\nlet body = String(mail.text || mail.textPlain || '').trim();\nif (!body && mail.html) {\n  body = String(mail.html)\n    .replace(/<style[\\s\\S]*?<\\/style>/gi, ' ')\n    .replace(/<script[\\s\\S]*?<\\/script>/gi, ' ')\n    .replace(/<[^>]+>/g, ' ')\n    .replace(/\\s+/g, ' ')\n    .trim();\n}\nif (!body) body = String(mail.snippet || '');\nbody = body.slice(0, 3000);\n\nconst prompt = [\n  '아래 고객 이메일을 분류하세요. 온라인 쇼핑몰·1인 사업자의 고객지원 담당자 입장입니다.',\n  '카테고리는 주문 / 배송 / 환불 / 협업 / 기타 중 하나만 고르세요.',\n  '- 주문: 주문·결제·상품 문의, 옵션·수량 변경, 입고 문의',\n  '- 배송: 배송 조회, 도착 지연, 주소 변경, 배송 전 확인, 출고 일정',\n  '- 환불: 환불·취소·교환·불량·파손·보상 요청, 강한 불만',\n  '- 협업: 광고, 제휴, 방송·콘텐츠 협업, 납품·도매 제안',\n  '- 기타: 위에 해당하지 않는 일반 문의·스팸성 메일',\n  'urgency: 고객이 화가 났거나 환불·취소·보상·기한이 걸린 건이면 \"긴급\", 일반 문의는 \"보통\", 광고·스팸성은 \"낮음\".',\n  '아래 키를 가진 JSON 하나만 출력하세요. 설명·코드블록(```) 금지.',\n  '{\"category\":\"주문|배송|환불|협업|기타\",\"urgency\":\"긴급|보통|낮음\",\"summary\":\"한 줄 요약(40자 이내)\",\"customerName\":\"보낸 사람 이름 또는 빈 문자열\"}',\n  '',\n  '보낸 사람: ' + fromRaw,\n  '제목: ' + subject,\n  '본문:',\n  body,\n].join('\\n');\n\nreturn [{ json: { subject, from: fromRaw, fromEmail, body, snippet: String(mail.snippet || ''), messageId: mail.id || '', threadId: mail.threadId || '', prompt } }];"
            },
            "id": "9bd5b4df-5eb9-5e2b-a82e-370534efbab3",
            "name": "메일 정리·본문 추출",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              250,
              420
            ],
            "notes": "🧹 Gmail 메일에서 제목·보낸 사람·본문을 꺼내 AI 분류 질문을 만듭니다. 본문은 3,000자까지만 사용합니다."
          },
          {
            "parameters": {
              "method": "POST",
              "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
              "authentication": "genericCredentialType",
              "genericAuthType": "httpHeaderAuth",
              "sendBody": true,
              "specifyBody": "json",
              "jsonBody": "={{ JSON.stringify({ model: 'gemini-2.5-flash', temperature: 0.1, messages: [{ role: 'system', content: \"당신은 온라인 쇼핑몰 고객지원(CS) 담당자입니다. 고객 메일을 기준에 맞게 정확히 분류하고, 요청한 JSON만 출력합니다.\" },{ role: 'user', content: $json.prompt }] }) }}",
              "options": {
                "timeout": 60000
              }
            },
            "id": "6f91e520-d01a-553d-bd9d-3d2d6bffef41",
            "name": "1단계 · AI 카테고리 분류 (Gemini)",
            "type": "n8n-nodes-base.httpRequest",
            "typeVersion": 4.2,
            "position": [
              500,
              420
            ],
            "notes": "🤖 Google Gemini 호출. 🔑 자격증명: 'Header Auth' (Name: Authorization, Value: Bearer 내 Gemini API 키)."
          },
          {
            "parameters": {
              "jsCode": "// AI가 고른 카테고리·긴급도를 정리합니다. 파싱에 실패하면 '기타'로 처리합니다.\nconst res = $input.first().json || {};\nconst raw = String((res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || '');\nconst cleaned = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();\n\nlet cls = {};\ntry {\n  cls = JSON.parse(cleaned.slice(cleaned.indexOf('{'), cleaned.lastIndexOf('}') + 1));\n} catch (e) {\n  cls = {};\n}\n\nconst allowed = ['주문', '배송', '환불', '협업', '기타'];\nconst category = allowed.includes(cls.category) ? cls.category : '기타';\nconst urgency = ['긴급', '보통', '낮음'].includes(cls.urgency) ? cls.urgency : '보통';\nconst prev = $('메일 정리·본문 추출').first().json;\n\nreturn [{ json: {\n  category,\n  urgency,\n  summary: String(cls.summary || prev.snippet || '').slice(0, 120),\n  customerName: String(cls.customerName || ''),\n  subject: prev.subject,\n  from: prev.from,\n  fromEmail: prev.fromEmail,\n  body: prev.body,\n  messageId: prev.messageId,\n  threadId: prev.threadId,\n} }];"
            },
            "id": "34385959-f19f-5f89-831c-069fbf4c23a3",
            "name": "분류 결과 파싱",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              750,
              420
            ],
            "notes": "📌 AI 답변에서 카테고리(주문/배송/환불/협업/기타)와 긴급도를 꺼냅니다. 실패하면 '기타'로 안전하게 처리합니다."
          },
          {
            "parameters": {
              "rules": {
                "values": [
                  {
                    "conditions": {
                      "options": {
                        "leftValue": "",
                        "caseSensitive": true,
                        "typeValidation": "strict"
                      },
                      "combinator": "and",
                      "conditions": [
                        {
                          "id": "82532341-b3d0-53b6-a57f-1e81c141894c",
                          "operator": {
                            "type": "string",
                            "operation": "equals"
                          },
                          "leftValue": "={{ $json.category }}",
                          "rightValue": "주문"
                        }
                      ]
                    },
                    "renameOutput": true,
                    "outputKey": "주문"
                  },
                  {
                    "conditions": {
                      "options": {
                        "leftValue": "",
                        "caseSensitive": true,
                        "typeValidation": "strict"
                      },
                      "combinator": "and",
                      "conditions": [
                        {
                          "id": "bfb884ca-f9b8-52ec-bbc7-3dd5476a8f9b",
                          "operator": {
                            "type": "string",
                            "operation": "equals"
                          },
                          "leftValue": "={{ $json.category }}",
                          "rightValue": "배송"
                        }
                      ]
                    },
                    "renameOutput": true,
                    "outputKey": "배송"
                  },
                  {
                    "conditions": {
                      "options": {
                        "leftValue": "",
                        "caseSensitive": true,
                        "typeValidation": "strict"
                      },
                      "combinator": "and",
                      "conditions": [
                        {
                          "id": "140f858b-c98d-5125-892e-34452d16dafa",
                          "operator": {
                            "type": "string",
                            "operation": "equals"
                          },
                          "leftValue": "={{ $json.category }}",
                          "rightValue": "환불"
                        }
                      ]
                    },
                    "renameOutput": true,
                    "outputKey": "환불"
                  },
                  {
                    "conditions": {
                      "options": {
                        "leftValue": "",
                        "caseSensitive": true,
                        "typeValidation": "strict"
                      },
                      "combinator": "and",
                      "conditions": [
                        {
                          "id": "5c42d3cf-b381-5ee2-a48a-dfd964478d29",
                          "operator": {
                            "type": "string",
                            "operation": "equals"
                          },
                          "leftValue": "={{ $json.category }}",
                          "rightValue": "협업"
                        }
                      ]
                    },
                    "renameOutput": true,
                    "outputKey": "협업"
                  }
                ]
              },
              "options": {
                "fallbackOutput": "extra"
              }
            },
            "id": "5aab4c44-eaa4-5c4e-a880-e82339cc976e",
            "name": "카테고리별 분기 (Switch)",
            "type": "n8n-nodes-base.switch",
            "typeVersion": 3,
            "position": [
              1000,
              420
            ],
            "notes": "🔀 주문·배송·환불·협업·기타 5갈래로 나눠 각 카테고리에 맞는 답장 지침을 고릅니다. 규칙에 없는 값은 맨 아래 '기타' 출력으로 갑니다."
          },
          {
            "parameters": {
              "mode": "manual",
              "options": {},
              "assignments": {
                "assignments": [
                  {
                    "id": "3ef97d72-28be-5cdb-9749-53fdc3fb8dfa",
                    "name": "prompt",
                    "type": "string",
                    "value": "=당신은 온라인 쇼핑몰 고객지원 담당자입니다. 아래 고객 메일(분류: 주문 / 긴급도: {{ $json.urgency }})에 보낼 답장 초안을 한국어 존댓말로 작성하세요.\n\n[이 카테고리 답장 지침 · 주문 문의]\n주문번호·상품명·옵션·수량을 확인해 달라고 정중히 묻고, 결제·출고 일정(영업일 기준 1~3일) 안내, 변경 가능 여부는 [확인 필요]로 표시합니다.\n\n[고객 메일]\n보낸 사람: {{ $json.from }}\n제목: {{ $json.subject }}\n본문:\n{{ $json.body }}\n\n[출력 형식]\n- 첫 줄: 제목: Re: 원래 제목\n- 한 줄 띄우고 본문만(150~300자): 인사 → 확인 → 안내 → 마무리\n- 확인이 필요한 정보는 [확인 필요: ...]로 표시\n- 서명은 \"고객지원팀 드림\"\n- 마크다운 기호(**, #) 없이 일반 텍스트로"
                  },
                  {
                    "id": "5ee29ebe-2be4-5180-9b82-0e5e2e321549",
                    "name": "categoryLabel",
                    "type": "string",
                    "value": "주문"
                  },
                  {
                    "id": "7efba785-04ec-5e7e-b448-2071f1b0cbfd",
                    "name": "emoji",
                    "type": "string",
                    "value": "🛒"
                  }
                ]
              },
              "includeOtherFields": true
            },
            "id": "1bef4ae7-0e53-5700-9052-7967f7a14812",
            "name": "답장 지침 · 주문",
            "type": "n8n-nodes-base.set",
            "typeVersion": 3.4,
            "position": [
              1260,
              110
            ],
            "notes": "📝 주문 문의에 맞는 답장 지침과 출력 형식을 붙입니다. 문구를 내 쇼핑몰 정책에 맞게 고쳐도 됩니다."
          },
          {
            "parameters": {
              "mode": "manual",
              "options": {},
              "assignments": {
                "assignments": [
                  {
                    "id": "13115921-e262-5876-b7c8-c74da4b8285d",
                    "name": "prompt",
                    "type": "string",
                    "value": "=당신은 온라인 쇼핑몰 고객지원 담당자입니다. 아래 고객 메일(분류: 배송 / 긴급도: {{ $json.urgency }})에 보낼 답장 초안을 한국어 존댓말로 작성하세요.\n\n[이 카테고리 답장 지침 · 배송 문의]\n운송장 번호로 배송 조회를 안내하고, 도착 예정일과 지연 시 사과·대안을 제시합니다. 주소 변경은 발송 전에만 가능하다고 안내합니다.\n\n[고객 메일]\n보낸 사람: {{ $json.from }}\n제목: {{ $json.subject }}\n본문:\n{{ $json.body }}\n\n[출력 형식]\n- 첫 줄: 제목: Re: 원래 제목\n- 한 줄 띄우고 본문만(150~300자): 인사 → 확인 → 안내 → 마무리\n- 확인이 필요한 정보는 [확인 필요: ...]로 표시\n- 서명은 \"고객지원팀 드림\"\n- 마크다운 기호(**, #) 없이 일반 텍스트로"
                  },
                  {
                    "id": "d10f2d6d-db33-55c2-911f-55d0a15ff5f0",
                    "name": "categoryLabel",
                    "type": "string",
                    "value": "배송"
                  },
                  {
                    "id": "80745c64-21de-5c98-a617-1c5522cee713",
                    "name": "emoji",
                    "type": "string",
                    "value": "🚚"
                  }
                ]
              },
              "includeOtherFields": true
            },
            "id": "1d8f6be6-6bda-571d-8107-fff0fac38ffd",
            "name": "답장 지침 · 배송",
            "type": "n8n-nodes-base.set",
            "typeVersion": 3.4,
            "position": [
              1260,
              270
            ],
            "notes": "📝 배송 문의에 맞는 답장 지침과 출력 형식을 붙입니다. 문구를 내 쇼핑몰 정책에 맞게 고쳐도 됩니다."
          },
          {
            "parameters": {
              "mode": "manual",
              "options": {},
              "assignments": {
                "assignments": [
                  {
                    "id": "227bf448-f10d-55d5-928d-6ccbecd758be",
                    "name": "prompt",
                    "type": "string",
                    "value": "=당신은 온라인 쇼핑몰 고객지원 담당자입니다. 아래 고객 메일(분류: 환불 / 긴급도: {{ $json.urgency }})에 보낼 답장 초안을 한국어 존댓말로 작성하세요.\n\n[이 카테고리 답장 지침 · 환불·취소·불량]\n먼저 불편을 진심으로 사과하고, 환불·교환 절차와 필요한 사진(파손·불량), 처리 기간(확인 후 2~3영업일)을 차분히 안내합니다. 보상 범위는 단정하지 말고 [확인 필요]로 표시합니다.\n\n[고객 메일]\n보낸 사람: {{ $json.from }}\n제목: {{ $json.subject }}\n본문:\n{{ $json.body }}\n\n[출력 형식]\n- 첫 줄: 제목: Re: 원래 제목\n- 한 줄 띄우고 본문만(150~300자): 인사 → 확인 → 안내 → 마무리\n- 확인이 필요한 정보는 [확인 필요: ...]로 표시\n- 서명은 \"고객지원팀 드림\"\n- 마크다운 기호(**, #) 없이 일반 텍스트로"
                  },
                  {
                    "id": "5486f5bc-5a0b-594c-b943-952f3d73f10a",
                    "name": "categoryLabel",
                    "type": "string",
                    "value": "환불"
                  },
                  {
                    "id": "c4e07c71-1f16-5bd4-8748-79b06117f0a3",
                    "name": "emoji",
                    "type": "string",
                    "value": "💸"
                  }
                ]
              },
              "includeOtherFields": true
            },
            "id": "a8d0b505-76f8-5c26-bbd4-dd0d5635c7ca",
            "name": "답장 지침 · 환불",
            "type": "n8n-nodes-base.set",
            "typeVersion": 3.4,
            "position": [
              1260,
              430
            ],
            "notes": "📝 환불·취소·불량에 맞는 답장 지침과 출력 형식을 붙입니다. 문구를 내 쇼핑몰 정책에 맞게 고쳐도 됩니다."
          },
          {
            "parameters": {
              "mode": "manual",
              "options": {},
              "assignments": {
                "assignments": [
                  {
                    "id": "b495c228-e2f0-5426-bb28-f1e6d0d1bcf9",
                    "name": "prompt",
                    "type": "string",
                    "value": "=당신은 온라인 쇼핑몰 고객지원 담당자입니다. 아래 고객 메일(분류: 협업 / 긴급도: {{ $json.urgency }})에 보낼 답장 초안을 한국어 존댓말로 작성하세요.\n\n[이 카테고리 답장 지침 · 협업·제휴]\n제안에 관심과 감사를 표하고, 예산·일정·채널 규모 등 확인이 필요한 항목을 질문으로 정리합니다. 거절 시에도 부드럽게 안내합니다.\n\n[고객 메일]\n보낸 사람: {{ $json.from }}\n제목: {{ $json.subject }}\n본문:\n{{ $json.body }}\n\n[출력 형식]\n- 첫 줄: 제목: Re: 원래 제목\n- 한 줄 띄우고 본문만(150~300자): 인사 → 확인 → 안내 → 마무리\n- 확인이 필요한 정보는 [확인 필요: ...]로 표시\n- 서명은 \"고객지원팀 드림\"\n- 마크다운 기호(**, #) 없이 일반 텍스트로"
                  },
                  {
                    "id": "2c237fc0-5cba-557f-9f91-8642f43406b8",
                    "name": "categoryLabel",
                    "type": "string",
                    "value": "협업"
                  },
                  {
                    "id": "7188d9d1-07f2-5137-a8a6-f7c39b89a348",
                    "name": "emoji",
                    "type": "string",
                    "value": "🤝"
                  }
                ]
              },
              "includeOtherFields": true
            },
            "id": "eebc9681-fb1b-52dc-8dbb-aa109c8ab321",
            "name": "답장 지침 · 협업",
            "type": "n8n-nodes-base.set",
            "typeVersion": 3.4,
            "position": [
              1260,
              590
            ],
            "notes": "📝 협업·제휴에 맞는 답장 지침과 출력 형식을 붙입니다. 문구를 내 쇼핑몰 정책에 맞게 고쳐도 됩니다."
          },
          {
            "parameters": {
              "mode": "manual",
              "options": {},
              "assignments": {
                "assignments": [
                  {
                    "id": "645102ca-18d6-50e1-a0ce-94672b8f9674",
                    "name": "prompt",
                    "type": "string",
                    "value": "=당신은 온라인 쇼핑몰 고객지원 담당자입니다. 아래 고객 메일(분류: 기타 / 긴급도: {{ $json.urgency }})에 보낼 답장 초안을 한국어 존댓말로 작성하세요.\n\n[이 카테고리 답장 지침 · 일반 문의]\n문의 요지를 한 줄로 되짚어 주고, 답변 가능한 내용은 안내하되 담당자 확인이 필요하면 [확인 필요]로 표시합니다. 스팸성 메일이면 짧게 정중히 답합니다.\n\n[고객 메일]\n보낸 사람: {{ $json.from }}\n제목: {{ $json.subject }}\n본문:\n{{ $json.body }}\n\n[출력 형식]\n- 첫 줄: 제목: Re: 원래 제목\n- 한 줄 띄우고 본문만(150~300자): 인사 → 확인 → 안내 → 마무리\n- 확인이 필요한 정보는 [확인 필요: ...]로 표시\n- 서명은 \"고객지원팀 드림\"\n- 마크다운 기호(**, #) 없이 일반 텍스트로"
                  },
                  {
                    "id": "c665d01f-12ec-57d8-a79d-ea1061bf0c3c",
                    "name": "categoryLabel",
                    "type": "string",
                    "value": "기타"
                  },
                  {
                    "id": "c51f0a26-62cb-5039-ad25-5a1996379b68",
                    "name": "emoji",
                    "type": "string",
                    "value": "📩"
                  }
                ]
              },
              "includeOtherFields": true
            },
            "id": "67ec41db-ddb7-5953-928a-3e3179605050",
            "name": "답장 지침 · 기타",
            "type": "n8n-nodes-base.set",
            "typeVersion": 3.4,
            "position": [
              1260,
              750
            ],
            "notes": "📝 일반 문의에 맞는 답장 지침과 출력 형식을 붙입니다. 문구를 내 쇼핑몰 정책에 맞게 고쳐도 됩니다."
          },
          {
            "parameters": {
              "mode": "append",
              "numberInputs": 5
            },
            "id": "2a56d0b6-46ab-56b4-94de-2dccdf83807d",
            "name": "지침 합치기",
            "type": "n8n-nodes-base.merge",
            "typeVersion": 3,
            "position": [
              1520,
              440
            ],
            "notes": "🔀 5개 카테고리 중 실제로 실행된 지침 1개만 다음 단계로 넘어갑니다. 설정은 그대로 두세요."
          },
          {
            "parameters": {
              "method": "POST",
              "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
              "authentication": "genericCredentialType",
              "genericAuthType": "httpHeaderAuth",
              "sendBody": true,
              "specifyBody": "json",
              "jsonBody": "={{ JSON.stringify({ model: 'gemini-2.5-flash', temperature: 0.4, messages: [{ role: 'system', content: \"당신은 정중하고 명확한 고객지원 담당자입니다. 과장·보상 약속은 하지 않고, 요청한 형식과 글자 수를 지켜 답장 초안만 씁니다.\" },{ role: 'user', content: $json.prompt }] }) }}",
              "options": {
                "timeout": 60000
              }
            },
            "id": "18a76ba6-da11-5b6e-9106-277c63a5603f",
            "name": "2단계 · AI 답장 초안 작성 (Gemini)",
            "type": "n8n-nodes-base.httpRequest",
            "typeVersion": 4.2,
            "position": [
              1780,
              440
            ],
            "notes": "🤖 Google Gemini 호출. 🔑 자격증명: 'Header Auth' (1단계와 같은 자격증명을 선택하면 됩니다)."
          },
          {
            "parameters": {
              "jsCode": "// AI 답장 초안에서 제목과 본문을 분리하고 알림 문구를 만듭니다.\nconst res = $input.first().json || {};\nconst raw = String((res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || '').trim();\nconst meta = $('분류 결과 파싱').first().json;\n\nlet subject = 'Re: ' + meta.subject;\nlet draft = raw;\nconst lines = raw.split('\\n');\nif (/^제목\\s*[:：]/.test(lines[0] || '')) {\n  subject = lines[0].replace(/^제목\\s*[:：]\\s*/, '').trim();\n  draft = lines.slice(1).join('\\n').trim();\n}\nif (!draft) draft = 'AI 답장 초안을 만들지 못했습니다. API 키와 사용 한도를 확인해 주세요.';\n\nconst icon = meta.category === '환불' ? '💸' : meta.category === '배송' ? '🚚' : meta.category === '주문' ? '🛒' : meta.category === '협업' ? '🤝' : '📩';\nconst notifyText = [\n  icon + ' 새 고객 문의 — ' + meta.category + ' · ' + meta.urgency,\n  '보낸 사람: ' + meta.from,\n  '제목: ' + meta.subject,\n  '요약: ' + meta.summary,\n  '',\n  '답장 초안이 Gmail 임시보관함에 저장되었습니다. 확인한 뒤 보내세요.',\n].join('\\n');\n\nreturn [{ json: {\n  subject,\n  draft,\n  category: meta.category,\n  urgency: meta.urgency,\n  summary: meta.summary,\n  fromEmail: meta.fromEmail,\n  threadId: meta.threadId,\n  messageId: meta.messageId,\n  notifyText,\n} }];"
            },
            "id": "7d496854-43ad-5919-b128-bcf0552838c4",
            "name": "초안 정리 (제목·본문 분리)",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              2040,
              440
            ],
            "notes": "📝 AI 답변에서 '제목:' 줄과 본문을 분리하고 알림 문구를 만듭니다."
          },
          {
            "parameters": {
              "resource": "draft",
              "subject": "={{ $json.subject }}",
              "emailType": "text",
              "message": "={{ $json.draft }}",
              "options": {
                "sendTo": "={{ $json.fromEmail }}",
                "threadId": "={{ $json.threadId }}"
              }
            },
            "id": "e996859e-c301-5f9c-b356-8d9eb872004b",
            "name": "Gmail 답장 초안 저장 (발송 안 함)",
            "type": "n8n-nodes-base.gmail",
            "typeVersion": 2.1,
            "position": [
              2300,
              440
            ],
            "notes": "📝 원래 메일에 '답장 초안'으로만 저장합니다. 절대 자동으로 보내지 않으니, Gmail에서 읽고 고친 뒤 직접 보내세요. 🔑 자격증명: Gmail OAuth2."
          },
          {
            "parameters": {
              "operation": "markAsRead",
              "messageId": "={{ $('초안 정리 (제목·본문 분리)').first().json.messageId }}"
            },
            "id": "109d30e5-7e48-56f0-bf12-50a76c2ea244",
            "name": "원본 메일 읽음 처리",
            "type": "n8n-nodes-base.gmail",
            "typeVersion": 2.1,
            "position": [
              2560,
              440
            ],
            "notes": "✅ 같은 메일로 반복 실행되지 않도록 원본 메일을 읽음 처리합니다. 🔑 자격증명: Gmail OAuth2."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "={{ $('초안 정리 (제목·본문 분리)').first().json.notifyText }}",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "cea778a3-c56c-52b8-b947-77ba65aa7fd1",
            "name": "새 문의 알림 보내기",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              2820,
              440
            ],
            "notes": "📲 새 문의가 들어오면 텔레그램으로 알려 줍니다. 🔑 자격증명: Telegram, chatId를 내 chat ID로 바꾸세요. 알림이 필요 없으면 삭제하세요."
          }
        ],
        "pinData": {},
        "connections": {
          "새 고객 문의 메일 감지 (Gmail)": {
            "main": [
              [
                {
                  "node": "메일 정리·본문 추출",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "메일 정리·본문 추출": {
            "main": [
              [
                {
                  "node": "1단계 · AI 카테고리 분류 (Gemini)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "1단계 · AI 카테고리 분류 (Gemini)": {
            "main": [
              [
                {
                  "node": "분류 결과 파싱",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "분류 결과 파싱": {
            "main": [
              [
                {
                  "node": "카테고리별 분기 (Switch)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "카테고리별 분기 (Switch)": {
            "main": [
              [
                {
                  "node": "답장 지침 · 주문",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "답장 지침 · 배송",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "답장 지침 · 환불",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "답장 지침 · 협업",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "답장 지침 · 기타",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "답장 지침 · 주문": {
            "main": [
              [
                {
                  "node": "지침 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "답장 지침 · 배송": {
            "main": [
              [
                {
                  "node": "지침 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "답장 지침 · 환불": {
            "main": [
              [
                {
                  "node": "지침 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "답장 지침 · 협업": {
            "main": [
              [
                {
                  "node": "지침 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "답장 지침 · 기타": {
            "main": [
              [
                {
                  "node": "지침 합치기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "지침 합치기": {
            "main": [
              [
                {
                  "node": "2단계 · AI 답장 초안 작성 (Gemini)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "2단계 · AI 답장 초안 작성 (Gemini)": {
            "main": [
              [
                {
                  "node": "초안 정리 (제목·본문 분리)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "초안 정리 (제목·본문 분리)": {
            "main": [
              [
                {
                  "node": "Gmail 답장 초안 저장 (발송 안 함)",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "Gmail 답장 초안 저장 (발송 안 함)": {
            "main": [
              [
                {
                  "node": "원본 메일 읽음 처리",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "원본 메일 읽음 처리": {
            "main": [
              [
                {
                  "node": "새 문의 알림 보내기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "active": false,
        "settings": {
          "executionOrder": "v1",
          "timezone": "Asia/Seoul"
        },
        "versionId": "96c74fed-bfad-5c45-a419-f6c61cef5f86",
        "meta": {
          "templateCredsSetupCompleted": false
        },
        "tags": [
          {
            "name": "셀러 자동화"
          },
          {
            "name": "n8n 셀러 키트 v1.0"
          }
        ]
      }
    },
    {
      "id": "05",
      "file": "05-shorts-script-factory.json",
      "icon": "🎬",
      "accent": "rose",
      "level": {
        "ko": "초급",
        "en": "Easy"
      },
      "nodeCount": 9,
      "name": "05 · 쇼츠 대본 공장 (훅·대본·해시태그)",
      "ko": {
        "title": "쇼츠 대본 공장",
        "subtitle": "시트에 주제만 적으면 훅·40초 대본·해시태그까지",
        "desc": "시트에 쇼츠 주제를 적고 상태를 '대기'로 두면, AI가 첫 3초 훅 후보 3개, 5장면 40초 타임코드 대본, CTA, 해시태그를 만들어 시트에 채우고 텔레그램으로 보내 줍니다.",
        "effects": [
          "첫 3초 훅 후보 3개 + 타임코드별 대본 5장면",
          "자막·CTA·해시태그를 한 번에",
          "완성되면 시트 상태가 '완성'으로 자동 변경 + 텔레그램 수신"
        ],
        "trigger": "매일 18:00",
        "sheet": {
          "tab": "쇼츠",
          "columns": [
            "주제",
            "상태",
            "훅",
            "대본",
            "해시태그",
            "생성일"
          ],
          "how": "1행에 머리글을 적고, 2행부터 주제 + 상태 '대기'만 입력하면 됩니다."
        },
        "apis": [
          {
            "name": "Google Sheets",
            "cost": "무료",
            "need": "필수",
            "note": "OAuth2 연결, 시트 URL만 넣으면 됩니다"
          },
          {
            "name": "Google Gemini API",
            "cost": "무료 한도",
            "need": "필수",
            "note": "대본·훅·해시태그 생성"
          },
          {
            "name": "Telegram Bot",
            "cost": "무료",
            "need": "선택",
            "note": "완성 대본 받기"
          }
        ],
        "steps": [
          "구글 시트에 '쇼츠' 탭과 머리글 6칸 만들기",
          "Google Sheets OAuth2 · Header Auth(Gemini) 연결",
          "시트에 주제 + 상태 '대기' 한 줄 추가",
          "Execute workflow 테스트 → 대본 확인",
          "Active 켜기"
        ]
      },
      "en": {
        "title": "Shorts Script Factory",
        "subtitle": "A topic row becomes a 40-second script with hooks and hashtags",
        "desc": "Add a topic row with status '대기' (pending) and AI writes three 3-second hooks, a five-scene 40-second script with timecodes, a CTA and hashtags — fills the sheet and sends the script to Telegram.",
        "effects": [
          "Three hook options + five timecoded scenes",
          "Captions, CTA and hashtags in one pass",
          "Status flips to '완성' and the script lands in Telegram"
        ],
        "trigger": "Daily 18:00",
        "sheet": {
          "tab": "쇼츠",
          "columns": [
            "주제",
            "상태",
            "훅",
            "대본",
            "해시태그",
            "생성일"
          ],
          "how": "Write the headers in row 1, then add topic + status '대기' from row 2."
        },
        "apis": [
          {
            "name": "Google Sheets",
            "cost": "Free",
            "need": "Required",
            "note": "OAuth2; just paste your sheet URL"
          },
          {
            "name": "Google Gemini API",
            "cost": "Free tier",
            "need": "Required",
            "note": "Creates script, hooks, hashtags"
          },
          {
            "name": "Telegram Bot",
            "cost": "Free",
            "need": "Optional",
            "note": "Receive finished scripts"
          }
        ],
        "steps": [
          "Create a '쇼츠' tab with the 6 header cells",
          "Connect Google Sheets OAuth2 and Header Auth (Gemini)",
          "Add one topic row with status '대기'",
          "Run 'Execute workflow' and check the script",
          "Turn Active on"
        ]
      },
      "workflow": {
        "name": "05 · 쇼츠 대본 공장 (훅·대본·해시태그)",
        "nodes": [
          {
            "parameters": {
              "content": "## 🎬 05 · 쇼츠 대본 공장\n시트에 주제만 적어 두면 AI가 첫 3초 훅 3개, 40초 대본 5장면, 해시태그, CTA까지 만들어 시트와 텔레그램으로 보내 줍니다.\n\n**시트 준비**\n탭 이름 `쇼츠` · 1행 머리글: `주제 | 상태 | 훅 | 대본 | 해시태그 | 생성일`\n주제를 추가하고 상태에 `대기`라고 적으면 끝!\n\n**사용 전** Google Sheets OAuth2 · Header Auth(AI) 연결",
              "height": 250,
              "width": 640,
              "color": 4
            },
            "id": "75fb874f-a142-50bf-ba53-c94b1ea2fd57",
            "name": "안내 05",
            "type": "n8n-nodes-base.stickyNote",
            "typeVersion": 1,
            "position": [
              -80,
              60
            ]
          },
          {
            "parameters": {
              "rule": {
                "interval": [
                  {
                    "field": "days",
                    "daysInterval": 1,
                    "triggerAtHour": 18,
                    "triggerAtMinute": 0
                  }
                ]
              }
            },
            "id": "d7ae961f-e063-55e9-aabf-c4f20b0b19e7",
            "name": "매일 오후 6시 실행",
            "type": "n8n-nodes-base.scheduleTrigger",
            "typeVersion": 1.2,
            "position": [
              0,
              380
            ],
            "notes": "⏰ 매일 18:00(한국 시간)에 시트를 확인합니다. 대기 주제가 없으면 조용히 끝납니다."
          },
          {
            "parameters": {
              "documentId": {
                "__rl": true,
                "mode": "url",
                "value": "https://docs.google.com/spreadsheets/d/REPLACE_WITH_YOUR_GOOGLE_SHEET_ID/edit"
              },
              "sheetName": {
                "__rl": true,
                "mode": "name",
                "value": "쇼츠"
              },
              "options": {}
            },
            "id": "054c2a26-8cb3-5553-952c-e76f2de40f65",
            "name": "쇼츠 주제 시트 읽기",
            "type": "n8n-nodes-base.googleSheets",
            "typeVersion": 4.5,
            "position": [
              260,
              380
            ],
            "notes": "📊 구글 시트에서 주제 목록을 읽습니다. 탭 이름은 '쇼츠', 1행 머리글은 주제 | 상태 | 훅 | 대본 | 해시태그 | 생성일 순서로 적어 주세요. 시트 주소(REPLACE_WITH_...)를 내 시트 URL로 바꾸세요. 🔑 자격증명: Google Sheets OAuth2."
          },
          {
            "parameters": {
              "jsCode": "// 구글 시트에서 '상태'가 '대기'인 첫 주제를 골라 쇼츠 대본 프롬프트를 만듭니다.\nconst rows = $input.all().map((i) => i.json || {});\nconst target = rows.find((r) => String(r['상태'] || '').trim() === '대기' && String(r['주제'] || '').trim() !== '');\n\nif (!target) {\n  return [{ json: { hasTopic: false, topic: '', prompt: '' } }];\n}\n\nconst topic = String(target['주제']).trim();\nconst prompt = [\n  '당신은 조회수가 잘 나오는 유튜브 쇼츠·인스타 릴스 대본 작가입니다.',\n  '주제: \"' + topic + '\"',\n  '아래 키를 가진 JSON 객체 하나만 출력하세요. 설명, 인사말, 코드블록(```) 금지.',\n  '{\"title\":\"영상 제목(25자 내외, 호기심 유발)\",\"hooks\":[\"첫 3초 훅 후보 1\",\"후보 2\",\"후보 3\"],\"scenes\":[{\"time\":\"0-3초\",\"narration\":\"나레이션\",\"caption\":\"화면 자막\"}],\"cta\":\"마지막 행동 유도 한 줄\",\"hashtags\":[\"#쇼츠\",\"#태그2\",\"#태그3\",\"#태그4\",\"#태그5\"]}',\n  '조건: scenes는 정확히 5개(time은 0-3초, 3-10초, 10-20초, 20-30초, 30-40초), 나레이션 총 40초 분량, 말하듯 쉽게, 첫 3초에 시선을 잡는 문장, 과장·허위 금지.',\n].join('\\n');\n\nreturn [{ json: { hasTopic: true, topic, prompt } }];"
            },
            "id": "8de4a8ef-d3c4-55e0-b3da-6483ff2d785f",
            "name": "대기 주제 1건 고르기",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              520,
              380
            ],
            "notes": "🎯 시트에서 상태가 '대기'인 첫 주제를 골라 AI에 보낼 프롬프트를 만듭니다."
          },
          {
            "parameters": {
              "options": {},
              "conditions": {
                "options": {
                  "version": 2,
                  "leftValue": "",
                  "caseSensitive": true,
                  "typeValidation": "loose"
                },
                "combinator": "and",
                "conditions": [
                  {
                    "id": "fd87c734-144c-531e-a344-9ff917ea4aad",
                    "operator": {
                      "type": "boolean",
                      "operation": "true",
                      "singleValue": true
                    },
                    "leftValue": "={{ $json.hasTopic }}",
                    "rightValue": ""
                  }
                ]
              }
            },
            "id": "7e2256a7-12f8-541a-b90a-41890dcd1bed",
            "name": "대기 주제 있음?",
            "type": "n8n-nodes-base.if",
            "typeVersion": 2.2,
            "position": [
              780,
              380
            ],
            "notes": "🔀 대기 주제가 있으면 대본 생성으로, 없으면 종료로 갑니다."
          },
          {
            "parameters": {
              "method": "POST",
              "url": "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
              "authentication": "genericCredentialType",
              "genericAuthType": "httpHeaderAuth",
              "sendBody": true,
              "specifyBody": "json",
              "jsonBody": "={{ JSON.stringify({ model: 'gemini-2.5-flash', temperature: 0.3, messages: [{ role: 'system', content: \"당신은 유튜브 쇼츠·릴스 대본을 잘 쓰는 한국어 작가입니다. 요청한 JSON 형식만 정확히 지킵니다.\" },{ role: 'user', content: $json.prompt }] }) }}",
              "options": {
                "timeout": 60000
              }
            },
            "id": "561b13a4-22ac-5427-9b1e-ff47c8fbf62b",
            "name": "AI 쇼츠 대본·훅·해시태그 생성 (Gemini)",
            "type": "n8n-nodes-base.httpRequest",
            "typeVersion": 4.2,
            "position": [
              1040,
              250
            ],
            "notes": "🤖 Google Gemini 호출. 🔑 자격증명: 'Header Auth' (Name: Authorization, Value: Bearer 내 Gemini API 키)."
          },
          {
            "parameters": {
              "jsCode": "// AI가 돌려준 JSON을 꺼내 쇼츠 대본 한 장으로 정리합니다.\nconst res = $input.first().json || {};\nconst raw = String((res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || '');\nconst cleaned = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();\n\nlet data = {};\ntry {\n  data = JSON.parse(cleaned.slice(cleaned.indexOf('{'), cleaned.lastIndexOf('}') + 1));\n} catch (e) {\n  data = { title: '대본 파싱 실패', hooks: [], scenes: [], cta: '', hashtags: [] };\n}\n\nconst prev = $('대기 주제 1건 고르기').first().json;\nconst hooks = data.hooks || [];\nconst scenes = data.scenes || [];\n\nconst script = [\n  '🎬 제목: ' + (data.title || ''),\n  '',\n  '[훅 후보]',\n  hooks.map((h, i) => (i + 1) + '. ' + h).join('\\n'),\n  '',\n  '[대본]',\n  scenes.map((s) => (s.time || '') + ' | ' + (s.narration || '') + ' | 자막: ' + (s.caption || '')).join('\\n'),\n  '',\n  '[마무리 CTA] ' + (data.cta || ''),\n].join('\\n');\n\nconst today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);\n\nreturn [{ json: {\n  topic: prev.topic,\n  status: '완성',\n  hook: hooks[0] || '',\n  script,\n  hashtags: (data.hashtags || []).join(' '),\n  date: today,\n} }];"
            },
            "id": "e7c1f8cd-58e4-5ab7-bf3c-34d8ae476691",
            "name": "훅·대본·해시태그 조립",
            "type": "n8n-nodes-base.code",
            "typeVersion": 2,
            "position": [
              1300,
              250
            ],
            "notes": "🧩 AI 답변을 JSON으로 읽어 훅·타임코드별 대본·해시태그로 정리합니다."
          },
          {
            "parameters": {
              "operation": "update",
              "documentId": {
                "__rl": true,
                "mode": "url",
                "value": "https://docs.google.com/spreadsheets/d/REPLACE_WITH_YOUR_GOOGLE_SHEET_ID/edit"
              },
              "sheetName": {
                "__rl": true,
                "mode": "name",
                "value": "쇼츠"
              },
              "columns": {
                "mappingMode": "defineBelow",
                "value": {
                  "주제": "={{ $json.topic }}",
                  "상태": "={{ $json.status }}",
                  "훅": "={{ $json.hook }}",
                  "대본": "={{ $json.script }}",
                  "해시태그": "={{ $json.hashtags }}",
                  "생성일": "={{ $json.date }}"
                },
                "schema": [
                  {
                    "id": "주제",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "주제",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "상태",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "상태",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "훅",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "훅",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "대본",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "대본",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "해시태그",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "해시태그",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "생성일",
                    "type": "string",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "생성일",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  }
                ],
                "matchingColumns": [
                  "주제"
                ]
              },
              "options": {}
            },
            "id": "b422663b-9657-5f60-b974-85ca18652663",
            "name": "시트에 대본 저장·상태 변경",
            "type": "n8n-nodes-base.googleSheets",
            "typeVersion": 4.5,
            "position": [
              1560,
              250
            ],
            "notes": "💾 같은 '주제' 행을 찾아 훅·대본·해시태그를 채우고 상태를 '완성'으로 바꿉니다. 시트 ID와 탭 이름('쇼츠')을 확인하세요. 🔑 자격증명: Google Sheets OAuth2."
          },
          {
            "parameters": {
              "chatId": "REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID",
              "text": "=🎬 쇼츠 대본 완성!\n주제: {{ $json.topic }}\n\n{{ $json.script }}\n\n{{ $json.hashtags }}",
              "additionalFields": {
                "parse_mode": "HTML",
                "appendAttribution": false
              }
            },
            "id": "c8a9344c-1c74-5cba-a2fa-9e5cce24d1b6",
            "name": "완성 알림 보내기",
            "type": "n8n-nodes-base.telegram",
            "typeVersion": 1.2,
            "position": [
              1820,
              250
            ],
            "notes": "📲 완성된 대본을 텔레그램으로 바로 받아 휴대폰에서 읽을 수 있습니다. 🔑 자격증명: Telegram. 필요 없으면 삭제하세요."
          },
          {
            "parameters": {},
            "id": "63b5af76-632a-510c-a2a9-041deb83c60b",
            "name": "대기 주제 없음 → 종료",
            "type": "n8n-nodes-base.noOp",
            "typeVersion": 1,
            "position": [
              1040,
              540
            ],
            "notes": "😴 시트에 상태가 '대기'인 주제가 없으면 아무 일도 하지 않고 끝냅니다. 시트에 주제를 추가하고 상태를 '대기'로 적어 두세요."
          }
        ],
        "pinData": {},
        "connections": {
          "매일 오후 6시 실행": {
            "main": [
              [
                {
                  "node": "쇼츠 주제 시트 읽기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "쇼츠 주제 시트 읽기": {
            "main": [
              [
                {
                  "node": "대기 주제 1건 고르기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "대기 주제 1건 고르기": {
            "main": [
              [
                {
                  "node": "대기 주제 있음?",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "대기 주제 있음?": {
            "main": [
              [
                {
                  "node": "AI 쇼츠 대본·훅·해시태그 생성 (Gemini)",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "대기 주제 없음 → 종료",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "AI 쇼츠 대본·훅·해시태그 생성 (Gemini)": {
            "main": [
              [
                {
                  "node": "훅·대본·해시태그 조립",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "훅·대본·해시태그 조립": {
            "main": [
              [
                {
                  "node": "시트에 대본 저장·상태 변경",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "시트에 대본 저장·상태 변경": {
            "main": [
              [
                {
                  "node": "완성 알림 보내기",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "active": false,
        "settings": {
          "executionOrder": "v1",
          "timezone": "Asia/Seoul"
        },
        "versionId": "c3563bc8-fb23-507b-bfd0-44a83eea5761",
        "meta": {
          "templateCredsSetupCompleted": false
        },
        "tags": [
          {
            "name": "셀러 자동화"
          },
          {
            "name": "n8n 셀러 키트 v1.0"
          }
        ]
      }
    }
  ]
};
