export const categories = {
  update: { label: { ko: "업데이트", en: "Update" }, icon: "update" },
  event: { label: { ko: "이벤트", en: "Event" }, icon: "gift" },
  maintenance: { label: { ko: "점검", en: "Maintenance" }, icon: "maintenance" }
};

// Prepend new notices with the next permanent ID. Never renumber or reuse published IDs.
export const notices = [
  {
    id: 2,
    category: "update",
    date: "2026-12-24",
    ko: {
      title: "📢 27.5 업데이트 안내",
      body: [
        "안녕하세요, 동물이 동물동물입니다! 🐾",
        "이번 업데이트에서는 동물 친구들을 성장시키는 즐거움을 높이고, 더욱 다양한 덱 조합으로 전투를 즐기실 수 있도록 전반적인 밸런스를 조정했습니다.",
        { heading: "📈 동물 성장 효과 상향" },
        "동물 친구들을 수집하고 성장시킨 만큼 더욱 강해진 모습을 체감할 수 있도록 종합 레벨에 따른 공격력 보너스를 상향했습니다.",
        { items: [
          "동물 종합 레벨 5당 공격력 증가 **1% → 1.5%**",
          "전투 중 강화 최대 레벨 **Lv.50 → Lv.100**"
        ] },
        "출전하지 않는 동물의 레벨도 종합 레벨에 포함됩니다. 다양한 동물 친구들을 골고루 성장시켜 더욱 강력한 덱을 만들어 보세요!",
        { heading: "🐾 동물 능력치 및 스킬 밸런스 조정" },
        "일부 동물의 활용도를 높이고 각 동물의 개성이 전투에서 더욱 잘 드러나도록 능력치와 스킬을 조정했습니다.",
        { items: [
          "**황금이빨 하마** — 지면 강타 피해량 176% → 190%",
          "**전기톱 악어** — 스킬 피해량 305% → 310%, 공격 각도 90° → 120°",
          "**디스코 버팔로** — 기본 공격력 상향 및 리듬 응원 시 주변 적에게 130% 피해를 주는 효과 추가",
          "**우체부 펠리컨** — 편지 한 발당 피해량 100% → 120%, 첫 표적 주변의 적에게 160% 피해를 주는 효과 추가",
          "**화산등 거북** — 용암 분출 총 피해량 350% → 280%, 머지 시 공격 범위 증가폭 소폭 하향",
          "**방울 라마** — 머지 시 응원 범위 및 공격속도 버프 성장률 조정"
        ] },
        "또한 동물 상세 정보 화면을 개편하여 능력치와 스킬 효과를 더욱 쉽게 확인할 수 있도록 개선했습니다.",
        "※ 스킬 피해량은 머지 Lv.1 기준입니다.",
        { heading: "🤝 덱 조합 효과 대폭 상향" },
        "다양한 동물을 조합하는 재미를 높이기 위해 기존 덱 조합 효과를 전반적으로 약 50% 상향하고, 새로운 조합을 추가했습니다.",
        {
          caption: "출전 동물 수에 따른 공격력 보너스",
          columns: ["출전 동물", "공격력 보너스"],
          rows: [
            ["듀오 (2마리)", "+8%"],
            ["트리오 (3마리)", "+15%"],
            ["스쿼드 (4마리)", "+23%"],
            ["풀 스쿼드 (5마리)", "+30%"]
          ]
        },
        { items: [
          "기존 5마리 편성 공격력 보너스 **15% → 30%**",
          "신규 동물 조합 **14종 추가**",
          "소환 마나 비용 감소 효과 추가",
          "동물 상세 정보에서 조합 가능한 친구 확인 기능 추가"
        ] },
        "이제 적은 수의 동물로 덱을 구성해도 공격력 보너스를 받을 수 있습니다. 좋아하는 동물을 중심으로 나만의 특별한 조합을 찾아보세요!",
        "앞으로도 다양한 동물 친구들과 함께 더욱 재미있는 전투를 즐기실 수 있도록 꾸준히 개선해 나가겠습니다.",
        "언제나 동물이 동물동물과 함께해 주셔서 감사합니다! 💛"
      ]
    },
    en: {
      title: "📢 Version 27.5 Patch Notes",
      body: [
        "Hello from the Animal Defense team! 🐾",
        "In this update, we’ve made leveling up your animals more rewarding and given you more ways to build a deck around your favorites.",
        { heading: "📈 Bigger bonuses for leveling up" },
        "Your whole team now gets a bigger ATK boost as you collect and level up animals.",
        { items: [
          "Every 5 levels added to your Animal Total Level now grant **1.5% ATK**, up from **1%**.",
          "The in-battle upgrade cap increased from **Lv. 50 to Lv. 100**."
        ] },
        "Every animal you own counts toward your Animal Total Level, even if it’s sitting out the battle. Level up different animals to make your whole deck stronger!",
        { heading: "🐾 Animal stats and skill adjustments" },
        "We’ve adjusted six animals to give each one a clearer role in battle.",
        { items: [
          "**Golden-Tooth Hippo** — Ground Slam damage increased from 176% to 190% of ATK.",
          "**Chainsaw Crocodile** — Chainsaw Sweep damage increased from 305% to 310% of ATK, and its attack angle widened from 90° to 120°.",
          "**Disco Buffalo** — Base ATK increased. Rhythm Rally now also deals 130% of ATK to nearby enemies.",
          "**Postman Pelican** — Each letter now deals 120% of ATK, up from 100%. Postmark Volley also deals 160% of ATK to other enemies near the first target.",
          "**Volcano Back Turtle** — Lava Eruption’s total damage decreased from 350% to 280% of ATK. Its radius now grows a little less with each merge.",
          "**Bell Llama** — We adjusted how Rallying Chime’s radius and attack speed bonus grow with each merge."
        ] },
        "We’ve also redesigned the animal details screen so you can check stats and skill effects more easily.",
        "All skill damage values are shown at Merge Lv. 1.",
        { heading: "🤝 Stronger deck bonuses" },
        "We’ve increased existing animal combination bonuses by about 50% and added new combinations to give you more reasons to try different lineups.",
        {
          caption: "ATK bonus by deck size",
          columns: ["Lineup", "ATK bonus"],
          rows: [
            ["Duo (2 animals)", "+8%"],
            ["Trio (3 animals)", "+15%"],
            ["Squad (4 animals)", "+23%"],
            ["Complete Lineup (5 animals)", "+30%"]
          ]
        },
        { items: [
          "The ATK bonus for a full deck of 5 animals doubled from **15% to 30%**.",
          "We added **14 new animal combinations**.",
          "Some combinations now reduce the mana cost of summoning.",
          "Open an animal’s details screen to see which teammates activate its bonuses."
        ] },
        "Even a deck of just two animals now earns an ATK bonus. Pick a favorite and see which teammates bring out the best in them!",
        "We’ll keep working to make battles even more fun for you and your animal friends.",
        "Thank you for playing Animal Defense! 💛"
      ]
    }
  },
  {
    id: 1,
    category: "event",
    pinned: true,
    date: "2026-12-15",
    ko: {
      title: "동물이 동물동물 그랜드 오픈!",
      body: [
        "동물이 동물동물에 오신 걸 환영해요! 첫 모험을 함께해 주셔서 고맙습니다.",
        "그랜드 오픈 기념 쿠폰을 준비했어요! 로비에서 설정 → 계정 → 쿠폰 번호 입력을 열고 **WELCOME27**을 입력해 주세요. 우편함에서 보석 200개와 골드 1,500개를 받아 가세요!",
        "쿠폰은 2027년 12월 31일 15:00 UTC 전까지 계정당 한 번 사용할 수 있어요.",
        "속삭이는 숲에서 엉뚱한 닭과 함께 첫 전투를 시작해 보세요. 같은 동물을 합쳐 더 강하게 만들고, 새로 만난 친구들과 나만의 덱을 꾸려 보세요.",
        "게임을 즐기며 궁금한 점이나 전하고 싶은 이야기가 있다면 로비의 설정 메뉴에서 ‘문의하기’를 눌러 주세요. 여러분의 이야기를 기다릴게요!"
      ]
    },
    en: {
      title: "Animal Defense Grand Opening!",
      body: [
        "Welcome to Animal Defense! Thank you for joining us on our first adventure.",
        "Celebrate our grand opening with a gift! In the lobby, go to Settings → Account → Redeem Code and enter **WELCOME27**. Then open your mailbox to claim 200 Gems and 1,500 Gold!",
        "Redeem the code once per account before 15:00 UTC on December 31, 2027.",
        "Start your first battle with Goofy Chicken in Whispering Forest. Merge matching animals to make them stronger, then build your own deck with the friends you meet along the way.",
        "Have a question or an idea to share? Open Settings in the lobby and tap “Contact us”. We’d love to hear from you!"
      ]
    }
  }
];
