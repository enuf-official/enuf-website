export const categories = {
  update: { label: { ko: "업데이트", en: "Update" }, icon: "update" },
  event: { label: { ko: "이벤트", en: "Event" }, icon: "gift" },
  maintenance: { label: { ko: "점검", en: "Maintenance" }, icon: "maintenance" }
};

export const notices = [
  {
    id: "winter-festival",
    category: "event",
    pinned: true,
    date: "2026-12-10",
    ko: {
      title: "눈꽃 숲 축제가 시작됐어요!",
      body: [
        "수호대 여러분, 숲에 첫눈이 내렸어요! 축제 기간 동안 매일 임무에 도전하고 눈꽃 토큰을 모아 보세요.",
        "이벤트 기간은 12월 10일 09:00부터 12월 24일 08:59까지입니다. 모든 시간은 한국 표준시(KST) 기준입니다.",
        "메인 화면의 [눈꽃 숲 축제]에서 임무를 확인할 수 있어요. 모은 토큰은 축제 상점에서 소환권과 골드로 교환할 수 있습니다."
      ]
    },
    en: {
      title: "The Snowflake Forest Festival is here!",
      body: [
        "Guardians, the first snow has fallen in the forest! Complete daily missions during the festival to collect Snowflake Tokens.",
        "The event runs from December 10 at 09:00 through December 24 at 08:59 Korea Standard Time (KST).",
        "Open Snowflake Forest Festival from the main screen to see your missions. Trade your tokens for Summon Tickets and Gold in the Festival Shop."
      ]
    }
  },
  {
    id: "version-1-2",
    category: "update",
    date: "2026-12-09",
    ko: {
      title: "v1.2.0 업데이트 안내",
      body: [
        "스토리 챕터 [서리내린 숲]이 열렸습니다. 이전 챕터를 완료한 뒤 새로운 전투 5개에 도전할 수 있어요.",
        "덱 편집 화면에서 보유한 동물을 역할별로 모아 볼 수 있도록 필터를 추가했습니다.",
        "일부 기기에서 전투가 끝난 뒤 보상 화면이 늦게 나타나던 문제를 수정했습니다."
      ]
    },
    en: {
      title: "Version 1.2.0 update",
      body: [
        "The Frostwood story chapter is open. Finish the previous chapter to unlock five new battles.",
        "The deck editor now lets you filter the animals you own by role.",
        "Fixed an issue that delayed the rewards screen after a battle on some devices."
      ]
    }
  },
  {
    id: "december-maintenance",
    category: "maintenance",
    date: "2026-12-08",
    ko: {
      title: "12월 11일(금) 서버 점검 안내",
      body: [
        "12월 11일(금) 05:00부터 06:30까지(KST) 서버 점검이 진행됩니다.",
        "점검 중에는 게임에 접속할 수 없습니다. 진행 중인 전투는 점검 시작 전에 마무리해 주세요.",
        "점검 시간이 변경되면 이 공지에서 안내하겠습니다."
      ]
    },
    en: {
      title: "Server maintenance on Friday, December 11",
      body: [
        "Server maintenance is scheduled for Friday, December 11, from 05:00 to 06:30 KST.",
        "The game will be unavailable during maintenance. Please finish any battles before maintenance begins.",
        "We'll update this notice if the schedule changes."
      ]
    }
  },
  {
    id: "weekly-challenge",
    category: "event",
    date: "2026-12-07",
    ko: {
      title: "이번 주 도전 모드 보상 안내",
      body: [
        "이번 주 도전 모드는 12월 7일 09:00부터 12월 14일 08:59까지(KST) 진행됩니다. 몰려오는 적을 막고 가장 높은 점수를 기록해 보세요.",
        "점수를 한 번 이상 등록하면 참여 보상을 받을 수 있습니다. 상위 10명에게는 순위 보상이 추가로 지급됩니다.",
        "보상은 순위 집계가 끝난 뒤 게임 내 우편함에서 받을 수 있습니다."
      ]
    },
    en: {
      title: "This week's challenge rewards",
      body: [
        "This week's challenge runs from December 7 at 09:00 through December 14 at 08:59 KST. Hold off the waves of enemies and go for your best score.",
        "Post at least one score to earn a participation reward. The top 10 players earn an additional reward.",
        "Check your in-game mailbox for rewards after the rankings are finalized."
      ]
    }
  },
  {
    id: "version-1-1-3",
    category: "update",
    date: "2026-12-03",
    ko: {
      title: "v1.1.3 버그 수정 안내",
      body: [
        "전투 배속 설정이 다음 전투에 적용되지 않던 문제를 수정했습니다.",
        "전투를 다시 시작했을 때 일부 동물의 스킬 효과가 겹쳐 보이던 현상을 개선했습니다.",
        "최신 버전은 이용 중인 앱 스토어에서 내려받을 수 있습니다."
      ]
    },
    en: {
      title: "Version 1.1.3 bug fixes",
      body: [
        "Fixed an issue that prevented the battle speed setting from carrying over to the next battle.",
        "Fixed overlapping skill effects for some animals after restarting a battle.",
        "Download the latest version from your app store."
      ]
    }
  },
  {
    id: "november-maintenance",
    category: "maintenance",
    date: "2026-11-27",
    ko: {
      title: "11월 27일(금) 서버 점검 완료",
      body: [
        "11월 27일(금) 07:00(KST)에 서버 점검이 완료되었습니다. 지금부터 게임에 접속할 수 있습니다.",
        "점검 보상으로 지급된 골드 1,000개는 12월 4일 08:59(KST)까지 게임 내 우편함에서 받아 주세요."
      ]
    },
    en: {
      title: "November 27 server maintenance complete",
      body: [
        "Server maintenance ended on Friday, November 27, at 07:00 KST. The game is available again.",
        "Claim your maintenance reward of 1,000 Gold from your in-game mailbox by December 4 at 08:59 KST."
      ]
    }
  }
];
