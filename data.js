/* ============================================================
   맛테리아 · MATTERIA SEOUL — Design B (High-End Monochrome)
   Dry-wit editorial prototype · SAMPLE CONTENT ONLY
   - 6 fictional posts, full KO + EN
   - All venues, prices, hours and verdicts are design samples.
   ============================================================ */
window.MATTERIA_DATA = {
  issue: '01',
  posts: [
    /* ------------------------------------------------------ 01 (REAL POST) */
    {
      id: 'muine-dispatch',
      n: '01',
      sections: ['taste', 'notes'],
      type: 'DISPATCH',
      district: { ko: '무이네', en: 'MŨI NÉ' },
      date: '2026-12-27',
      read: 4,
      featured: true,
      cover: 'assets/images/muine/06-morning-pool.jpg',
      venue: { ko: 'Baan Hau · LA RIVA Mui Ne beach', en: 'Baan Hau · LA RIVA Mui Ne beach' },
      title: {
        ko: '엄마가 외계인 같다고 한 공항룩부터, 계산서 보고 정신 번쩍 든 밤까지',
        en: 'From an alien-core airport fit to a bill that sobered us right up'
      },
      dek: {
        ko: '12월 25일 빨간 양말 신고 떠나온 무이네. 첫 끼는 옳았고, 와인은 시키는 속도를 안 줄였다.',
        en: 'Red socks for a December 25 departure. Meal one hit, and we refused to slow down on the wine.'
      },
      body: {
        ko: [
          {
            h: '출국과 휴게소의 고향 사탕',
            p: [
              '12월 25일 출국이라 양말은 빨간색으로 맞췄다. 엄마는 공항 셀카를 보더니 외계인 같다고 했다. 반박할 근거는 딱히 없었다.',
              '무이네 가는 버스에서 3~4시간쯤 버티다 들른 휴게소에서, 어릴 때 보던 롯데 애니타임과 상봉했다. 50,000동. 해외에서 만나는 고향 사탕은 괜히 반갑다.'
            ]
          },
          {
            h: 'Baan Hau, 그리고 뜬금없는 WAIKIKI',
            p: [
              '도착해서 첫 끼로 간 Baan Hau (3B Nguyễn Đình Chiểu). 새우와 팟타이, 튀김에 맥주 한 잔. 여행 첫 식사가 맛있으면 일단 절반은 성공이다.',
              '돌아오는 길엔 뜬금없이 WAIKIKI라는 간판이 튀어나왔다. 이태원 와이키키가 떠올라 반가웠는데, 사실 나는 안 가봤다. 테크노가 좋다.'
            ]
          },
          {
            h: '성실한 아침 햇빛과 LA RIVA의 계산서',
            p: [
              '다음 날 아침은 야자수 사이로 볕이 꽤 성실하게 들어왔다. 코코넛 워터를 마시다 과육까지 야무지게 뜯어먹었다. 격식 같은 건 없었다.',
              '저녁은 LA RIVA Mui Ne beach (33A Nguyễn Đình Chiểu). 화덕피자와 라구 파스타, 그리고 와인을 꽤 마셨다. 너무 맛있어서 시키는 속도를 안 줄였고, 계산서를 보고 잠깐 조용해졌다. 후회는 없다. 아마도.'
            ]
          }
        ],
        en: [
          {
            h: 'Departure and rest-stop nostalgia',
            p: [
              'Departure on December 25 required red socks. My mom looked at the airport selfie and called it alien-core. Fair assessment.',
              'Halfway through the 3–4 hour bus ride to Mũi Né, I reunited with Anytime candy from childhood at a rest stop. 50,000 VND for nostalgia.'
            ]
          },
          {
            h: 'Baan Hau, and an unexpected WAIKIKI',
            p: [
              'First meal: Baan Hau (3B Nguyễn Đình Chiểu). Shrimp, pad thai, crispy prawns, and cold beer. If meal one hits, the trip is already halfway won.',
              'Later we ran into a bar literally named WAIKIKI — made me think of Itaewon, even though I have never been. I prefer techno anyway.'
            ]
          },
          {
            h: 'Honest morning light and the LA RIVA bill',
            p: [
              'Morning view delivered. Palms, pool, and a coconut I drank and aggressively scraped clean to the shell. No elegance involved.',
              'Dinner at LA RIVA Mui Ne beach (33A Nguyễn Đình Chiểu): wood-fired pizza, ragu pasta, and wine ordered at a confident pace. Delicious enough that we forgot to do math until the bill arrived. No regrets. Probably.'
            ]
          }
        ]
      },
      quote: {
        ko: '너무 맛있어서 시키는 속도를 안 줄였고, 계산서를 보고 잠깐 조용해졌다.',
        en: 'Delicious enough that we forgot to do math until the bill arrived.'
      },
      check: [
        { k: { ko: '공항룩', en: 'AIRPORT FIT' }, v: { ko: '외계인 판정 (엄마 피셜)', en: 'Alien-core (mom verdict)' }, on: false },
        { k: { ko: '첫 끼 · Baan Hau', en: 'MEAL 01 · BAAN HAU' }, v: { ko: '도착하자마자 옳았다', en: 'Right on arrival' }, on: true },
        { k: { ko: '저녁 · LA RIVA', en: 'DINNER · LA RIVA' }, v: { ko: '맛있어서 방심, 계산서 보고 각성', en: 'Worth it, sobering bill' }, on: true }
      ],
      vmd: {
        ko: {
          zoning: '리조트 수영장 → 해변 → 메인 스트리트(Nguyễn Đình Chiểu). 동선이 아주 정직하다.',
          flow: '인천 T2 → 휴게소(애니타임) → Baan Hau → WAIKIKI → 숙소 → LA RIVA.',
          light: '무이네 아침 자연광은 거의 치트키. 12시 넘으면 그냥 덥다.',
          detail: '크리스마스 빨간 양말, 50,000동 애니타임, 과육까지 박박 긁은 코코넛.'
        },
        en: {
          zoning: 'Resort pool → beach → main strip (Nguyễn Đình Chiểu). Very honest zoning.',
          flow: 'ICN T2 → rest stop (Anytime) → Baan Hau → WAIKIKI → resort → LA RIVA.',
          light: 'Mũi Né morning light is basically a cheat code. After noon it is just hot.',
          detail: 'Christmas red socks, 50,000 VND Anytime candy, one brutally scraped coconut.'
        }
      },
      info: {
        ko: {
          district: '베트남 무이네 (Lâm Đồng)', station: '호찌민에서 버스 3–4시간', hours: '2026.12.25 – 26 기록', closed: '—',
          price: 'LA RIVA — 와인 포함 예상보다 꽤 나옴', seats: 'Baan Hau · LA RIVA 모두 현장 방문', booking: '워크인', english: '가능 (관광지)'
        },
        en: {
          district: 'Mũi Né, Vietnam (Lâm Đồng)', station: '3–4 hr bus from Ho Chi Minh City', hours: 'Recorded Dec 25–26, 2026', closed: '—',
          price: 'LA RIVA — steeper than expected with wine', seats: 'Walk-in at both Baan Hau & LA RIVA', booking: 'Walk-in', english: 'Available'
        }
      },
      gallery: [
        { src: 'assets/images/muine/01-red-socks.jpg', cap: { ko: '01 · 12월 25일 출국이라 양말은 빨간색으로.', en: '01 · Christmas departure demanded red socks.' } },
        { src: 'assets/images/muine/02-alien-airport.jpg', cap: { ko: '02 · 엄마가 보고 외계인 같다고 한 공항룩.', en: '02 · The airport selfie my mom called alien-core.' } },
        { src: 'assets/images/muine/03-anytime.jpg', cap: { ko: '03 · 무이네 가는 휴게소에서 상봉한 애니타임 (50,000 VND).', en: '03 · Childhood Anytime candy at the rest stop (50,000 VND).' } },
        { src: 'assets/images/muine/04-baan-hau.jpg', cap: { ko: '04 · 첫 끼 Baan Hau — 새우·팟타이·튀김·맥주.', en: '04 · First meal at Baan Hau — shrimp, pad thai, fried prawns, cold beer.' } },
        { src: 'assets/images/muine/05-waikiki.jpg', cap: { ko: '05 · 갑자기 튀어나온 WAIKIKI. 난 테크노파.', en: '05 · Suddenly, WAIKIKI. I prefer techno.' } },
        { src: 'assets/images/muine/06-morning-pool.jpg', cap: { ko: '06 · 다음 날 아침, 볕이 아주 성실했다.', en: '06 · Next morning. The sun showed up on time.' } },
        { src: 'assets/images/muine/07-coconut.jpg', cap: { ko: '07 · 코코넛 워터부터 과육까지 박박.', en: '07 · Coconut water, then scraped clean to the shell.' } },
        { src: 'assets/images/muine/08-muine-towel.jpg', cap: { ko: '08 · 무이네 해안도로 수건 후드 모드.', en: '08 · Towel-hood mode along the Mũi Né coast.' } },
        { src: 'assets/images/muine/09-la-riva-pizza.jpg', cap: { ko: '09 · LA RIVA 화덕피자와 스파클링 와인.', en: '09 · Wood-fired pizza and sparkling wine at LA RIVA.' } },
        { src: 'assets/images/muine/10-la-riva-pasta-friend.jpg', cap: { ko: '10 · 베이컨 파스타에 기분 좋아진 순간.', en: '10 · Peak morale over bacon pasta.' } },
        { src: 'assets/images/muine/11-la-riva-ragu.jpg', cap: { ko: '11 · 라구 파스타 + 로제 와인. 계산서 나오기 직전.', en: '11 · Ragu pasta and rosé. Moments before the bill.' } }
      ]
    },

    /* ------------------------------------------------------ 02 (SAMPLE) */
    {
      id: 'heavy-door',
      n: '02',
      sections: ['taste'],
      type: 'RESTAURANT',
      district: { ko: '성수', en: 'SEONGSU' },
      date: '2026-12-26',
      read: 6,
      featured: false,
      cover: 'assets/images/dining-room.jpg',
      venue: { ko: '가상 장소 01 · 헤비 도어 다이닝', en: 'FICTIONAL VENUE 01 · HEAVY DOOR DINING' },
      title: {
        ko: '입구 문이 너무 무거워서 팔운동 되는 집',
        en: 'The front door doubles as an arm workout'
      },
      dek: {
        ko: '문 열고 들어오면 이미 절반은 성공한 기분이다. 다만 조명은 진짜 양심 없다.',
        en: 'By the time you get inside, you already feel like you have achieved something. The lighting, however, has no conscience.'
      },
      body: {
        ko: [
          {
            h: '문 하나에 4킬로그램',
            p: [
              '성수 골목 끝, 유리문이 아니라 통짜 강철 문이다. 손잡이가 작아서 결국 손바닥으로 밀어야 한다. 문을 여는 데만 3초, 어깨가 풀리는 데 5초. 이 집은 손님의 첫 동작을 굳이 힘들게 만든다.',
              '그런데 이상하게 효과가 있다. 문을 통과하고 나면 이미 뭔가 해낸 기분이라 웬만한 불편은 넘어간다. VMD식으로 말하면 문턱이 하나의 필터다. 아무나 못 들어오게 막는 게 아니라, 들어온 사람의 자세를 바꾸는 필터.'
            ]
          },
          {
            h: '문 다음에 오는 오해',
            p: [
              '안은 의외로 부드럽다. 트래버틴 벽, 월넛 테이블, 쉼표처럼 놓인 펜던트 하나. 첫인상이 무거움이었다면 두 번째 인상은 “돈 좀 쓴 방”이다.',
              '문제는 조명이다. 테이블 위만 정확히 밝고 사방은 거의 안 보인다. 옆자리 얼굴은 반쯤만 보이고 메뉴는 고개를 숙여야 읽힌다. 분위기는 있는데 양심은 없다. 단체 사진을 찍으면 반드시 한 명이 어둠 속으로 사라지는 조명.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '문이 무거운 건 콘셉트로 보면 이해한다. 다만 안쪽에서 나갈 때도 똑같이 무거운 건 그냥 불친절이다. 나가는 사람이 문을 등으로 밀고 나오는 순간, 이 식당의 마지막 인상은 “여기 다시 올 힘 있나”다.',
              '문 안쪽에 손잡이 하나를 더 달면 팔운동은 그대로 되면서 친절은 두 배가 될 텐데, 이 집은 끝까지 문을 힘으로 밀게 둔다. 나름의 철학일 것이다. 팔이 아픈 쪽은 손님이다.'
            ]
          }
        ],
        en: [
          {
            h: 'Four kilos of door',
            p: [
              'At the end of a Seongsu alley there is no glass frontage, just one solid slab of steel. The handle is sized for small hands, so most guests end up pushing with the palm. Three seconds to open, five to reset the shoulder. The room has decided that your first act should require commitment.',
              'Annoyingly, it works. By the time you are through, you feel you have accomplished something, and most discomforts get waved through on the back of that feeling. In merchandising terms the threshold is a filter — not to keep people out, but to adjust their posture on the way in.'
            ]
          },
          {
            h: 'The second first impression',
            p: [
              'Inside, it turns soft. Travertine walls, walnut tables, one pendant placed like a comma. If the first impression was heavy, the second is “somebody spent money on this room”.',
              'Then there is the lighting. The tables are lit precisely; everything else is more or less suggestion. Your neighbour is visible at about fifty per cent, and the menu needs a bowed head. There is atmosphere, but no conscience. It is the kind of lighting that guarantees one person vanishes into the dark in every group photo.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'A heavy door as a concept, fine. A heavy door on the way out, with no pull handle on the inside, is simply rude. When a guest backs out through the slab shoulder-first, the last impression is not the walnut — it is “do I have the strength to come back”.',
              'One extra handle would keep the arm workout and double the kindness. This shop prefers to let the door stay heavy. Doubtless a philosophy. The sore arm, however, belongs to the guest.'
            ]
          }
        ]
      },
      quote: {
        ko: '문이 무거운 데는 다 이유가 있다. 주로 바람이 아니라, 나가기 싫어지라고.',
        en: 'There is always a reason for a heavy door. Rarely the wind. Mostly so you do not leave.'
      },
      check: [
        { k: { ko: '조명', en: 'LIGHTING' }, v: { ko: '양심 없음', en: 'No conscience' }, on: false },
        { k: { ko: '문', en: 'DOOR' }, v: { ko: '팔운동 됨', en: 'Arm workout included' }, on: true },
        { k: { ko: '재방문', en: 'REVISIT' }, v: { ko: '팔 힘 남아 있으면', en: 'If the arms have recovered' }, on: true }
      ],
      vmd: {
        ko: {
          zoning: '입구에서 2.5미터는 비워 둔 완충 구간. 대신 문을 무겁게 만들어 그 시간을 벌어들인다.',
          flow: '입구 → 중앙 카운터 → 창측 테이블. 동선은 단순한데 문에서 한 번 멈추게 된다.',
          light: '테이블 지향 펜던트만 2700K. 사방은 어둡다 — 메뉴 읽기는 각자 알아서.',
          detail: '트래버틴·월넛 두 재료, 장식 없는 접시, 로고 없는 린넨. 사진은 아주 잘 나온다.'
        },
        en: {
          zoning: 'A 2.5-metre buffer just inside the door — paid for in door weight.',
          flow: 'Entry → central counter → window tables. Simple, except the door makes you pause once.',
          light: 'Table-aimed pendants only, 2700K. Everything else is guesswork, including the menu.',
          detail: 'Two materials, travertine and walnut; plates with no garnish of branding; linen with no logo. It photographs extremely well.'
        }
      },
      info: {
        ko: {
          district: '서울 성수 (샘플)', station: '성수역 — 도보 6분 (샘플)', hours: '12:00–22:00 (샘플)', closed: '월요일 (샘플)',
          price: '₩₩₩ · 1인 ₩45,000–65,000 (샘플)', seats: '28석 (샘플)', booking: '워크인 · 당일 온라인 (샘플)', english: '있음 — 샘플 메뉴 (샘플)'
        },
        en: {
          district: 'Seongsu, Seoul (sample)', station: 'Seongsu Stn — 6 min walk (sample)', hours: '12:00–22:00 (sample)', closed: 'Mondays (sample)',
          price: '₩₩₩ · ₩45,000–65,000 pp (sample)', seats: '28 seats (sample)', booking: 'Walk-in + same-day online (sample)', english: 'Yes — sample menu (sample)'
        }
      },
      gallery: [
        { src: 'assets/images/detail-travertine.jpg', cap: { ko: '빛을 받은 트래버틴 벽 — 샘플.', en: 'Travertine wall in raking light — sample.' } },
        { src: 'assets/images/detail-linen-walnut.jpg', cap: { ko: '한 너비로 접은 린넨 — 샘플.', en: 'Linen folded to one width — sample.' } }
      ]
    },

    /* ------------------------------------------------------ 03 */
    {
      id: 'honest-plates',
      n: '03',
      sections: ['taste'],
      type: 'RESTAURANT',
      district: { ko: '한남', en: 'HANNAM' },
      date: '2026-12-21',
      read: 5,
      cover: 'assets/images/dining-dish.jpg',
      venue: { ko: '가상 장소 02 · 플레이트 앤 사일런스', en: 'FICTIONAL VENUE 02 · PLATES & SILENCE' },
      title: {
        ko: '조용하라고 해 놨는데 접시 소리는 꽤 정직한 식당',
        en: 'It asks for quiet, but the plates are remarkably honest'
      },
      dek: {
        ko: '식기 부딪히는 소리까지 공간의 일부라고 치면, 여기는 완벽하다.',
        en: 'If clattering crockery counts as part of the room, this one is more or less flawless.'
      },
      body: {
        ko: [
          {
            h: '먼저, 정숙 안내문',
            p: [
              '예약 안내 메일에 “원활한 대화를 위해 다소 조용한 분위기를 유지하고 있습니다”라는 문장이 있었다. 들어가 보니 인테리어는 실제로 조용하다. 회벽, 두꺼운 커튼, 천장에는 흡음 보드까지. 여기까지는 아주 성실한 태도다.',
              '그런데 주방이 스테인리스 오픈 패스다. 접시는 두툼한 도기. 물건을 내려놓을 때마다 ‘탁’이 아니라 ‘쾅’ 소리가 난다. 12석 방에서 그 소리는 아주 또렷하게 전달된다.'
            ]
          },
          {
            h: '소리는 거짓말을 못 한다',
            p: [
              '소리를 하나의 인테리어 요소로 치면 이 방은 오히려 완벽하다. 10분에 한 번씩 쾅, 그리고 그 사이의 침묵. 리듬이 생긴다. 대화는 조용히 하고, 접시가 대신 말해 준다.',
              '음식은 단정하다. 접시 하나에 재료 셋, 소스 하나. 과감하게 아무것도 안 한 듯한데 계산서는 ₩₩₩₩다. 이 지점에서 손님은 ‘절제’와 ‘적게 줬다’ 사이에서 잠깐 고민하게 된다.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '안내문은 조용히 해 달라고 부탁하면서, 정작 방에서 가장 시끄러운 것이 주방이라는 점은 한 글자도 언급하지 않는다. 손님은 접시 소리를 줄일 방법이 없다.',
              '주방에 펠트 패드 한 장, 접시 밑에 미끄럼 방지 매트 한 장이면 끝날 문제를 손님의 대화 예절로 덮어 둔 셈이다. 분위기는 좋다. 다만 조용해지라는 말이 자꾸 주방 쪽을 보게 만든다.'
            ]
          }
        ],
        en: [
          {
            h: 'First, a note about quiet',
            p: [
              'The booking confirmation asked guests to help maintain “a calm atmosphere conducive to conversation”. The room does its part: plaster walls, heavy curtains, acoustic board in the ceiling. Up to here, very conscientious.',
              'Then you notice the pass is open stainless steel and the plates are thick stoneware. Every time one is set down it is not a click but a clang, and in a twelve-seat room a clang has excellent projection.'
            ]
          },
          {
            h: 'Sound does not lie',
            p: [
              'If you count sound as part of the interior, this room is close to perfect. A clang every ten minutes, silence in between. It develops rhythm. Conversation stays low and lets the crockery do the talking.',
              'The food is tidy: three ingredients on one plate, one sauce, an air of having done nothing at all, and a bill of ₩₩₩₩. Which is the point where guests quietly wonder whether this is restraint or a smaller portion.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'The notice asks guests to be quiet but never mentions the loudest party in the room. Diners have no way to clang less.',
              'One strip of felt in the pass, one rubber mat under the plates, and the problem is gone. Instead the solution was outsourced to guest manners. Lovely room. The request for quiet does keep making you glance at the kitchen.'
            ]
          }
        ]
      },
      quote: {
        ko: '정숙을 요청하는 식당치고, 자기 접시 소리는 못 참는 경우가 많다.',
        en: 'For a restaurant that requests silence, it is remarkably loud about its own plates.'
      },
      check: [
        { k: { ko: '정숙 안내', en: 'QUIET' }, v: { ko: '요청은 성실함', en: 'Sincerely requested' }, on: true },
        { k: { ko: '접시', en: 'PLATES' }, v: { ko: '꽤 정직함', en: 'Remarkably honest' }, on: false },
        { k: { ko: '재방문', en: 'REVISIT' }, v: { ko: '소리 감수하면', en: 'If you can take the clatter' }, on: true }
      ],
      vmd: {
        ko: {
          zoning: '12석 카운터 중심, 창 없음, 벽은 흡음 마감. 시선은 오픈 패스로만 쏠린다.',
          flow: '입구 → 대기 → 카운터 착석. 동선은 짧고 굽이가 없다.',
          light: '카운터 위 다운라이트 한 줄, 2700K. 조도는 낮게, 조명은 접시만 비춘다.',
          detail: '두툼한 도기 접시, 린넨 냅킨, 스테인리스 패스. 패스 위 램프 하나가 방에서 가장 밝다.'
        },
        en: {
          zoning: 'A twelve-seat counter, no windows, acoustic walls. The only thing the eye is pulled towards is the open pass.',
          flow: 'Entry → wait → counter. Short, with no turns to speak of.',
          light: 'One row of downlights over the counter at 2700K. Low overall, and aimed only at the plates.',
          detail: 'Thick stoneware, linen napkins, stainless pass. The single lamp over the pass is the brightest thing in the room.'
        }
      },
      info: {
        ko: {
          district: '서울 한남 (샘플)', station: '한강진역 — 도보 8분 (샘플)', hours: '18:00–22:30, 18:00·20:30 두 타임 (샘플)', closed: '일·월요일 (샘플)',
          price: '₩₩₩₩ · 1인 ₩120,000 (샘플)', seats: '카운터 12석 (샘플)', booking: '온라인 예약만 (샘플)', english: '있음 — 샘플 페어링 노트 (샘플)'
        },
        en: {
          district: 'Hannam, Seoul (sample)', station: 'Hangangjin Stn — 8 min walk (sample)', hours: '18:00–22:30, seatings 18:00 & 20:30 (sample)', closed: 'Sun & Mon (sample)',
          price: '₩₩₩₩ · ₩120,000 pp (sample)', seats: '12 counter seats (sample)', booking: 'Online only (sample)', english: 'Yes — sample pairing notes (sample)'
        }
      },
      gallery: [
        { src: 'assets/images/dining-room.jpg', cap: { ko: '테이블 위만 밝은 방 — 샘플.', en: 'A room lit only at the table — sample.' } },
        { src: 'assets/images/detail-linen-walnut.jpg', cap: { ko: '월넛 위의 린넨 — 샘플.', en: 'Linen on walnut — sample.' } }
      ]
    },

    /* ------------------------------------------------------ 04 */
    {
      id: 'forty-minute-chair',
      n: '04',
      sections: ['taste'],
      type: 'CAFÉ',
      district: { ko: '을지로', en: 'EULJIRO' },
      date: '2026-12-17',
      read: 5,
      cover: 'assets/images/cafe-interior.jpg',
      venue: { ko: '가상 장소 03 · 스톤 카운터 커피', en: 'FICTIONAL VENUE 03 · STONE COUNTER COFFEE' },
      title: {
        ko: '등받이는 포기했지만 커피는 포기 못 한 곳',
        en: 'Minimalist seating that subtly suggests you finish your espresso in 35 minutes'
      },
      dek: {
        ko: '2시간 앉아 있으라고 만든 의자는 아니다. 40분쯤 지나면 슬슬 사장님 의도를 이해하게 된다.',
        en: 'These are not chairs built for two hours. Around the forty-minute mark you begin to understand what the owner had in mind.'
      },
      body: {
        ko: [
          {
            h: '스툴 넷, 등받이 0개',
            p: [
              '3.6미터 석회암 카운터를 따라 원목 스툴이 네 개 놓여 있다. 우아하다. 그리고 등받이가 없다. 정확히는, 앉으면 무릎이 카운터 밑으로 들어가고 등은 허공을 향한다.',
              '처음 20분은 괜찮다. 30분쯤 지나면 자세를 세 번 바꾸게 된다. 40분이 되면 커피를 아껴 마시면서 슬슬 사장님의 의도를 이해한다. “오래 앉아 있지 마세요”라는, 아주 세련된 방법의 고객 관리다.'
            ]
          },
          {
            h: '그런데 커피는 포기 못 한다',
            p: [
              '문제는 커피가 진짜 잘 나온다는 것. 맑고 단정하고, 마시고 나면 원두 산지 얘기를 한 문장쯤 지어내게 되는 맛이다. 메뉴판은 문가 A6 카드 한 장뿐이라 카운터까지 걸어가서 읽어야 하고, 그 사이에 페이스트리 케이스가 자연스럽게 시선에 걸린다.',
              '석재 카운터는 차갑고 무겁고 반사가 좋다. 컵이 닿는 소리가 좋아서 손님은 습관처럼 휴대폰을 내려놓는다. 이 작은 효과 하나가 카페에서 꽤 비싼 재료값을 설명해 준다.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '콘센트는 벽에 있지만 스툴에서는 닿지 않는다. 노트북을 열 마음도 40분의 법칙 앞에서는 식는다. 이건 기능이 아니라 정책이다. 사장님이 “빠르게 마시고 가세요”라고 말하지 않고, 의자가 대신 말하게 한 것이다.',
              '존중할 만한 방식이지만, 점심시간 20분만 앉고 싶은 사람에게는 그냥 불편하다. 의자가 나쁜 게 아니라, 의자가 너무 정직한 것이다.'
            ]
          }
        ],
        en: [
          {
            h: 'Four stools, zero backrests',
            p: [
              'Four solid-wood stools run along a 3.6-metre limestone counter. Elegant. Also backless. Your knees slide under the stone and your spine faces open air.',
              'The first twenty minutes are fine. By thirty you have changed posture three times. At forty you are rationing the last of your coffee and beginning to understand the owner’s intention: a gentle, structural hint not to settle in.'
            ]
          },
          {
            h: 'But the coffee is hard to give up',
            p: [
              'The trouble is that the coffee is genuinely good — clean, precise, the sort of cup that makes you invent a sentence about origin. The menu is one A6 card by the door, so you walk to the counter to read it and the pastry case catches your eye on the way.',
              'The stone is cold, heavy and slightly reflective, and a cup landing on it sounds deliberate. Guests instinctively put their phones down on it. That single small effect goes a long way towards justifying the cost of the material.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'There are sockets on the wall, none within reach of a stool. Any urge to open a laptop dies around minute forty. This is not a limitation but a policy, and the chairs deliver it so the staff never have to.',
              'A respectable way to do it, and still simply uncomfortable for anyone with twenty minutes at lunchtime. The chairs are not bad. They are just very honest.'
            ]
          }
        ]
      },
      quote: {
        ko: '등받이 없는 의자는 손님을 정직하게 만든다. 일어날 시간이면 일어나게 된다.',
        en: 'A backless stool makes an honest person of anyone. When it is time to leave, you leave.'
      },
      check: [
        { k: { ko: '커피', en: 'COFFEE' }, v: { ko: '포기 못 함', en: 'Worth the discomfort' }, on: true },
        { k: { ko: '의자', en: 'SEATING' }, v: { ko: '40분 컷', en: '40-minute limit' }, on: false },
        { k: { ko: '콘센트', en: 'SOCKETS' }, v: { ko: '장식용', en: 'Decorative' }, on: false }
      ],
      vmd: {
        ko: {
          zoning: '중앙 3.6미터 스톤 카운터. 백바 없음. 창가 스툴 4석이 유일한 좌석.',
          flow: '주문 → 결제 → 오른쪽에서 대기 → 왼쪽으로 퇴장. 한 줄 동선이라 러시도 읽힌다.',
          light: '좌측 상단의 좁은 북향 창 하나. 카운터 위 다운라이트 없음. 어둡진 않지만 오래 앉으면 어깨가 아프다.',
          detail: 'A6 카드, 꽃병, 마른 가지, 서랍 속 계산대. 소품 전체가 두 손에 들어온다.'
        },
        en: {
          zoning: 'A 3.6-metre stone counter in the centre, no back bar, and four window stools as the only seating.',
          flow: 'Order → pay → wait on the right → exit left. A single lane that even the morning rush can read.',
          light: 'One narrow north window high on the left wall. No downlights over the counter. Not dark, but your shoulders will complain before your coffee does.',
          detail: 'One A6 card, one vase, one bare branch, one drawer for the till. The entire prop list fits in two hands.'
        }
      },
      info: {
        ko: {
          district: '서울 을지로 (샘플)', station: '을지로3가역 — 도보 4분 (샘플)', hours: '08:00–18:00 (샘플)', closed: '주말 (샘플)',
          price: '₩ · 한 잔 ₩5,500–7,500 (샘플)', seats: '창가 스툴 4석 (샘플)', booking: '워크인만 (샘플)', english: '있음 — 샘플 카드 (샘플)'
        },
        en: {
          district: 'Euljiro, Seoul (sample)', station: 'Euljiro 3-ga Stn — 4 min walk (sample)', hours: '08:00–18:00 (sample)', closed: 'Weekends (sample)',
          price: '₩ · ₩5,500–7,500 per cup (sample)', seats: '4 window stools (sample)', booking: 'Walk-in only (sample)', english: 'Yes — sample card (sample)'
        }
      },
      gallery: [
        { src: 'assets/images/cafe-pour-over.jpg', cap: { ko: '창가 드립 스테이션 — 샘플.', en: 'The drip station by the window — sample.' } },
        { src: 'assets/images/detail-travertine.jpg', cap: { ko: '석재 질감 스터디 — 샘플.', en: 'Stone texture study — sample.' } }
      ]
    },

    /* ------------------------------------------------------ 05 */
    {
      id: 'no-sign',
      n: '05',
      sections: ['space', 'taste'],
      type: 'CAFÉ',
      district: { ko: '삼청', en: 'SAMCHEONG' },
      date: '2026-12-11',
      read: 5,
      cover: 'assets/images/detail-facade.jpg',
      venue: { ko: '가상 장소 04 · 노 사인 커피', en: 'FICTIONAL VENUE 04 · NO SIGN COFFEE' },
      title: {
        ko: '간판이 없는 게 콘셉트라서 두 번 지나쳤다',
        en: 'No sign on the door, so I walked past twice'
      },
      dek: {
        ko: '찾는 데 6분 걸렸다. 덕분에 골목 조명은 다 봤다.',
        en: 'Six minutes to find the entrance. On the plus side, I have now assessed every alley light in the block.'
      },
      body: {
        ko: [
          {
            h: '간판이 아니라 콘크리트 벽',
            p: [
              '삼청동 골목 안, 콘크리트 벽에 유리문 두 짝만 박혀 있다. 문 옆에 작은 스텐 명판은 있지만 손가락 한 마디만 한 글씨라 1미터만 떨어져도 읽히지 않는다. 결과: 같은 골목을 왕복 두 번.',
              '덕분에 골목 구석구석을 다 봤다. 빨래 널린 옥상, 전봇대, 닫힌 철문. 카페가 손님에게 ‘골목 산책’을 한 번 더 시켜 준 셈이다. 미니멀리즘의 부작용으로는 꽤 유쾌한 편이다.'
            ]
          },
          {
            h: '문턱의 연극',
            p: [
              '문을 열면 어둠에서 밝음으로 바뀐다. 안은 천장이 높고 창이 적어서, 오히려 빛은 카운터 위에서만 떨어진다. 이 반전은 계산된 것이다. “숨은 곳을 찾아냈다”는 감각 자체가 이 공간이 손님에게 주는 첫 번째 상품이다.',
              '드립 스테이션은 창가에 있다. 크루아상은 접시에 하나, 커피는 컵에 하나. 메뉴는 여전히 어디에도 없다. 카운터 위 작은 플레이트에 손글씨로 오늘의 두 줄. 이쯤 되면 안내를 안 하는 게 곧 안내라는 걸 인정하게 된다.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '간판 없는 콘셉트는 좋다. 다만 비 오는 날 저녁에 처음 온 손님은 문 앞에서 2분을 서 있게 된다. 해가 진 뒤 유리문 안쪽에 불이 안 켜지면, 이 집은 골목에서 통째로 사라진다.',
              '미니멀리즘도 최소한의 신호 하나는 남겨야 하는 법이다. 문 옆 명판 글씨를 두 배만 키워도 안 되나. 그런데 그렇게 하면 아마 이 집의 콘셉트가 절반쯤 깨질 것이다. 그래서 아마 안 고칠 것이다.'
            ]
          }
        ],
        en: [
          {
            h: 'Not a sign, a concrete wall',
            p: [
              'Two panes of glass set into a concrete wall in a Samcheong side alley. There is a small steel plate beside the door, but the lettering is the width of a finger and gives up at one metre. Result: the same alley, walked twice.',
              'On the bright side, I now know the block: rooftop laundry, a telegraph pole, one locked iron gate. The café has given the guest an extra alley walk as a gift. As side effects of minimalism go, it is a cheerful one.'
            ]
          },
          {
            h: 'Theatre at the threshold',
            p: [
              'Open the door and the room switches from dark to light. High ceiling, few windows, so the only bright pool is over the counter. The reversal is deliberate. The feeling of having found a hidden place is the first product this room sells.',
              'The drip station sits by the window: one croissant on one plate, one cup of coffee, still no menu. A small table plate on the counter carries two handwritten lines for today. By this point you accept that not telling you is the telling.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'A signless concept is lovely. But a first-time guest on a rainy evening stands in front of the wrong door for two minutes. If the glass stays dark after sunset, the shop disappears from the alley altogether.',
              'Even minimalism should leave one signal, and doubling the lettering on the steel plate would do it. Though it would probably break half the concept, which is presumably why they will not do it.'
            ]
          }
        ]
      },
      quote: {
        ko: '간판이 없는 건 미니멀리즘이고, 못 찾아서 지나친 건 그냥 위치 안내의 실패다.',
        en: 'No sign is minimalism. Walking past twice is wayfinding.'
      },
      check: [
        { k: { ko: '커피', en: 'COFFEE' }, v: { ko: '잘 나옴', en: 'Very good' }, on: true },
        { k: { ko: '간판', en: 'SIGNAGE' }, v: { ko: '없음 (콘셉트)', en: 'Absent, on purpose' }, on: false },
        { k: { ko: '찾기', en: 'FINDING IT' }, v: { ko: '6분 소요', en: '6 minutes' }, on: false }
      ],
      vmd: {
        ko: {
          zoning: '파사드가 곧 진열장. 사인이 없어 유리문 자체가 앵커다.',
          flow: '골목 → 문 → 좁은 완충 구간 → 카운터. 들어오면서 어둠에서 밝음으로 전환된다.',
          light: '창은 적고 카운터 위만 밝다. 해 진 뒤 유리문 안쪽 불빛이 유일한 위치 신호.',
          detail: '스텐 명판의 작은 활자, 손글씨 두 줄, 크루아상 하나. 안내는 최소, 추측은 최대.'
        },
        en: {
          zoning: 'The facade is the display. With no sign, the glass door itself becomes the anchor.',
          flow: 'Alley → door → narrow buffer → counter. Darkness to light on the way in.',
          light: 'Few windows and one bright pool over the counter. After sunset the glow behind the glass is the only signal that the shop exists.',
          detail: 'Tiny type on a steel plate, two handwritten lines, one croissant. Minimum instruction, maximum inference.'
        }
      },
      info: {
        ko: {
          district: '서울 삼청 (샘플)', station: '안국역 — 도보 10분 (샘플)', hours: '08:30–19:00 (샘플)', closed: '화요일 (샘플)',
          price: '₩ · ₩4,500–8,000 (샘플)', seats: '14석 (샘플)', booking: '워크인만 (샘플)', english: '있음 — 샘플 카드 (샘플)'
        },
        en: {
          district: 'Samcheong, Seoul (sample)', station: 'Anguk Stn — 10 min walk (sample)', hours: '08:30–19:00 (sample)', closed: 'Tuesdays (sample)',
          price: '₩ · ₩4,500–8,000 (sample)', seats: '14 seats (sample)', booking: 'Walk-in only (sample)', english: 'Yes — sample card (sample)'
        }
      },
      gallery: [
        { src: 'assets/images/cafe-pour-over.jpg', cap: { ko: '창가 드립, 크루아상 하나 — 샘플.', en: 'Drip by the window, one croissant — sample.' } },
        { src: 'assets/images/seoul-alley-dusk.jpg', cap: { ko: '해 질 녘 삼청 골목 — 샘플.', en: 'Samcheong alley at dusk — sample.' } }
      ]
    },

    /* ------------------------------------------------------ 06 */
    {
      id: 'rail-gap',
      n: '06',
      sections: ['style'],
      type: 'RETAIL',
      district: { ko: '청담', en: 'CHEONGDAM' },
      date: '2026-12-05',
      read: 6,
      cover: 'assets/images/menswear-flagship.jpg',
      venue: { ko: '가상 장소 05 · 콘크리트 레일', en: 'FICTIONAL VENUE 05 · CONCRETE RAIL' },
      title: {
        ko: '옷보다 행거 간격이 더 비싸 보이는 매장',
        en: 'More breathing room between coats than in my actual closet'
      },
      dek: {
        ko: '코트를 걸어 둔 건지, 전시해 둔 건지 헷갈린다. 가격표 보기 전까지는.',
        en: 'Hard to tell whether the coats are for sale or on view. That holds until you find the price tag.'
      },
      body: {
        ko: [
          {
            h: '레일 다섯, 코트 다섯 벌',
            p: [
              '일반 남성복 매장은 선형 1미터에 18~30벌을 건다. 여기는 벽면 검은 강철 레일 다섯 개에 각각 코트 한 벌씩. 사이마다 60센티미터의 날콘크리트가 버티고 있다.',
              '효과는 ‘비어 있다’가 아니라 ‘강조’다. 눈은 가격표보다 어깨 솔기에 먼저 닿고, 코트는 작품처럼 보인다. 문제는 사이즈다. 50, 52, 54는 뒤 재고실에 있으니 결국 말을 걸어야 한다.'
            ]
          },
          {
            h: '벤치 하나가 바꾸는 대화',
            p: [
              '중앙에 2.4미터짜리 호닝 콘크리트 블록이 벤치로 놓여 있고, 거울 벽을 마주 보고 있다. 동행은 앉고 결정하는 사람은 거울 앞에 선다. 피팅룸이 아니라 매장 한가운데에서 결정이 일어난다.',
              '이건 꽤 영리한 장치다. 앉아 있는 사람은 지루하지 않고, 서 있는 사람은 거울을 보면서 어깨선을 확인하게 된다. 옷 한 벌이 팔릴지 말지는 이 벤치 위치에서 절반이 결정된다.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '가격표가 없다. 레일 끝에 카드 한 장도 없다. 브랜드를 아는 사람에게는 자신감으로, 모르는 사람에게는 차가움으로 읽힌다.',
              '레일 끝마다 작은 가격 카드 하나면 미학을 건드리지 않고 마찰의 90%가 사라질 텐데, 이 매장은 끝까지 말을 안 한다. 그 침묵도 아마 컬렉션에 포함된 모양이다. 포함 안 된 건 지갑이다.'
            ]
          }
        ],
        en: [
          {
            h: 'Five rails, five coats',
            p: [
              'A menswear floor usually hangs eighteen to thirty garments per linear metre. This one hangs five, one to each blackened-steel wall rail, with sixty centimetres of bare concrete between them.',
              'The effect is not emptiness but emphasis: the eye reaches the shoulder seam before the price tag, and each coat is given the space of an artwork. The catch is sizing. The 50, 52 and 54 are in the stockroom, which means you will eventually have to speak to someone.'
            ]
          },
          {
            h: 'One bench changes the conversation',
            p: [
              'A 2.4-metre block of honed concrete sits in the middle, facing the mirror wall. The partner sits; the person deciding stands in the mirror’s light. The decision happens in the middle of the shop rather than behind a curtain.',
              'Sitting people do not get bored, and standing people check their shoulder line. Half of whether a coat sells is decided by where this bench is placed. Clever staging, quietly done.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'There are no prices. Not even a card at the end of the rail. To someone who knows the brand this reads as confidence; to everyone else, as coldness.',
              'One small card per rail would remove ninety per cent of the friction without touching the aesthetic. This shop prefers not to say. The silence is presumably part of the collection too. The part that is not included is your wallet.'
            ]
          }
        ]
      },
      quote: {
        ko: '간격이 넓으면 옷이 비싸 보인다. 이 매장은 그걸 정확히 알고 있다.',
        en: 'Space between garments reads as price. This shop knows precisely what it is doing.'
      },
      check: [
        { k: { ko: '행거 간격', en: 'RAIL GAP' }, v: { ko: '압도적', en: 'Generous' }, on: true },
        { k: { ko: '가격표', en: 'PRICE TAGS' }, v: { ko: '없음', en: 'None' }, on: false },
        { k: { ko: '사이즈', en: 'SIZING' }, v: { ko: '말 걸어야 함', en: 'Ask the staff' }, on: false }
      ],
      vmd: {
        ko: {
          zoning: '벽걸이 레일 다섯과 중앙 벤치 하나. 계산대는 벽면 꺾임 뒤에 숨겼다.',
          flow: '벤치를 도는 느린 루프: 입구 → 왼쪽 레일 → 거울 → 오른쪽 레일 → 계산대.',
          light: '건축용 스포트라이트만, 3000K로 어깨와 칼라를 향한다. 벽은 그림자에 남는다.',
          detail: '집기마다 한 재료 — 검은 강철, 콘크리트, 회벽. 로고 행거 없음, 스타일링 소품 없음.'
        },
        en: {
          zoning: 'Five wall rails and one centre bench. The till is tucked behind a wall return so it is never the first thing you see.',
          flow: 'A slow loop around the bench: entry → left rails → mirror → right rails → desk.',
          light: 'Architectural spotlights only, aimed at shoulders and collars at 3000K. The walls stay in shadow; the garment is the brightest object in the frame.',
          detail: 'One material per fixture — blackened steel, concrete, plaster. No logo hangers, no styling props, no prices.'
        }
      },
      info: {
        ko: {
          district: '서울 청담 (샘플)', station: '압구정로데오역 — 도보 7분 (샘플)', hours: '11:00–20:30 (샘플)', closed: '1월 1일만 (샘플)',
          price: '₩₩₩₩ · 코트 ₩480,000–1,200,000 (샘플)', seats: '180㎡ · 피팅룸 2개 (샘플)', booking: '퍼스널 스타일링 예약 (샘플)', english: '있음 — 샘플 스태프 (샘플)'
        },
        en: {
          district: 'Cheongdam, Seoul (sample)', station: 'Apgujeongrodeo Stn — 7 min walk (sample)', hours: '11:00–20:30 (sample)', closed: 'New Year’s Day only (sample)',
          price: '₩₩₩₩ · coats ₩480,000–1,200,000 (sample)', seats: '180㎡ · 2 fitting rooms (sample)', booking: 'Personal styling by appointment (sample)', english: 'Yes — sample staff (sample)'
        }
      },
      gallery: [
        { src: 'assets/images/detail-facade.jpg', cap: { ko: '해 질 녘 파사드 — 샘플.', en: 'Facade at dusk — sample.' } },
        { src: 'assets/images/detail-linen-walnut.jpg', cap: { ko: '따뜻한 재료는 액세서리에만 — 샘플.', en: 'Warm material kept to the accessories — sample.' } }
      ]
    },

    /* ------------------------------------------------------ 07 */
    {
      id: 'one-uncomfortable-thing',
      n: '07',
      sections: ['notes'],
      type: 'ESSAY',
      district: { ko: '서울', en: 'SEOUL' },
      date: '2026-11-29',
      read: 5,
      cover: 'assets/images/journal-desk.jpg',
      venue: { ko: 'VMD 저널 · 에세이', en: 'VMD JOURNAL · ESSAY' },
      title: {
        ko: '에디토리얼 / VMD 노트: 예쁜 매장에는 꼭 하나씩 불편한 게 있다',
        en: 'Every beautiful room has exactly one inconvenience'
      },
      dek: {
        ko: '예쁘면 다 용서되는지, 아니면 불편해서 더 기억에 남는지 아직 판단 중이다.',
        en: 'Whether beauty excuses everything, or whether the discomfort is what keeps a place in your head, is still under review.'
      },
      body: {
        ko: [
          {
            h: '예쁜 이유는 쉽게 말할 수 있는데',
            p: [
              '매장을 리뷰할 때 좋은 점을 말하기는 쉽다. 사진이 잘 나온다, 조명이 예쁘다, 재료가 진짜 같다. 어려운 건 “그래서 불편한 게 뭐냐”는 질문이다. 그리고 이 질문에 답을 찾기 시작하면, 이상하게도 그 매장이 더 선명해진다.',
              '지금까지 본 예쁜 공간에는 거의 예외 없이 단점이 하나씩 있었다. 무거운 문, 등받이 없는 의자, 안 보이는 가격표, 없는 간판. 공통점은 그것들이 고장이 아니라 선택이라는 점이다.'
            ]
          },
          {
            h: '불편함은 메시지다',
            p: [
              '등받이 없는 의자는 “빨리 마시고 가세요”, 나가는 쪽만 무거운 문은 “여기서는 손님이 먼저 양보하세요”, 가격표 없는 매장은 “모르면 물어보세요”라고 말한다. 의자와 문이 대신 말을 해 주면 스태프는 굳이 입을 열지 않아도 된다.',
              '그래서 나는 공간을 읽을 때 불편한 지점을 먼저 찾는다. 그게 매장이 손님에게 실제로 보내는 가장 솔직한 메시지라서다. 문제는, 그 메시지가 좋게 끝날지 나쁘게 끝날지가 전적으로 손님의 기분에 달려 있다는 것.'
            ]
          },
          {
            h: '아쉬운 지점',
            p: [
              '브랜드를 아는 사람에게는 은근한 코드가 통한다. 하지만 대부분의 손님은 처음이고, 그들에게 의도는 예의로 읽히지 않는다.',
              '결국 최고의 균형은 “하나쯤 불편하지만 다시 오고 싶은 곳”이다. 불편함을 하나쯤 남기되, 그 하나가 손님을 문 앞에서 막지는 않는 것. 그게 어려워서 모두가 한쪽으로 기운다. 예쁜데 불친절하거나, 친절한데 기억에 안 남거나.'
            ]
          }
        ],
        en: [
          {
            h: 'Praise is easy',
            p: [
              'When reviewing a room, the good points are simple: it photographs well, the light is lovely, the materials are honest. The harder question is “so what is uncomfortable about it?” And once you start answering it, the room somehow comes into focus.',
              'Almost every beautiful room I have looked at has had exactly one flaw. The heavy door, the backless stool, the hidden price, the missing sign. What they share is that none of them is a malfunction. Each is a decision.'
            ]
          },
          {
            h: 'A discomfort is a message',
            p: [
              'A backless stool says finish your drink. A door that is only heavy on the way out says after you. A shop with no prices says ask. When a chair and a door are willing to say it, the staff do not have to.',
              'Which is why I look for the discomfort first: it is the most honest message a shop sends. The trouble is that whether the message lands well depends entirely on the guest’s mood, and most guests are new.'
            ]
          },
          {
            h: 'Where it slips',
            p: [
              'Insider codes work for people who already know the brand. To everyone else the intention reads as rudeness.',
              'The best balance is a room that is slightly uncomfortable and worth returning to: one deliberate flaw, and it does not stop you at the door. It is hard enough that most places lean to one side — beautiful and unfriendly, or friendly and forgotten.'
            ]
          }
        ]
      },
      quote: {
        ko: '불편함은 디자인의 실수가 아니라, 대개 의도된 메시지다.',
        en: 'An inconvenience is rarely a design error. Usually it is a message someone chose to send.'
      },
      check: [
        { k: { ko: '조명', en: 'LIGHT' }, v: { ko: '잘 뽑음', en: 'Well cast' }, on: true },
        { k: { ko: '의자', en: 'SEATING' }, v: { ko: '40분 컷', en: '40-minute limit' }, on: false },
        { k: { ko: '재방문', en: 'REVISIT' }, v: { ko: '아파도 감', en: 'Sore, still going' }, on: true }
      ],
      vmd: {
        ko: {
          zoning: '앵커를 먼저 표시한다. 나머지는 앵커가 어떻게 프레이밍되는지로 잰다.',
          flow: '고른 길이 아니라 끌려가는 길을 걷는다. 카운터까지의 회전 수를 센다.',
          light: '빛의 방향은 하나. 카메라를 들기 전 하이라이트가 어디에 떨어지는지 본다.',
          detail: '데드 존은 흠이 아니라 데이터다. 찍어 둔다 — 방이 가장 정직해지는 곳이다.'
        },
        en: {
          zoning: 'Mark the anchor first; measure everything else by how it is framed.',
          flow: 'Walk the pulled path, not the chosen one. Count the turns before you reach the counter.',
          light: 'One light direction. Note where the highlight lands before you raise the camera.',
          detail: 'The dead zone is data, not a flaw. Photograph it — it is where the room is most honest.'
        }
      },
      info: {
        ko: {
          district: '필드 노트 · 서울 (샘플)', station: '—', hours: '—', closed: '—',
          price: '무료 · 샘플 에세이', seats: '—', booking: '—', english: 'EN / KO 토글'
        },
        en: {
          district: 'Field note · Seoul (sample)', station: '—', hours: '—', closed: '—',
          price: 'Free · sample essay', seats: '—', booking: '—', english: 'EN / KO toggle'
        }
      },
      gallery: [
        { src: 'assets/images/seoul-alley-dusk.jpg', cap: { ko: '해 질 녘 서울 골목 — 샘플.', en: 'Seoul alley at dusk — sample.' } },
        { src: 'assets/images/detail-travertine.jpg', cap: { ko: '석재 표면 스터디 — 샘플.', en: 'Stone surface study — sample.' } }
      ]
    }
  ]
};
