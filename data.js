/* ============================================================
   맛테리아 · MATTERIA SEOUL
   Real editorial entries · KO + EN
   ============================================================ */
window.MATTERIA_DATA = {
  issue: '01',
  posts: [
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
            p: [
              '12월 25일 출국이라 양말은 빨간색으로 맞췄다. 엄마는 공항 셀카를 보더니 외계인 같다고 했다. 반박할 근거는 딱히 없었다.',
              '무이네 가는 버스에서 3~4시간쯤 버티다 들른 휴게소에서, 어릴 때 보던 롯데 애니타임과 상봉했다. 50,000동. 해외에서 만나는 고향 사탕은 괜히 반갑다.'
            ]
          },
          {
            p: [
              '도착해서 첫 끼로 간 Baan Hau (3B Nguyễn Đình Chiểu). 새우와 팟타이, 튀김에 맥주 한 잔. 여행 첫 식사가 맛있으면 일단 절반은 성공이다.',
              '돌아오는 길엔 뜬금없이 WAIKIKI라는 간판이 튀어나왔다. 이태원 와이키키가 떠올라 반가웠는데, 사실 나는 안 가봤다. 테크노가 좋다.'
            ]
          },
          {
            p: [
              '다음 날 아침은 야자수 사이로 볕이 꽤 성실하게 들어왔다. 코코넛 워터를 마시다 과육까지 야무지게 뜯어먹었다. 격식 같은 건 없었다.',
              '저녁은 LA RIVA Mui Ne beach (33A Nguyễn Đình Chiểu). 화덕피자와 라구 파스타, 그리고 와인을 꽤 마셨다. 너무 맛있어서 시키는 속도를 안 줄였고, 계산서를 보고 잠깐 조용해졌다. 후회는 없다. 아마도.'
            ]
          }
        ],
        en: [
          {
            p: [
              'Departure on December 25 required red socks. My mom looked at the airport selfie and called it alien-core. Fair assessment.',
              'Halfway through the 3–4 hour bus ride to Mũi Né, I reunited with Anytime candy from childhood at a rest stop. 50,000 VND for nostalgia.'
            ]
          },
          {
            p: [
              'First meal: Baan Hau (3B Nguyễn Đình Chiểu). Shrimp, pad thai, crispy prawns, and cold beer. If meal one hits, the trip is already halfway won.',
              'Later we ran into a bar literally named WAIKIKI — made me think of Itaewon, even though I have never been. I prefer techno anyway.'
            ]
          },
          {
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
          zoning: '리조트 수영장 → 해변 → 메인 스트리트(Nguyễn Đình Chiểu).',
          flow: '인천 T2 → 휴게소(애니타임) → Baan Hau → WAIKIKI → 숙소 → LA RIVA.',
          light: '무이네 아침 자연광은 거의 치트키. 12시 넘으면 그냥 덥다.',
          detail: '크리스마스 빨간 양말, 50,000동 애니타임, 과육까지 박박 긁은 코코넛.'
        },
        en: {
          zoning: 'Resort pool → beach → main strip (Nguyễn Đình Chiểu).',
          flow: 'ICN T2 → rest stop (Anytime) → Baan Hau → WAIKIKI → resort → LA RIVA.',
          light: 'Mũi Né morning light is basically a cheat code. After noon it is just hot.',
          detail: 'Christmas red socks, 50,000 VND Anytime candy, one brutally scraped coconut.'
        }
      },
      info: {
        ko: {
          district: '베트남 무이네 (Lâm Đồng)', station: '호찌민에서 버스 3–4시간', hours: '2026.12.25 – 26', closed: '—',
          price: 'LA RIVA — 와인 포함 예상보다 꽤 나옴', seats: 'Baan Hau · LA RIVA 모두 현장 방문', booking: '워크인', english: '가능'
        },
        en: {
          district: 'Mũi Né, Vietnam (Lâm Đồng)', station: '3–4 hr bus from Ho Chi Minh City', hours: 'Dec 25–26, 2026', closed: '—',
          price: 'LA RIVA — steeper than expected with wine', seats: 'Walk-in at both Baan Hau & LA RIVA', booking: 'Walk-in', english: 'Available'
        }
      },
      gallery: [
        { src: 'assets/images/muine/01-red-socks.jpg', cap: { ko: '12월 25일 출국이라 양말은 빨간색으로.', en: 'Christmas departure demanded red socks.' } },
        { src: 'assets/images/muine/02-alien-airport.jpg', cap: { ko: '엄마가 보고 외계인 같다고 한 공항룩.', en: 'The airport selfie my mom called alien-core.' } },
        { src: 'assets/images/muine/03-anytime.jpg', cap: { ko: '무이네 가는 휴게소에서 상봉한 애니타임 (50,000 VND).', en: 'Childhood Anytime candy at the rest stop (50,000 VND).' } },
        { src: 'assets/images/muine/04-baan-hau.jpg', cap: { ko: '첫 끼 Baan Hau — 새우·팟타이·튀김·맥주.', en: 'First meal at Baan Hau — shrimp, pad thai, fried prawns, cold beer.' } },
        { src: 'assets/images/muine/05-waikiki.jpg', cap: { ko: '갑자기 튀어나온 WAIKIKI. 난 테크노파.', en: 'Suddenly, WAIKIKI. I prefer techno.' } },
        { src: 'assets/images/muine/06-morning-pool.jpg', cap: { ko: '다음 날 아침, 볕이 아주 성실했다.', en: 'Next morning. The sun showed up on time.' } },
        { src: 'assets/images/muine/07-coconut.jpg', cap: { ko: '코코넛 워터부터 과육까지 박박.', en: 'Coconut water, then scraped clean to the shell.' } },
        { src: 'assets/images/muine/08-muine-towel.jpg', cap: { ko: '무이네 해안도로 수건 후드 모드.', en: 'Towel-hood mode along the Mũi Né coast.' } },
        { src: 'assets/images/muine/09-la-riva-pizza.jpg', cap: { ko: 'LA RIVA 화덕피자와 스파클링 와인.', en: 'Wood-fired pizza and sparkling wine at LA RIVA.' } },
        { src: 'assets/images/muine/10-la-riva-pasta-friend.jpg', cap: { ko: '베이컨 파스타에 기분 좋아진 순간.', en: 'Peak morale over bacon pasta.' } },
        { src: 'assets/images/muine/11-la-riva-ragu.jpg', cap: { ko: '라구 파스타 + 로제 와인. 계산서 나오기 직전.', en: 'Ragu pasta and rosé. Moments before the bill.' } }
      ]
    }
  ]
};
