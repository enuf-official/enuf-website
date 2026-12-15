export const categories = {
  update: { label: { ko: "업데이트", en: "Update" }, icon: "update" },
  event: { label: { ko: "이벤트", en: "Event" }, icon: "gift" },
  maintenance: { label: { ko: "점검", en: "Maintenance" }, icon: "maintenance" }
};

export const notices = [
  {
    id: "grand-opening",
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
