// ─────────────────────────────────────────────
//  제품 추가는 이 배열에만 항목을 넣으면 됩니다.
//  slug 가 곧 URL 이 됩니다. → /works/{slug}
//  아래 3건은 형식을 보여주기 위한 샘플입니다.
//
//  { ko: '…', en: '…' } 로 적힌 항목은 선택한 언어에 따라 바뀝니다.
//  한 가지 언어만 적어야 한다면 그냥 문자열로 두어도 됩니다.
// ─────────────────────────────────────────────
export const products = [
  {
    slug: 'quixotic',
    index: '13',
    name: 'Quixotic',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '한 사람에게는 거인이고 다른 사람에게는 풍차인 라만차를 돈키호테와 산초의 두 시선으로 오가며 걷는 3인칭 액션 어드벤처.',
      en: 'A third-person action adventure across a La Mancha that is giants to one man and windmills to the other, played through the two views of Don Quixote and Sancho.',
    },
    description: {
      ko: '기사도 소설에 빠져 스스로 기사가 된 늙은 시골 귀족 돈키호테와, 섬 하나를 다스리게 해 주겠다는 약속에 따라나선 농부 산초 판사가 같은 길을 걷지만 같은 세계를 보지 않습니다. 돈키호테의 눈에 풍차는 팔이 넷 달린 거인이고 흙먼지를 일으키는 양 떼는 맞부딪치는 두 군대입니다. 플레이어는 빛나는 로망스 속에서 싸우는 돈키호테의 망상 시점과, 부서진 풍차 날개값을 물어 주고 성난 양치기들을 달래는 산초의 현실 시점을 오갑니다. 두 사람이 한 일은 과장된 소문이 되어 라만차에 퍼지고, 마지막에 무엇을 믿을지는 플레이어가 고릅니다. 한국어 부제는 《풍차와 거인》이며 지금 개발하고 있습니다.',
      en: 'Don Quixote, an ageing country gentleman who read so many tales of chivalry that he made himself a knight, and Sancho Panza, a farmer who follows him on the promise of an island to govern, walk the same road but do not see the same world. To Don Quixote the windmills are four-armed giants and a flock of sheep raising dust is two armies about to clash. You move between Don Quixote’s view, fighting inside a shining romance, and Sancho’s view of what is really there — paying for broken windmill sails and calming angry shepherds. What the two of them do spreads across La Mancha as exaggerated rumour, and in the end what to believe is up to you. Currently in development.',
    },
    thumb: '/img/quixotic.jpg',
    cover: '/img/quixotic.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '3인칭 액션 어드벤처', en: 'Third-person action adventure' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'equilibra',
    index: '12',
    name: 'Equilibra',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '세상이 멈춘 지 60년, 날씨가 멈춘 땅을 지나 수리공과 정체불명의 소녀가 잠든 탑들을 깨우며 떠나는 퍼즐 어드벤처.',
      en: 'A puzzle adventure set sixty years after the world stopped, in which a repairer and a mysterious girl cross lands of frozen weather, waking the sleeping towers along the way.',
    },
    description: {
      ko: '대붕괴 후 60년, 도시는 숲에 덮였고 사람들은 옛 선로를 따라 작은 마을을 이루어 밝게 살고 있습니다. 탑이 멈춘 뒤로 지역마다 그날의 날씨가 그대로 굳어, 끝없는 봄과 걷히지 않는 안개, 공중에 멈춘 눈, 그치지 않는 비가 이어집니다. 선로마을의 하나뿐인 수리공은 맑은 날 온몸이 젖은 채 찾아온 소녀 나루, 저울추처럼 생긴 작은 정비 로봇 추와 함께 낡은 궤도 수레를 타고 비에 잠겨 가는 항구 물길포로 향합니다. 수리공이 고치고 나루가 깨우며, 탑 안에서는 무게와 균형을 맞추는 저울 퍼즐을 풉니다. 탑을 깨우면 마을에 불이 밝아지는 대신 날씨가 바뀌기 때문에, 완전히 깨울지 반만 깨울지 그대로 둘지는 플레이어가 고릅니다. 지금 개발하고 있습니다.',
      en: 'Sixty years after the collapse, forests have covered the cities and people live cheerfully in small villages strung along the old railway. When the towers stopped, each region’s weather froze as it was that day: an endless spring, a fog that never lifts, snow hanging in mid-air, rain that never ends. The only repairer in a railside village sets out on a worn rail cart for Mulgilpo, a harbour slowly sinking under the rain, together with Naru — a girl who turned up soaked through on a clear day — and Chu, a small maintenance robot shaped like a scale weight. The repairer fixes and Naru wakes; inside each tower you solve scale puzzles of weight and balance. Waking a tower brings brighter lights to the villages but changes the weather, so whether to wake it fully, halfway or not at all is up to you. Currently in development.',
    },
    thumb: '/img/equilibra.jpg',
    cover: '/img/equilibra.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '퍼즐 어드벤처', en: 'Puzzle adventure' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'windup-guard',
    index: '11',
    name: 'Windup Guard',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '밤마다 아이의 방으로 몰려오는 악몽을 선반 위의 낡은 태엽 근위병과 동료 장난감들이 막아 내는 디펜스 게임.',
      en: 'A defense game in which a worn windup guardsman on a shelf and his fellow toys hold back the nightmares that pour into a child’s room every night.',
    },
    description: {
      ko: '아이의 방이 맵이고, 하룻밤이 한 스테이지입니다. 방문과 창문, 옷장, 침대 밑에서 나온 악몽이 잠든 아이의 침대로 향하고, 아침이 올 때까지 버티면 이깁니다. 주인공인 낡은 장난감 근위병은 자리를 떠나지 않는다는 규율대로 선반 위에서 움직이지 않으며, 끝까지 감기지 않는 태엽으로 사거리 안에 들어온 악몽만 막을 수 있습니다. 그래서 동료 장난감을 배치해 악몽을 근위병 앞으로 몰아넣는 것이 핵심입니다. 주인을 잃고도 빈 방을 지키던 근위병이 새 아이를 만나 명령이 아닌 자기 선택으로 다시 보초를 서는 이야기이며, 한국어 부제는 《태엽 근위병》입니다. 지금 개발하고 있습니다.',
      en: 'The child’s room is the map and one night is one stage. Nightmares come out of the door, the window, the wardrobe and from under the bed and head for the sleeping child; hold out until morning and you win. The hero, a worn toy guardsman, follows the rule that a guard never leaves his post: he stays on his shelf, and with a spring that no longer winds all the way he can only stop the nightmares that come within his range. So the heart of the game is placing fellow toys to drive the nightmares in front of him. It is the story of a guard who kept watch over an empty room after losing his owner, and who, on meeting a new child, stands guard again by his own choice rather than by order. Currently in development.',
    },
    thumb: '/img/windup-guard.jpg',
    cover: '/img/windup-guard.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '디펜스', en: 'Defense' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'off-route',
    index: '10',
    name: 'OFF ROUTE',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '물이 하늘로 흐르는 해양 도시에서 퇴근 직전의 시설 점검 직원이 고장 난 도시 설비를 타고 넘는 비전투 3D 액션 어드벤처.',
      en: 'A combat-free 3D action adventure in which a facility inspector, minutes from clocking out, climbs across malfunctioning city machinery in an ocean city where water flows up into the sky.',
    },
    description: {
      ko: '중력 제어로 바닷물이 수직 수로를 따라 흐르는 가까운 미래의 해양 도시. 퇴근 직전의 시설 점검 직원 린은 업무용 압축 공기 이동기 하나로 움직이기 시작한 교량과 부유 시설을 타고 넘으며 현장에 갇힌 동생 이안을 데리러 갑니다. 무기 대신 이동기, 적 대신 오작동하는 거대 설비가 있고, 설비는 부수는 대신 멈춰서 제자리로 돌려놓습니다. 한국어 부제는 《잔업》이며 지금 개발하고 있습니다.',
      en: 'A near-future ocean city where gravity control sends seawater up vertical canals. Lin, a facility inspector about to clock out, uses a single piece of work gear — a compressed-air recoil mover — to cross bridges and floating structures that have started to move, on the way to bring back a younger brother, Ian, who is stranded on site. There is a mover instead of a weapon and giant malfunctioning machinery instead of enemies; you stop the machines and set them back in place rather than destroy them. Currently in development.',
    },
    thumb: '/img/off-route.jpg',
    cover: '/img/off-route.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '3D 액션 어드벤처', en: '3D action adventure' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'sunken-garden',
    index: '09',
    name: 'Sunken Garden',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '한 달 뒤 물에 잠길 읍내에서 잊고 있던 비밀의 정원을 되살리는 짧은 내러티브 어드벤처.',
      en: 'A short narrative adventure about restoring a forgotten secret garden in a town that will be underwater in a month.',
    },
    description: {
      ko: '댐 건설로 한 달 뒤 물에 잠길 할머니의 읍내에 가람이 20년 만에 돌아옵니다. 어린 시절 방학 때 할머니를 따라가 본 뒤 잊어버린 집 뒤의 비밀의 정원을 찾아 되살리는 동안, 열일곱 살 여름에 끝난 첫사랑의 진실을 마주하게 됩니다. 한국어 제목은 《작은 정원》이며 지금 개발하고 있습니다.',
      en: 'Garam returns after twenty years to his grandmother’s riverside town, which a new dam will put underwater in a month. As he finds and restores the secret garden behind her house — visited on childhood holidays and since forgotten — he comes to face the truth of a first love that ended in the summer he was seventeen. Currently in development.',
    },
    thumb: '/img/sunken-garden.jpg',
    cover: '/img/sunken-garden.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '내러티브 어드벤처', en: 'Narrative adventure' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'where-monsters-live',
    index: '08',
    name: 'Where Monsters Live',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '방바닥 아래 숲에서 괴물 친구들의 마음을 달래며 내 마음을 알아 가는 이야기 모험.',
      en: 'A story adventure where a boy soothes the hearts of monster friends in a forest beneath his bedroom floor — and finds the same feelings in himself.',
    },
    description: {
      ko: '“아무도 내 마음을 몰라!” 하고 외친 날 밤, 소년은 방바닥 틈 아래로 이어진 숲에 들어섭니다. 그 숲에서는 말하지 못한 마음이 괴물들의 몸과 숲의 날씨로 드러납니다. 대화의 정답을 고르는 대신 괴물과 함께 놀고, 기다리고, 무언가를 만들며 마음을 나누는 게임으로 지금 개발하고 있습니다.',
      en: 'The night he shouts “Nobody understands me!”, a boy slips through a crack in his bedroom floor into a forest where unspoken feelings show up as the bodies of monsters and the weather itself. Instead of picking the right line of dialogue, you share feelings by playing, waiting and making things together with the monsters. Currently in development.',
    },
    thumb: '/img/where-monsters-live.jpg',
    cover: '/img/where-monsters-live.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '이야기 모험', en: 'Story adventure' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'unsheathed',
    index: '07',
    name: 'Unsheathed',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '시간 밖의 결투장에서 서로 다른 시대의 검객이 맞붙는 3D 검술 대전.',
      en: 'A 3D sword duel where swordsmen from different eras meet in an arena outside of time.',
    },
    description: {
      ko: '칼에 베여 죽기 직전의 순간, 검객들은 시간 밖의 결투장으로 불려 옵니다. 이기면 그 죽음을 되돌려 준다는 조건 아래 카타나를 쥔 사무라이와 레이피어를 든 유럽 검객이 마주 섭니다. 체력바 없이 거리와 타이밍을 읽어 몇 번의 정확한 일격으로 승부가 갈리는 게임으로 지금 개발하고 있습니다.',
      en: 'At the instant before a fatal blade lands, swordsmen are pulled into a duelling ground outside of time — win, and your death is undone. A samurai with a katana faces a European swordsman with a rapier. There are no health bars: you read distance and timing, and a few precise strikes decide the bout. Currently in development.',
    },
    thumb: '/img/unsheathed.jpg',
    cover: '/img/unsheathed.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '검술 대전', en: 'Sword duelling' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'divided-kingdoms',
    index: '06',
    name: 'The Divided Kingdoms',
    kind: 'Game',
    year: '2026',
    status: 'in-development',
    summary: {
      ko: '사이버펑크 정비공이 중세 판타지 세계의 분열된 네 왕국을 가로지르는 팀 액션 RPG.',
      en: 'A team action RPG in which a cyberpunk mechanic crosses four divided kingdoms in a medieval fantasy world.',
    },
    description: {
      ko: '사이버펑크 도시의 정비공 게일이 할머니의 유품에 이끌려 중세 판타지 세계에 떨어집니다. 오염된 고향의 코어 AI 를 고칠 열쇠를 잃어버린 게일은, 그 열쇠를 차지하려는 네 왕국을 가로지르며 저마다 무언가가 빠진 동료들과 함께 열쇠를 쫓습니다. 지금 개발하고 있습니다.',
      en: 'Gale, a mechanic from a cyberpunk city, is drawn by an heirloom from Gale’s grandmother into a medieval fantasy world. Having lost the key that could fix the corrupted core AI back home, Gale chases it across four kingdoms that each want it for themselves, joined by companions who are each missing something. Currently in development.',
    },
    thumb: '/img/divided-kingdoms.jpg',
    cover: '/img/divided-kingdoms.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '장르', en: 'Genre' },
        value: { ko: '팀 액션 RPG', en: 'Team action RPG' },
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [],
    presskit: false,
  },
  {
    slug: 'naias',
    index: '05',
    name: 'NAIAS',
    kind: 'Game',
    year: '2027.02',
    status: 'steam-upcoming',
    summary: {
      ko: '축제가 열린 강변 마을에서 물총 하나로 벌이는 카툰풍 물싸움 대회.',
      en: 'A cartoon water-gun tournament set in a festival-bound riverside village.',
    },
    description: {
      ko: '휴가차 찾은 강변 마을 아쿠나에서 축제 첫날 폰이라는 소녀에게 물벼락을 맞고, 그날 밤부터 싸구려 장난감 물총 속 물의 정령이 말을 걸어옵니다. 상대를 먼저 세 번 적시면 라운드를 가져가고, 물통이 바닥나기 전에 물드럼에서 채워야 합니다. 지금은 첫 챕터인 아쿠나 마을 편을 데모로 itch.io 에 공개해 두었습니다.',
      en: 'On holiday in the riverside village of Aquna, you get ambushed with water by a girl named Fon on the first day of the festival — and by nightfall, a water spirit is talking to you from inside your cheap toy water gun. First to three splashes takes the round, and you refill at the water drums before your tank runs dry. The first chapter, the Aquna Village slice, is out as a demo on itch.io.',
    },
    thumb: '/img/naias.jpg',
    cover: '/img/naias.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '플랫폼', en: 'Platform' },
        value: 'Windows',
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      { label: { ko: '공개', en: 'Launched' }, value: { ko: '2026.10 (데모)', en: '2026.10 (demo)' } },
      { label: { ko: '출시 예정', en: 'Release' }, value: { ko: '2027.02 (스팀)', en: '2027.02 (Steam)' } },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [
      {
        label: { ko: 'Steam 에서 찜하기', en: 'Wishlist on Steam' },
        href: 'https://store.steampowered.com/app/5870550/',
      },
      {
        label: { ko: 'itch.io 에서 보기', en: 'View on itch.io' },
        href: 'https://diffth.itch.io/naias',
      },
    ],
    presskit: false,
  },
  {
    slug: 'wind-courier',
    index: '04',
    name: 'Wind Courier',
    kind: 'Game',
    year: '2027.01',
    status: 'steam-upcoming',
    summary: {
      ko: '1920년대 유럽 시골을 닮은 수채화 세계를 나는 우편 비행 어드벤처.',
      en: 'A peaceful flying adventure through a watercolour world inspired by 1920s rural Europe.',
    },
    description: {
      ko: '젊은 우편 비행사 리브가 되어 노란 복엽기를 몰고 외딴 마을 사이로 편지를 나릅니다. 바람의 흐름을 읽으며 항로를 잡고, 배달을 이어 가는 동안 마을 사람들의 이야기를 하나씩 알게 됩니다. 지금은 플레이할 수 있는 데모를 itch.io 에 공개해 두었습니다.',
      en: 'You play Liv, a young courier flying a yellow biplane to carry mail between remote villages. You read the wind to plot your route, and each delivery uncovers a little more of the villagers’ stories. A playable demo is out on itch.io.',
    },
    thumb: '/img/wind-courier.jpg',
    cover: '/img/wind-courier.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '플랫폼', en: 'Platform' },
        value: 'Windows',
      },
      {
        label: { ko: '게임엔진', en: 'Game engine' },
        value: 'Unreal Engine',
      },
      { label: { ko: '공개', en: 'Launched' }, value: { ko: '2026.09 (데모)', en: '2026.09 (demo)' } },
      { label: { ko: '출시 예정', en: 'Release' }, value: { ko: '2027.01 (스팀)', en: '2027.01 (Steam)' } },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [
      {
        label: { ko: 'Steam 에서 찜하기', en: 'Wishlist on Steam' },
        href: 'https://store.steampowered.com/app/5716890/',
      },
      {
        label: { ko: 'itch.io 에서 보기', en: 'View on itch.io' },
        href: 'https://diffth.itch.io/wind-courier',
      },
    ],
    presskit: false,
  },
  {
    slug: 'zoomin',
    index: '03',
    name: 'zoomin',
    kind: 'Web Service',
    year: '2026',
    status: 'released',
    summary: {
      ko: '셀카를 여권·증명사진 규격으로 바꿔 주는 AI 변환기.',
      en: 'An AI converter that turns a selfie into a passport or ID photo that meets the official spec.',
    },
    description: {
      ko: '평범한 인물 사진을 올리면 Gemini 가 배경을 지우고 얼굴 위치와 여백까지 규격에 맞춰 잘라 줍니다. 여권, 주민등록증, 운전면허증 등 용도별 규격을 미리 담아 두어 어디에 쓸지만 고르면 몇 초 만에 끝납니다. 한국어, 영어, 일본어를 지원합니다.',
      en: 'Upload an ordinary photo of a person and Gemini strips the background, then crops the face position and margins to the required spec. Passport, national ID, driver’s licence and more are preloaded, so you only pick what it is for and it finishes in seconds. Available in Korean, English and Japanese.',
    },
    thumb: '/img/zoomin.jpg',
    cover: '/img/zoomin.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '플랫폼', en: 'Platform' },
        value: { ko: '웹', en: 'Web' },
      },
      {
        label: { ko: '스택', en: 'Stack' },
        value: 'React, Tailwind CSS, Gemini API, Cloudflare Pages',
      },
      { label: { ko: '공개', en: 'Launched' }, value: '2026.07' },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [
      {
        label: { ko: '바로 사용하기', en: 'Open the app' },
        href: 'https://zoomin-61h.pages.dev/ko',
      },
    ],
    presskit: false,
  },
  {
    slug: 'aura-fashion',
    index: '02',
    name: 'AURA FASHION',
    kind: 'Web Service',
    year: '2026',
    status: 'released',
    summary: {
      ko: 'AI 가 체형과 무드를 읽어 옷을 골라 주는 퍼스널 스타일링 서비스.',
      en: 'A personal styling service where AI reads your silhouette and mood, then picks the clothes.',
    },
    description: {
      ko: '키와 몸무게, 전신 사진을 받아 실루엣을 분석하고 체형에 맞는 옷과 사이즈만 추려 쇼핑몰까지 연결합니다. 가상 옷장과 트렌드 피드를 함께 두어 한 번의 분석이 계속 쌓이도록 만들었습니다. 업로드한 사진은 분석 직후 지웁니다.',
      en: 'It takes your height, weight, and a full-body photo, analyses the silhouette, narrows the results down to clothes and sizes that actually fit, and hands you off to the shop. A virtual wardrobe and a trend feed sit alongside it, so one analysis keeps compounding. Uploaded photos are deleted as soon as the analysis is done.',
    },
    thumb: '/img/aura-fashion.jpg',
    cover: '/img/aura-fashion.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '플랫폼', en: 'Platform' },
        value: { ko: '웹', en: 'Web' },
      },
      {
        label: { ko: '스택', en: 'Stack' },
        value: 'React, Tailwind CSS, Supabase, Cloudflare Pages',
      },
      { label: { ko: '공개', en: 'Launched' }, value: '2026.07' },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [
      {
        label: { ko: '바로 사용하기', en: 'Open the app' },
        href: 'https://05-aipersonalstylist.pages.dev/',
      },
    ],
    presskit: false,
  },
  {
    slug: 'lawful',
    index: '01',
    name: '오세영 변호사 웹사이트',
    kind: 'Website',
    year: '2026',
    status: 'released',
    summary: {
      ko: '형사 사건을 다루는 법무법인의 브랜드 사이트.',
      en: 'A brand site for a criminal defence law firm.',
    },
    description: {
      ko: '상담이 급한 사람이 변호사의 경력과 전문 분야를 한 화면에서 확인하고 바로 연락까지 이어지도록 동선을 짧게 잡았습니다. 프레임워크 없이 정적 페이지로 만들어 첫 화면이 빠르게 뜨고, 유지비도 거의 들지 않습니다.',
      en: 'Someone who needs a lawyer in a hurry can see the record and the specialities on one screen and reach out from there — the path is kept short. Built as static pages with no framework, so the first screen arrives fast and running costs stay near zero.',
    },
    thumb: '/img/lawful.jpg',
    cover: '/img/lawful.jpg',
    shots: [],
    spec: [
      {
        label: { ko: '플랫폼', en: 'Platform' },
        value: { ko: '웹', en: 'Web' },
      },
      {
        label: { ko: '스택', en: 'Stack' },
        value: 'HTML, CSS, JavaScript, Cloudflare',
      },
      { label: { ko: '공개', en: 'Launched' }, value: '2026.08' },
      {
        label: { ko: '역할', en: 'Role' },
        value: { ko: '기획, 디자인, 개발', en: 'Planning, design, development' },
      },
    ],
    stores: [
      {
        label: { ko: '사이트 보기', en: 'Visit the site' },
        href: 'https://www.lawful.co.kr',
      },
    ],
    presskit: false,
  },
]

export const statusLabel = {
  released: { ko: '출시', en: 'Released' },
  'in-development': { ko: '개발 중', en: 'In development' },
  demo: { ko: '데모 공개중', en: 'Demo live' },
  'steam-upcoming': { ko: '스팀 출시 예정', en: 'Coming to Steam' },
  archived: { ko: '보관', en: 'Archived' },
}

export const getProduct = (slug) => products.find((p) => p.slug === slug)
