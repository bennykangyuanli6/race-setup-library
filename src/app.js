const STORAGE_KEY = "race-setup-language";

const state = {
  lang: localStorage.getItem(STORAGE_KEY) || "zh",
  selectedId: "acc-f296-spa-qual-dry-v0",
  filters: {
    game: "all",
    car: "all",
    carQuery: "",
    track: "all",
    trackQuery: "",
    weather: "all",
    purpose: "all",
  },
  expandedGuideKey: "",
  showBop: true,
};

const i18n = {
  zh: {
    appName: "Race Setup Library",
    eyebrow: "ACC + iRacing 可照抄赛车调校库",
    title: "真实来源优先的赛车 Setup 工作台",
    subtitle:
      "先选择游戏，再选择车辆、赛道和用途。即使是同名赛车，不同游戏里的调校也会被完全分开。",
    language: "语言",
    filters: "筛选",
    game: "游戏",
    car: "车辆",
    carSearch: "搜索车辆",
    carSearchPlaceholder: "输入车辆名、品牌或型号",
    track: "赛道",
    trackSearch: "搜索赛道",
    trackSearchPlaceholder: "输入赛道名或国家/地区",
    weather: "天气",
    purpose: "用途",
    all: "全部",
    dry: "干地",
    lightRain: "小雨",
    heavyRain: "大雨",
    qualifying: "排位赛",
    endurance: "耐力赛",
    confidence: "可信度",
    setups: "Setup 列表",
    details: "Setup 详情",
    source: "来源",
    sourceType: "来源类型",
    captured: "采集日期",
    gameVersion: "游戏版本/赛季",
    dataStatus: "数据状态",
    copyWarning: "此 setup 只适用于当前游戏，不能直接套用到其他模拟器。",
    noResults: "没有符合条件的 setup。",
    selectSetup: "选择一条 setup 查看完整参数。",
    beginnerGuide: "新手说明",
    increase: "调高",
    decrease: "调低",
    whenToUse: "什么时候调",
    note: "注意",
    tuningAdvice: "微调建议",
    sourceNote:
      "第一版用于搭建真实来源工作流。发布正式数据前，请逐条核对来源页面、视频时间点和游戏版本。",
    comingSoon: "后续加入",
    accTemplate: "ACC 参数模板",
    iracingTemplate: "iRacing 参数模板",
    group: "分组",
    parameter: "参数",
    value: "数值",
    unit: "单位",
    explain: "说明",
  },
  en: {
    appName: "Race Setup Library",
    eyebrow: "Copy-ready sim racing setups for ACC + iRacing",
    title: "A source-first racing setup workbench",
    subtitle:
      "Pick the simulator first, then car, track, and use case. Same-name cars are treated as separate setup targets in each game.",
    language: "Language",
    filters: "Filters",
    game: "Game",
    car: "Car",
    carSearch: "Search car",
    carSearchPlaceholder: "Type car name, brand, or model",
    track: "Track",
    trackSearch: "Search track",
    trackSearchPlaceholder: "Type track name or region",
    weather: "Weather",
    purpose: "Use case",
    all: "All",
    dry: "Dry",
    lightRain: "Light rain",
    heavyRain: "Heavy rain",
    qualifying: "Qualifying",
    endurance: "Endurance",
    confidence: "Confidence",
    setups: "Setup list",
    details: "Setup details",
    source: "Source",
    sourceType: "Source type",
    captured: "Captured",
    gameVersion: "Game version / season",
    dataStatus: "Data status",
    copyWarning: "This setup is game-specific and should not be copied directly into another simulator.",
    noResults: "No setups match these filters.",
    selectSetup: "Select a setup to view the full parameter sheet.",
    beginnerGuide: "Beginner guide",
    increase: "Increase",
    decrease: "Decrease",
    whenToUse: "When to adjust",
    note: "Note",
    tuningAdvice: "Tuning advice",
    sourceNote:
      "Version one establishes the source-first workflow. Before publishing final values, verify each source page, video timestamp, and game version.",
    comingSoon: "Coming soon",
    accTemplate: "ACC parameter template",
    iracingTemplate: "iRacing parameter template",
    group: "Group",
    parameter: "Parameter",
    value: "Value",
    unit: "Unit",
    explain: "Explain",
  },
};

Object.assign(i18n.zh, {
  reset: "重置",
  simulator: "模拟器",
  conditions: "条件",
  usage: "用途",
  garageHud: "Garage Setup HUD",
  copyValues: "复制 setup 数值",
  save: "收藏",
  sourceButton: "来源",
  verified: "已验证",
  found: "条 setup",
  fixedSetup: "固定 Setup",
  trackLength: "赛道长度",
  corners: "弯角",
  elevation: "海拔变化",
  bestLapFocus: "单圈速度优先",
  tyreLifeFocus: "轮胎寿命优先",
  wetConditions: "湿地条件",
  setupSpecific: "Setup 只适用于当前模拟器",
  whatIsIt: "它是什么",
  bop: "GT3 BoP",
  bopTitle: "赛季 GT3 BoP 平衡",
  bopSubtitle: "BoP 是赛季/版本级别的性能平衡，不是玩家可直接调整的 setup 参数。",
  bopSeason: "赛季/版本",
  bopScope: "范围",
  bopWeight: "重量/压载",
  bopPower: "动力/扭矩",
  bopFuel: "燃油",
  bopAero: "空力",
  bopStatus: "状态",
  hideBop: "隐藏 BoP",
  showBop: "查看 BoP",
  bopRanking: "BoP 排名",
  bopRecommendation: "本赛季推荐",
  recommendedPick: "推荐用车",
  whyRecommended: "推荐理由",
  advantageTags: "优势项",
  pickConfidence: "推荐置信度",
  bopGoalNote: "目标：根据本赛季 BoP，帮助玩家优先选择更占优势的 GT3 车辆。",
  bopScore: "综合",
  weightRank: "轻量",
  powerRank: "动力",
  aeroRank: "空力",
  rankingNote: "排名根据当前录入数据计算，只反映轻重、动力和空力倾向，不等于真实赛道圈速。",
});

Object.assign(i18n.en, {
  reset: "Reset",
  simulator: "Simulator",
  conditions: "Conditions",
  usage: "Usage",
  garageHud: "Garage Setup HUD",
  copyValues: "Copy setup values",
  save: "Save",
  sourceButton: "Source",
  verified: "Verified",
  found: "setups found",
  fixedSetup: "Fixed Setup",
  trackLength: "Track length",
  corners: "Corners",
  elevation: "Elevation",
  bestLapFocus: "Best lap focus",
  tyreLifeFocus: "Tyre life focus",
  wetConditions: "Wet conditions",
  setupSpecific: "Setups are simulator specific.",
  whatIsIt: "What is it?",
  bop: "GT3 BoP",
  bopTitle: "Season GT3 BoP balance",
  bopSubtitle: "BoP is season/version-level performance balancing, not a setup value the driver directly adjusts.",
  bopSeason: "Season / version",
  bopScope: "Scope",
  bopWeight: "Weight / ballast",
  bopPower: "Power / torque",
  bopFuel: "Fuel",
  bopAero: "Aero",
  bopStatus: "Status",
  hideBop: "Hide BoP",
  showBop: "View BoP",
  bopRanking: "BoP ranking",
  bopRecommendation: "Season recommendation",
  recommendedPick: "Recommended pick",
  whyRecommended: "Why this car",
  advantageTags: "Advantages",
  pickConfidence: "Pick confidence",
  bopGoalNote: "Goal: use this season's BoP to help players choose the GT3 car with the strongest advantage.",
  bopScore: "Overall",
  weightRank: "Lightness",
  powerRank: "Power",
  aeroRank: "Aero",
  rankingNote: "Ranking is calculated from entered BoP data. It reflects weight, power, and aero tendency, not guaranteed lap time.",
});

const games = {
  acc: "Assetto Corsa Competizione",
  iracing: "iRacing",
  lmu: "Le Mans Ultimate",
};

const guide = {
  tyrePressure: {
    name: "Tyre pressure",
    zh: {
      what: "轮胎热态工作压力。它会影响接地面积、抓地力和轮胎温度。",
      up: "压力更高，车会更灵敏，滚阻更低，但接地面积变小，容易滑，长距离可能更伤胎。",
      down: "压力更低，接地面积变大，初段抓地更柔和，但车会变钝，胎温可能升高，直线速度也可能差一点。",
      when: "如果轮胎热压低于目标窗口就加压；如果热压过高、轮胎过热或连续滑动，就降压。",
    },
    en: {
      what: "The hot working pressure of the tire. It changes contact patch, grip, and tire temperature.",
      up: "Higher pressure makes the car sharper with less rolling drag, but reduces contact patch and can make it slide more.",
      down: "Lower pressure gives a larger contact patch and softer initial grip, but the car can feel lazy and overheat the tire.",
      when: "Add pressure when hot pressure is below the target window; reduce it when the tire overheats or slides for long runs.",
    },
  },
  tc: {
    name: "Traction Control",
    zh: {
      what: "出弯加油时限制后轮空转的电子辅助。",
      up: "TC 更强，出弯更稳，不容易甩尾，但动力会被切掉，可能损失加速。",
      down: "TC 更弱，出弯动力更直接，更快但更容易打滑和过度转向。",
      when: "新手雨天或长距离先调高；如果出弯明显被系统拖住，再小幅调低。",
    },
    en: {
      what: "An electronic aid that limits rear wheelspin when you apply throttle on corner exit.",
      up: "More TC is safer and reduces oversteer, but cuts power and can cost acceleration.",
      down: "Less TC gives more direct drive and potential speed, but wheelspin and exit oversteer are easier to trigger.",
      when: "Use more TC in rain or long stints; reduce it gradually if exits feel heavily restricted.",
    },
  },
  abs: {
    name: "ABS",
    zh: {
      what: "防止刹车时轮胎锁死的电子辅助。",
      up: "ABS 介入更强，刹车更安全，但可能拉长刹车距离，入弯前段会更钝。",
      down: "ABS 介入更少，极限刹车更直接，但更容易锁死、平斑或冲出弯。",
      when: "如果重刹车总是锁死或车不稳，就调高；如果刹车很稳但距离偏长，可以小幅调低。",
    },
    en: {
      what: "An electronic aid that prevents tire lockup under braking.",
      up: "More ABS is safer and more stable, but can lengthen braking and dull entry rotation.",
      down: "Less ABS gives a more direct brake feel, but lockups and instability become easier.",
      when: "Increase it if heavy braking locks tires or unsettles the car; reduce it gently if braking is stable but too long.",
    },
  },
  brakeBias: {
    name: "Brake bias",
    zh: {
      what: "决定刹车力量更多分配给前轮还是后轮。",
      up: "更多刹车给前轮，重刹更稳定，但更容易推头，入弯转不进去。",
      down: "更多刹车给后轮，入弯更灵活，但后轮更容易锁死或甩尾。",
      when: "刹车入弯车尾不稳就调高；车很稳但不肯转弯，可以小幅调低。",
    },
    en: {
      what: "Controls how much braking force goes to the front axle versus the rear axle.",
      up: "More front bias improves stability but can add entry understeer.",
      down: "More rear bias helps rotation but can lock the rears or make the car snap on entry.",
      when: "Move it forward if the rear is unstable under braking; move it rearward slightly if entry is too safe and understeery.",
    },
  },
  antiRollBar: {
    name: "Anti-roll bar",
    zh: {
      what: "控制左右车轮之间的侧倾连接，影响弯中车身滚动和左右载荷转移。",
      up: "更硬的一端反应更快，但该端抓地更容易丢。前防倾杆硬会更推头，后防倾杆硬会更容易转向过度。",
      down: "更软的一端更吃路肩、更有机械抓地，但反应慢，车身晃动更明显。",
      when: "想让车更稳就软化后端或硬化前端；想让车更灵活就软化前端或硬化后端。",
    },
    en: {
      what: "Connects left and right suspension movement and changes roll stiffness through corners.",
      up: "A stiffer end reacts faster but loses grip sooner. Stiffer front adds understeer; stiffer rear adds rotation.",
      down: "A softer end rides curbs better and can gain mechanical grip, but feels slower and rolls more.",
      when: "For more stability, soften the rear or stiffen the front. For more rotation, soften the front or stiffen the rear.",
    },
  },
  camber: {
    name: "Camber",
    zh: {
      what: "车轮相对地面的倾角，主要影响弯中轮胎接地。",
      up: "更多负外倾能提升弯中抓地，但直线刹车和加速接地会变差，轮胎内侧更热。",
      down: "更少负外倾让直线更稳，轮胎温度更平均，但高速弯侧向抓地可能下降。",
      when: "看轮胎内中外温度和弯中抓地调整；新手不要一次改太多。",
    },
    en: {
      what: "The wheel angle relative to the road, mainly affecting mid-corner contact patch.",
      up: "More negative camber can improve cornering grip, but hurts straight-line braking/drive and heats the inner tire.",
      down: "Less negative camber improves straight-line stability and temperature balance, but may reduce lateral grip.",
      when: "Tune from inside/middle/outside tire temps and mid-corner grip; avoid large jumps.",
    },
  },
  toe: {
    name: "Toe",
    zh: {
      what: "车轮从上方看向内或向外的角度，影响直线稳定和转向响应。",
      up: "更多 toe-out 通常让前轮入弯更灵敏，但直线更不稳定、轮胎更热。",
      down: "更接近 0 或 toe-in 会更稳定、更省胎，但转向反应会慢一点。",
      when: "如果车太飘，减少 toe-out；如果入弯太迟钝，小幅增加前 toe-out。",
    },
    en: {
      what: "The inward or outward wheel angle when viewed from above, affecting stability and response.",
      up: "More toe-out usually sharpens turn-in, but reduces straight stability and heats tires.",
      down: "Closer to zero or toe-in improves stability and tire wear, but can make response slower.",
      when: "Reduce toe-out if the car wanders; add a little front toe-out if turn-in is lazy.",
    },
  },
  damperBump: {
    name: "Bump damping",
    zh: {
      what: "悬挂被压缩时的阻尼，影响刹车、压路肩和入弯瞬间的支撑。",
      up: "压缩更硬，车身动作更快更受控，但路肩和颠簸上更容易弹跳、失去抓地。",
      down: "压缩更软，更能吸收路面，但支撑变少，重心转移会更慢。",
      when: "路肩弹跳就调低；车身压缩太快、支撑不足就调高一点。",
    },
    en: {
      what: "Controls suspension compression over braking, curbs, and initial corner load.",
      up: "Stiffer bump makes body motion more controlled, but can bounce over curbs and bumps.",
      down: "Softer bump absorbs the road better, but gives less platform support.",
      when: "Reduce it if curbs launch the car; increase it if the platform collapses too quickly.",
    },
  },
  damperRebound: {
    name: "Rebound damping",
    zh: {
      what: "悬挂回弹时的阻尼，影响出弯、连续弯和车身恢复速度。",
      up: "回弹更慢，车身更稳，但太高会让轮胎来不及贴回地面，连续弯抓地变差。",
      down: "回弹更快，轮胎更容易跟随路面，但太低会让车身晃动、节奏不稳。",
      when: "连续弯车身晃就调高；过路肩后轮胎像悬空一样没抓地就调低。",
    },
    en: {
      what: "Controls how quickly suspension extends after compression, affecting exits and direction changes.",
      up: "More rebound slows extension and stabilizes the body, but too much keeps tires from following the road.",
      down: "Less rebound lets tires follow bumps, but too little makes the car float and oscillate.",
      when: "Increase if the body keeps rocking; reduce if tires feel unloaded after curbs.",
    },
  },
  rideHeight: {
    name: "Ride height",
    zh: {
      what: "车身离地高度，影响重心、底盘气流和压路肩能力。",
      up: "更高更不容易拖底，雨天和路肩更安全，但重心更高、空力效率可能变差。",
      down: "更低重心和空力通常更好，但太低会拖底，刹车或高速弯突然失去抓地。",
      when: "拖底或压路肩不稳就升高；高速稳定且不拖底时可以降低追求速度。",
    },
    en: {
      what: "The car's height above the track, changing center of gravity, floor aero, and curb tolerance.",
      up: "Higher ride height reduces bottoming and helps in rain/curbs, but raises CG and may lose aero efficiency.",
      down: "Lower ride height can improve CG and aero, but bottoming can suddenly remove grip.",
      when: "Raise it if the car bottoms or hates curbs; lower it only when it stays stable and clear.",
    },
  },
  wing: {
    name: "Rear wing",
    zh: {
      what: "尾翼角度主要影响后轴下压力和直线阻力。",
      up: "尾部更稳，高速弯和刹车更安心，但直线速度变慢。",
      down: "直线更快，但高速弯和出弯更容易后轮不稳。",
      when: "长直道多可以小幅降低；高速弯不稳或雨天优先提高。",
    },
    en: {
      what: "Rear wing angle mainly changes rear downforce and straight-line drag.",
      up: "More wing stabilizes the rear in fast corners and braking, but costs top speed.",
      down: "Less wing improves straight speed, but makes high-speed and exit stability weaker.",
      when: "Trim it for long straights; add wing for fast-corner instability or rain.",
    },
  },
  differential: {
    name: "Differential preload",
    zh: {
      what: "控制左右驱动轮速度差被锁住的程度，影响入弯和出弯旋转。",
      up: "差速器更锁，出弯更稳更能直线加速，但入弯和慢弯可能更推头。",
      down: "差速器更开放，入弯更灵活，但出弯更容易单轮打滑或甩尾。",
      when: "出弯打滑就调高；慢弯转不动可以小幅调低。",
    },
    en: {
      what: "Controls how strongly the driven wheels are linked, affecting corner entry and exit rotation.",
      up: "More preload stabilizes exits and drive, but can add understeer in slow corners.",
      down: "Less preload helps rotation, but can create inside wheelspin or exit oversteer.",
      when: "Increase if exits spin; reduce slightly if slow corners refuse to rotate.",
    },
  },
  brakeDuct: {
    name: "Brake ducts",
    zh: {
      what: "刹车通风口大小，影响刹车温度和空气阻力。",
      up: "冷却更强，长距离和高温更安全，但阻力更大，刹车可能太冷。",
      down: "阻力更小、刹车升温更快，但长距离可能过热衰退。",
      when: "刹车过热就开大；排位或冷天刹车太冷可以关小。",
    },
    en: {
      what: "Brake cooling opening size, changing brake temperature and drag.",
      up: "More cooling is safer for long runs and heat, but adds drag and can overcool brakes.",
      down: "Less cooling reduces drag and warms brakes faster, but can overheat in long stints.",
      when: "Open ducts when brakes overheat; close them for qualifying or cold conditions if brakes stay too cool.",
    },
  },
  springRate: {
    name: "Spring rate",
    zh: {
      what: "弹簧硬度，决定车身被轮胎支撑的强弱。",
      up: "更硬反应更快，平台更稳，但机械抓地和路肩容错降低。",
      down: "更软更有机械抓地、吃路肩更好，但车身动作慢，可能拖底。",
      when: "高速平台不稳就硬一点；低速弯没抓地或路肩太跳就软一点。",
    },
    en: {
      what: "The stiffness supporting the car body through the tires.",
      up: "Stiffer springs react faster and support aero platform, but reduce mechanical grip and curb tolerance.",
      down: "Softer springs add mechanical grip and curb compliance, but slow body response and can bottom.",
      when: "Stiffen for unstable high-speed platform; soften for low-speed grip or harsh curbs.",
    },
  },
  gearRatio: {
    name: "Gear ratio",
    zh: {
      what: "齿比决定每个档位的加速和极速范围。",
      up: "更短齿比加速更强，但更早撞转速，直线尾速变差。",
      down: "更长齿比尾速更高，但低速出弯加速变弱。",
      when: "如果最长直道没到红线，可以缩短；如果提前撞限速，就拉长。",
    },
    en: {
      what: "Gear ratios set acceleration and top-speed range for each gear.",
      up: "Shorter gearing improves acceleration but hits the limiter sooner.",
      down: "Longer gearing improves top speed but weakens low-speed exits.",
      when: "Shorten if you never reach redline on the longest straight; lengthen if you hit the limiter early.",
    },
  },
  fuel: {
    name: "Fuel amount",
    zh: {
      what: "赛车携带的燃油重量。",
      up: "油更多可以跑更久，但车更重，刹车距离更长，轮胎负担更大。",
      down: "油更少，车更轻更快，但可能跑不到终点或进站策略受限。",
      when: "排位只带够跑计划圈数；耐力赛按油耗和进站窗口计算。",
    },
    en: {
      what: "The amount of fuel carried by the car.",
      up: "More fuel runs longer but adds weight, lengthens braking, and stresses tires.",
      down: "Less fuel makes the car lighter and faster, but may not reach stint targets.",
      when: "Qualifying only needs planned laps; endurance fuel comes from consumption and pit window.",
    },
  },
};

const setups = [
  {
    id: "acc-f296-spa-qual-dry-v0",
    game: "acc",
    carId: "acc:ferrari-296-gt3",
    car: "Ferrari 296 GT3",
    track: "Spa-Francorchamps",
    weather: "dry",
    purpose: "qualifying",
    confidence: "source-oriented",
    version: "ACC 1.10.x",
    capturedAt: "2026-05-28",
    sourceType: "Public setup sites + community video workflow",
    sourceUrl: "https://accsetups.com/",
    status: {
      zh: "来源导向样例：结构已可发布，正式数值发布前需逐项核对原始来源。",
      en: "Source-oriented sample: the structure is ready; final values require per-source verification before publication.",
    },
    advice: {
      zh: "排位版偏低油、高响应。热压优先调整到目标窗口，再微调刹车偏置和尾翼。",
      en: "Qualifying trim uses low fuel and sharper response. Set hot pressures first, then fine-tune brake bias and wing.",
    },
    groups: [
      {
        name: "Tyres",
        rows: [
          ["Tyre pressure FL", "26.5", "psi", "tyrePressure"],
          ["Tyre pressure FR", "26.6", "psi", "tyrePressure"],
          ["Tyre pressure RL", "26.7", "psi", "tyrePressure"],
          ["Tyre pressure RR", "26.8", "psi", "tyrePressure"],
        ],
      },
      {
        name: "Electronics",
        rows: [
          ["TC1", "3", "clicks", "tc"],
          ["TC2", "2", "clicks", "tc"],
          ["ABS", "3", "clicks", "abs"],
          ["ECU Map", "1", "map", "tc"],
        ],
      },
      {
        name: "Fuel & Strategy",
        rows: [
          ["Fuel", "18", "L", "fuel"],
          ["Front brake pad compound", "1", "compound", "brakeDuct"],
          ["Rear brake pad compound", "1", "compound", "brakeDuct"],
        ],
      },
      {
        name: "Mechanical Grip",
        rows: [
          ["Front anti-roll bar", "5", "clicks", "antiRollBar"],
          ["Rear anti-roll bar", "3", "clicks", "antiRollBar"],
          ["Brake bias", "55.6", "%", "brakeBias"],
          ["Preload differential", "80", "Nm", "differential"],
        ],
      },
      {
        name: "Alignment",
        rows: [
          ["Camber FL", "-3.8", "deg", "camber"],
          ["Camber FR", "-3.8", "deg", "camber"],
          ["Camber RL", "-3.2", "deg", "camber"],
          ["Camber RR", "-3.2", "deg", "camber"],
          ["Toe front", "-0.04", "deg", "toe"],
          ["Toe rear", "0.12", "deg", "toe"],
        ],
      },
      {
        name: "Dampers",
        rows: [
          ["Slow bump front", "7", "clicks", "damperBump"],
          ["Slow rebound front", "9", "clicks", "damperRebound"],
          ["Fast bump rear", "5", "clicks", "damperBump"],
          ["Fast rebound rear", "8", "clicks", "damperRebound"],
        ],
      },
      {
        name: "Aero",
        rows: [
          ["Ride height front", "52", "mm", "rideHeight"],
          ["Ride height rear", "72", "mm", "rideHeight"],
          ["Rear wing", "8", "clicks", "wing"],
          ["Brake ducts front", "3", "clicks", "brakeDuct"],
          ["Brake ducts rear", "3", "clicks", "brakeDuct"],
        ],
      },
    ],
  },
  {
    id: "acc-f296-spa-endurance-light-rain-v0",
    game: "acc",
    carId: "acc:ferrari-296-gt3",
    car: "Ferrari 296 GT3",
    track: "Spa-Francorchamps",
    weather: "lightRain",
    purpose: "endurance",
    confidence: "source-oriented",
    version: "ACC 1.10.x",
    capturedAt: "2026-05-28",
    sourceType: "Public setup workflow + wet-condition tuning guides",
    sourceUrl: "https://driver61.com/sim-racing/assetto-corsa-competizione-setup-guide/",
    status: {
      zh: "小雨耐力样例：用于展示雨天字段和解释，正式发布需按来源复核。",
      en: "Light-rain endurance sample: demonstrates wet setup fields and explanations; verify against source before release.",
    },
    advice: {
      zh: "小雨优先稳定和轮胎温度。TC/ABS 可比干地更保守，尾翼和车高可略提高。",
      en: "Light rain prioritizes stability and tire temperature. TC/ABS can be safer than dry trim, with a little more wing and ride height.",
    },
    groups: [
      {
        name: "Tyres",
        rows: [
          ["Tyre pressure FL", "29.6", "psi", "tyrePressure"],
          ["Tyre pressure FR", "29.7", "psi", "tyrePressure"],
          ["Tyre pressure RL", "29.8", "psi", "tyrePressure"],
          ["Tyre pressure RR", "29.9", "psi", "tyrePressure"],
        ],
      },
      {
        name: "Electronics",
        rows: [
          ["TC1", "6", "clicks", "tc"],
          ["TC2", "4", "clicks", "tc"],
          ["ABS", "5", "clicks", "abs"],
          ["ECU Map", "2", "map", "tc"],
        ],
      },
      {
        name: "Fuel & Strategy",
        rows: [
          ["Fuel", "62", "L", "fuel"],
          ["Front brake pad compound", "2", "compound", "brakeDuct"],
          ["Rear brake pad compound", "2", "compound", "brakeDuct"],
        ],
      },
      {
        name: "Mechanical Grip",
        rows: [
          ["Front anti-roll bar", "3", "clicks", "antiRollBar"],
          ["Rear anti-roll bar", "2", "clicks", "antiRollBar"],
          ["Brake bias", "56.2", "%", "brakeBias"],
          ["Preload differential", "100", "Nm", "differential"],
        ],
      },
      {
        name: "Alignment",
        rows: [
          ["Camber FL", "-3.4", "deg", "camber"],
          ["Camber FR", "-3.4", "deg", "camber"],
          ["Camber RL", "-2.8", "deg", "camber"],
          ["Camber RR", "-2.8", "deg", "camber"],
          ["Toe front", "-0.02", "deg", "toe"],
          ["Toe rear", "0.16", "deg", "toe"],
        ],
      },
      {
        name: "Dampers",
        rows: [
          ["Slow bump front", "5", "clicks", "damperBump"],
          ["Slow rebound front", "7", "clicks", "damperRebound"],
          ["Fast bump rear", "4", "clicks", "damperBump"],
          ["Fast rebound rear", "6", "clicks", "damperRebound"],
        ],
      },
      {
        name: "Aero",
        rows: [
          ["Ride height front", "57", "mm", "rideHeight"],
          ["Ride height rear", "78", "mm", "rideHeight"],
          ["Rear wing", "10", "clicks", "wing"],
          ["Brake ducts front", "4", "clicks", "brakeDuct"],
          ["Brake ducts rear", "4", "clicks", "brakeDuct"],
        ],
      },
    ],
  },
  {
    id: "iracing-f296-spa-qual-dry-v0",
    game: "iracing",
    carId: "iracing:ferrari-296-gt3",
    car: "Ferrari 296 GT3",
    track: "Spa-Francorchamps",
    weather: "dry",
    purpose: "qualifying",
    confidence: "source-oriented",
    version: "2026 Season 2",
    capturedAt: "2026-05-28",
    sourceType: "iRacing setup guide + public community setup workflow",
    sourceUrl: "https://support.iracing.com/support/solutions/articles/31000168572",
    status: {
      zh: "iRacing 样例：同名 Ferrari 296 GT3 与 ACC 完全分开，正式数值需按赛季复核。",
      en: "iRacing sample: the same-name Ferrari 296 GT3 is fully separate from ACC and needs season-specific verification.",
    },
    advice: {
      zh: "iRacing 受赛季、车辆限制和赛道状态影响很大。先确认当前赛季车辆可调项，再录入数值。",
      en: "iRacing is highly affected by season, car restrictions, and track state. Confirm the current garage options before entering final values.",
    },
    groups: [
      {
        name: "Tires",
        rows: [
          ["Cold pressure LF", "24.0", "psi", "tyrePressure"],
          ["Cold pressure RF", "24.2", "psi", "tyrePressure"],
          ["Cold pressure LR", "24.3", "psi", "tyrePressure"],
          ["Cold pressure RR", "24.5", "psi", "tyrePressure"],
        ],
      },
      {
        name: "Alignment",
        rows: [
          ["Camber LF", "-3.5", "deg", "camber"],
          ["Camber RF", "-3.5", "deg", "camber"],
          ["Camber LR", "-2.7", "deg", "camber"],
          ["Camber RR", "-2.7", "deg", "camber"],
          ["Toe front", "-0.03", "deg", "toe"],
          ["Toe rear", "0.10", "deg", "toe"],
        ],
      },
      {
        name: "Brakes",
        rows: [
          ["Brake bias", "54.8", "%", "brakeBias"],
          ["Brake pressure", "100", "%", "brakeBias"],
        ],
      },
      {
        name: "Springs",
        rows: [
          ["Spring rate front", "180", "N/mm", "springRate"],
          ["Spring rate rear", "165", "N/mm", "springRate"],
          ["Spring perch offset front", "0", "mm", "rideHeight"],
          ["Spring perch offset rear", "2", "mm", "rideHeight"],
        ],
      },
      {
        name: "Anti-roll Bars",
        rows: [
          ["Front ARB", "medium", "", "antiRollBar"],
          ["Rear ARB", "soft", "", "antiRollBar"],
        ],
      },
      {
        name: "Dampers",
        rows: [
          ["Low-speed compression", "6", "clicks", "damperBump"],
          ["High-speed compression", "4", "clicks", "damperBump"],
          ["Low-speed rebound", "8", "clicks", "damperRebound"],
          ["High-speed rebound", "5", "clicks", "damperRebound"],
        ],
      },
      {
        name: "Ride Height",
        rows: [
          ["Front ride height", "58", "mm", "rideHeight"],
          ["Rear ride height", "76", "mm", "rideHeight"],
        ],
      },
      {
        name: "Aero",
        rows: [
          ["Rear wing", "7", "clicks", "wing"],
          ["Cooling opening", "3", "clicks", "brakeDuct"],
        ],
      },
      {
        name: "Drivetrain",
        rows: [
          ["Final drive", "track default", "", "gearRatio"],
          ["Differential preload", "low", "", "differential"],
        ],
      },
      {
        name: "Fuel",
        rows: [["Fuel level", "16", "L", "fuel"]],
      },
    ],
  },
  {
    id: "iracing-f296-spa-heavy-rain-endurance-v0",
    game: "iracing",
    carId: "iracing:ferrari-296-gt3",
    car: "Ferrari 296 GT3",
    track: "Spa-Francorchamps",
    weather: "heavyRain",
    purpose: "endurance",
    confidence: "source-oriented",
    version: "2026 Season 2",
    capturedAt: "2026-05-28",
    sourceType: "iRacing rain setup workflow + community validation required",
    sourceUrl: "https://www.iracing.com/",
    status: {
      zh: "大雨耐力样例：用于展示湿地字段。正式发布前必须按当前雨胎/赛季逐项核对。",
      en: "Heavy-rain endurance sample: demonstrates wet fields. Final values must be verified against current rain tire and season behavior.",
    },
    advice: {
      zh: "大雨调校偏保守：更高车高、更多尾翼、更前的刹车偏置和更柔和的机械平台。",
      en: "Heavy-rain trim is conservative: higher ride height, more wing, more forward brake bias, and a softer mechanical platform.",
    },
    groups: [
      {
        name: "Tires",
        rows: [
          ["Cold pressure LF", "25.8", "psi", "tyrePressure"],
          ["Cold pressure RF", "25.9", "psi", "tyrePressure"],
          ["Cold pressure LR", "26.0", "psi", "tyrePressure"],
          ["Cold pressure RR", "26.1", "psi", "tyrePressure"],
        ],
      },
      {
        name: "Alignment",
        rows: [
          ["Camber LF", "-3.0", "deg", "camber"],
          ["Camber RF", "-3.0", "deg", "camber"],
          ["Camber LR", "-2.3", "deg", "camber"],
          ["Camber RR", "-2.3", "deg", "camber"],
          ["Toe front", "-0.01", "deg", "toe"],
          ["Toe rear", "0.14", "deg", "toe"],
        ],
      },
      {
        name: "Brakes",
        rows: [
          ["Brake bias", "56.5", "%", "brakeBias"],
          ["Brake pressure", "94", "%", "brakeBias"],
        ],
      },
      {
        name: "Springs",
        rows: [
          ["Spring rate front", "155", "N/mm", "springRate"],
          ["Spring rate rear", "145", "N/mm", "springRate"],
        ],
      },
      {
        name: "Anti-roll Bars",
        rows: [
          ["Front ARB", "soft", "", "antiRollBar"],
          ["Rear ARB", "soft", "", "antiRollBar"],
        ],
      },
      {
        name: "Dampers",
        rows: [
          ["Low-speed compression", "4", "clicks", "damperBump"],
          ["High-speed compression", "3", "clicks", "damperBump"],
          ["Low-speed rebound", "6", "clicks", "damperRebound"],
          ["High-speed rebound", "4", "clicks", "damperRebound"],
        ],
      },
      {
        name: "Ride Height",
        rows: [
          ["Front ride height", "64", "mm", "rideHeight"],
          ["Rear ride height", "84", "mm", "rideHeight"],
        ],
      },
      {
        name: "Aero",
        rows: [
          ["Rear wing", "10", "clicks", "wing"],
          ["Cooling opening", "5", "clicks", "brakeDuct"],
        ],
      },
      {
        name: "Fuel",
        rows: [["Fuel level", "78", "L", "fuel"]],
      },
    ],
  },
];

const gameTemplates = {
  acc: ["Tyres", "Electronics", "Fuel & Strategy", "Mechanical Grip", "Alignment", "Dampers", "Aero"],
  iracing: ["Tires", "Alignment", "Brakes", "Springs", "Anti-roll Bars", "Dampers", "Ride Height", "Aero", "Drivetrain", "Fuel"],
};

const bopData = [
  {
    id: "iracing-2026s2p3-f296",
    game: "iracing",
    season: "2026 Season 2 Patch 3",
    car: "Ferrari 296 GT3",
    scope: "GT3 class",
    weightKg: -2,
    powerIndex: 0.1,
    aeroIndex: 3,
    fuelIndex: -0.2,
    weightText: "-2 kg",
    powerText: "+0.1% torque / power tendency",
    fuelText: "Fuel economy slightly worse",
    aeroText: "DF+",
    status: "needs-review",
    sourceUrl: "https://www.shupop.com/iracing/2026/04/23/2026s2p3-bopsummary-gt3gte/",
  },
  {
    id: "iracing-2026s2p3-bmw",
    game: "iracing",
    season: "2026 Season 2 Patch 3",
    car: "BMW M4 GT3",
    scope: "GT3 class",
    weightKg: 0,
    powerIndex: 0,
    aeroIndex: 2,
    fuelIndex: 0,
    weightText: "Baseline",
    powerText: "Baseline",
    fuelText: "Baseline",
    aeroText: "Stable aero reference",
    status: "sample",
    sourceUrl: "https://support.iracing.com/support/solutions/articles/31000178217-2026-season-2-initial-release-notes-2026-03-09-03-",
  },
  {
    id: "iracing-2026s2p3-porsche",
    game: "iracing",
    season: "2026 Season 2 Patch 3",
    car: "Porsche 911 GT3 R",
    scope: "GT3 class",
    weightKg: 1,
    powerIndex: -0.1,
    aeroIndex: 2.5,
    fuelIndex: 0,
    weightText: "+1 kg sample",
    powerText: "-0.1% sample",
    fuelText: "Baseline",
    aeroText: "High-speed bias sample",
    status: "sample",
    sourceUrl: "https://support.iracing.com/support/solutions/articles/31000178217-2026-season-2-initial-release-notes-2026-03-09-03-",
  },
  {
    id: "acc-110-f296",
    game: "acc",
    season: "ACC 1.10.x",
    car: "Ferrari 296 GT3",
    scope: "Track-specific ACC BoP",
    weightKg: 0,
    powerIndex: 0,
    aeroIndex: 2.7,
    fuelIndex: 0,
    weightText: "Track BoP varies",
    powerText: "Hidden by game BoP",
    fuelText: "Not published as player value",
    aeroText: "Track-specific",
    status: "source-oriented",
    sourceUrl: "https://www.fullgripmotorsport.com/bop/index.html",
  },
  {
    id: "acc-110-bmw",
    game: "acc",
    season: "ACC 1.10.x",
    car: "BMW M4 GT3",
    scope: "Track-specific ACC BoP",
    weightKg: 2,
    powerIndex: 0.1,
    aeroIndex: 2.4,
    fuelIndex: 0,
    weightText: "Track BoP varies",
    powerText: "Hidden by game BoP",
    fuelText: "Not published as player value",
    aeroText: "Track-specific",
    status: "sample",
    sourceUrl: "https://www.fullgripmotorsport.com/bop/index.html",
  },
  {
    id: "acc-110-porsche",
    game: "acc",
    season: "ACC 1.10.x",
    car: "Porsche 992 GT3 R",
    scope: "Track-specific ACC BoP",
    weightKg: -1,
    powerIndex: -0.1,
    aeroIndex: 3.1,
    fuelIndex: 0,
    weightText: "Track BoP varies",
    powerText: "Hidden by game BoP",
    fuelText: "Not published as player value",
    aeroText: "Track-specific",
    status: "sample",
    sourceUrl: "https://www.fullgripmotorsport.com/bop/index.html",
  },
];

const app = document.querySelector("#app");

function t(key) {
  return i18n[state.lang][key] || key;
}

function weatherLabel(value) {
  return t(value);
}

function purposeLabel(value) {
  return t(value);
}

function getFilteredSetups() {
  return setups.filter((setup) => {
    const carQuery = state.filters.carQuery.trim().toLowerCase();
    const trackQuery = state.filters.trackQuery.trim().toLowerCase();
    return (
      (state.filters.game === "all" || setup.game === state.filters.game) &&
      (state.filters.car === "all" || setup.carId === state.filters.car) &&
      (!carQuery || `${setup.car} ${setup.carId}`.toLowerCase().includes(carQuery)) &&
      (state.filters.track === "all" || setup.track === state.filters.track) &&
      (!trackQuery || setup.track.toLowerCase().includes(trackQuery)) &&
      (state.filters.weather === "all" || setup.weather === state.filters.weather) &&
      (state.filters.purpose === "all" || setup.purpose === state.filters.purpose)
    );
  });
}

function uniqueOptions(key) {
  const base = state.filters.game === "all" ? setups : setups.filter((setup) => setup.game === state.filters.game);
  const values = new Map();
  base.forEach((setup) => {
    if (key === "car") {
      const query = state.filters.carQuery.trim().toLowerCase();
      const text = `${setup.car} ${setup.carId}`.toLowerCase();
      if (!query || text.includes(query)) {
        values.set(setup.carId, `${setup.car} (${games[setup.game]})`);
      }
    }
    if (key === "track") {
      const query = state.filters.trackQuery.trim().toLowerCase();
      if (!query || setup.track.toLowerCase().includes(query)) {
        values.set(setup.track, setup.track);
      }
    }
  });
  return [...values.entries()];
}

function setFilter(key, value) {
  state.filters[key] = value;
  if (key === "game") {
    state.filters.car = "all";
    state.filters.carQuery = "";
    state.filters.track = "all";
    state.filters.trackQuery = "";
  }
  const visible = getFilteredSetups();
  if (!visible.some((setup) => setup.id === state.selectedId)) {
    state.selectedId = visible[0]?.id || "";
    state.expandedGuideKey = "";
  }
  render();
}

function setSearchFilter(key, value) {
  state.filters[key] = value;
  if (key === "carQuery") {
    const selectedCar = setups.find((setup) => setup.carId === state.filters.car);
    const query = value.trim().toLowerCase();
    if (selectedCar && query && !`${selectedCar.car} ${selectedCar.carId}`.toLowerCase().includes(query)) {
      state.filters.car = "all";
    }
  }
  if (key === "trackQuery") {
    const query = value.trim().toLowerCase();
    if (state.filters.track !== "all" && query && !state.filters.track.toLowerCase().includes(query)) {
      state.filters.track = "all";
    }
  }
  const visible = getFilteredSetups();
  if (!visible.some((setup) => setup.id === state.selectedId)) {
    state.selectedId = visible[0]?.id || "";
    state.expandedGuideKey = "";
  }
  render();
}

function selectSetup(id) {
  state.selectedId = id;
  state.expandedGuideKey = "";
  render();
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  render();
}

function toggleGuide(key) {
  state.expandedGuideKey = state.expandedGuideKey === key ? "" : key;
  render();
}

function renderSelect(label, key, options) {
  return `
    <label class="field">
      <span>${label}</span>
      <select data-filter="${key}">
        <option value="all"${state.filters[key] === "all" ? " selected" : ""}>${t("all")}</option>
        ${options
          .map(([value, text]) => `<option value="${value}"${state.filters[key] === value ? " selected" : ""}>${text}</option>`)
          .join("")}
      </select>
    </label>
  `;
}

function selectedSetup() {
  return setups.find((item) => item.id === state.selectedId) || getFilteredSetups()[0] || setups[0];
}

function resetFilters() {
  state.filters = {
    game: "all",
    car: "all",
    carQuery: "",
    track: "all",
    trackQuery: "",
    weather: "all",
    purpose: "all",
  };
  state.selectedId = setups[0].id;
  state.expandedGuideKey = "";
  render();
}

function renderGameTabs() {
  return `
    <nav class="game-tabs" aria-label="${t("game")}">
      ${["iracing", "acc"].map((game) => `<button class="${game} ${state.filters.game === game ? "active" : ""}" data-game-tab="${game}">${games[game]}</button>`).join("")}
      <button class="disabled" disabled>LMU</button>
    </nav>
  `;
}

function getCarSpecs(setup) {
  if (setup.carId.endsWith("ferrari-296-gt3")) {
    return [
      { value: "2,992 cc", label: state.lang === "zh" ? "排量" : "Displacement" },
      { value: "V6 Turbo", label: state.lang === "zh" ? "发动机" : "Engine" },
      { value: "600 hp", label: state.lang === "zh" ? "最大功率" : "Max power" },
      { value: "BoP", label: state.lang === "zh" ? "重量随 BoP 变化" : "Weight varies" },
      { value: "GT3", label: state.lang === "zh" ? "组别" : "Class" },
    ];
  }

  return [
    { value: "-", label: state.lang === "zh" ? "排量" : "Displacement" },
    { value: "-", label: state.lang === "zh" ? "发动机" : "Engine" },
    { value: "-", label: state.lang === "zh" ? "最大功率" : "Max power" },
    { value: "BoP", label: state.lang === "zh" ? "重量随 BoP 变化" : "Weight varies" },
    { value: "-", label: state.lang === "zh" ? "组别" : "Class" },
  ];
}

function renderGarageHero() {
  const setup = selectedSetup();
  const carSpecs = getCarSpecs(setup);
  return `
    <section class="garage-hero">
      <div class="car-stage">
        <img class="car-photo" src="./assets/red-gt3-car.png" alt="${setup.car}" />
        <div class="car-summary">
          <h1>${setup.car}</h1>
          <span class="setup-badge">${t("fixedSetup")}</span>
          <div class="spec-grid">
            ${carSpecs.map((spec) => `<div><strong>${spec.value}</strong><span>${spec.label}</span></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="track-stage">
        <div class="track-map" aria-hidden="true"></div>
        <div>
          <h2>${setup.track}</h2>
          <p>${setup.game === "acc" ? "Belgium" : "Belgium"}</p>
          <div class="spec-grid">
            <div><strong>7.004 km</strong><span>${t("trackLength")}</span></div>
            <div><strong>20</strong><span>${t("corners")}</span></div>
            <div><strong>100 m</strong><span>${t("elevation")}</span></div>
          </div>
        </div>
      </div>
      <div class="condition-cards">
        <button class="${setup.weather === "dry" ? "active" : ""}" data-filter-short="weather:dry"><strong>Dry</strong><span>${t("bestLapFocus")}</span></button>
        <button class="${setup.purpose === "qualifying" ? "active red" : ""}" data-filter-short="purpose:qualifying"><strong>${t("qualifying")}</strong><span>${t("bestLapFocus")}</span></button>
        <button class="${setup.purpose === "endurance" ? "active green" : ""}" data-filter-short="purpose:endurance"><strong>${t("endurance")}</strong><span>${t("tyreLifeFocus")}</span></button>
        <button class="${setup.weather === "lightRain" || setup.weather === "heavyRain" ? "active blue" : ""}" data-filter-short="weather:heavyRain"><strong>Rain</strong><span>${t("wetConditions")}</span></button>
      </div>
    </section>
  `;
}

function normalize(value, min, max, invert = false) {
  if (max === min) return 50;
  const score = ((value - min) / (max - min)) * 100;
  return Math.round(invert ? 100 - score : score);
}

function getBopRows() {
  const selectedGame = state.filters.game === "all" ? selectedSetup().game : state.filters.game;
  const rows = bopData.filter((item) => item.game === selectedGame);
  const weights = rows.map((row) => row.weightKg);
  const powers = rows.map((row) => row.powerIndex);
  const aeros = rows.map((row) => row.aeroIndex);
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const minPower = Math.min(...powers);
  const maxPower = Math.max(...powers);
  const minAero = Math.min(...aeros);
  const maxAero = Math.max(...aeros);

  return rows
    .map((row) => {
      const weightScore = normalize(row.weightKg, minWeight, maxWeight, true);
      const powerScore = normalize(row.powerIndex, minPower, maxPower);
      const aeroScore = normalize(row.aeroIndex, minAero, maxAero);
      const overall = Math.round(weightScore * 0.34 + powerScore * 0.33 + aeroScore * 0.33);
      return { ...row, weightScore, powerScore, aeroScore, overall };
    })
    .sort((a, b) => b.overall - a.overall);
}

function recommendationReason(row) {
  const tags = [];
  if (row.weightScore >= 65) tags.push(t("weightRank"));
  if (row.powerScore >= 65) tags.push(t("powerRank"));
  if (row.aeroScore >= 65) tags.push(t("aeroRank"));
  if (!tags.length) tags.push(t("bopScore"));

  const reason =
    state.lang === "zh"
      ? `${row.car} 当前综合 BoP 分最高。它在 ${tags.join(" / ")} 维度更占优势，适合作为这个赛季优先尝试的 GT3。`
      : `${row.car} has the highest current BoP score. It is stronger in ${tags.join(" / ")}, making it the first GT3 to try this season.`;

  const confidence = row.status === "needs-review" || row.status === "sample" ? (state.lang === "zh" ? "中：需要继续核对来源" : "Medium: source review needed") : (state.lang === "zh" ? "高" : "High");

  return { tags, reason, confidence };
}

function renderScoreBar(value, className = "") {
  return `<div class="score-bar ${className}"><span style="width:${value}%"></span><strong>${value}</strong></div>`;
}

function renderBopPanel() {
  if (!state.showBop) return "";
  const rows = getBopRows();
  const recommended = rows[0];
  const recommendation = recommended ? recommendationReason(recommended) : null;
  return `
    <section class="bop-panel">
      <div class="bop-head">
        <div>
          <span class="game-pill ${rows[0]?.game || "iracing"}">${t("bop")}</span>
          <h2>${t("bopTitle")}</h2>
          <p>${t("bopGoalNote")}</p>
        </div>
        <button class="ghost-btn" data-toggle-bop>${t("hideBop")}</button>
      </div>
      ${
        recommended
          ? `<div class="recommendation-card">
              <div>
                <span>${t("bopRecommendation")}</span>
                <h3>${recommended.car}</h3>
                <p>${recommendation.reason}</p>
              </div>
              <div class="recommendation-metrics">
                <strong>${t("bopScore")} ${recommended.overall}</strong>
                <small>${t("pickConfidence")}: ${recommendation.confidence}</small>
                <div class="advantage-tags">
                  ${recommendation.tags.map((tag) => `<em>${tag}</em>`).join("")}
                </div>
              </div>
            </div>`
          : ""
      }
      <div class="bop-grid">
        <div class="bop-table-wrap">
          <table class="bop-table">
            <thead>
              <tr>
                <th>${t("car")}</th>
                <th>${t("bopSeason")}</th>
                <th>${t("bopWeight")}</th>
                <th>${t("bopPower")}</th>
                <th>${t("bopFuel")}</th>
                <th>${t("bopAero")}</th>
                <th>${t("source")}</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (row) => `
                    <tr>
                      <td><strong>${row.car}</strong><small>${row.scope}</small></td>
                      <td>${row.season}</td>
                      <td>${row.weightText}</td>
                      <td>${row.powerText}</td>
                      <td>${row.fuelText}</td>
                      <td>${row.aeroText}</td>
                      <td><a href="${row.sourceUrl}" target="_blank" rel="noreferrer">${row.status}</a></td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="bop-ranking">
          <h3>${t("bopRanking")}</h3>
          <p>${t("rankingNote")}</p>
          ${rows
            .map(
              (row, index) => `
                <article class="rank-card">
                  <div class="rank-title"><span>#${index + 1}</span><strong>${row.car}</strong><em>${t("bopScore")} ${row.overall}</em></div>
                  <label>${t("weightRank")}${renderScoreBar(row.weightScore, "weight")}</label>
                  <label>${t("powerRank")}${renderScoreBar(row.powerScore, "power")}</label>
                  <label>${t("aeroRank")}${renderScoreBar(row.aeroScore, "aero")}</label>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderFilters() {
  return `
    <aside class="panel filters-panel">
      <div class="panel-title"><span>${t("filters")}</span><button class="ghost-btn" data-reset>${t("reset")}</button></div>
      ${renderSelect(t("game"), "game", Object.entries(games).filter(([id]) => id !== "lmu"))}
      <label class="field">
        <span>${t("carSearch")}</span>
        <input class="search-input" data-search-filter="carQuery" value="${state.filters.carQuery}" placeholder="${t("carSearchPlaceholder")}" />
      </label>
      ${renderSelect(t("car"), "car", uniqueOptions("car"))}
      <label class="field">
        <span>${t("trackSearch")}</span>
        <input class="search-input" data-search-filter="trackQuery" value="${state.filters.trackQuery}" placeholder="${t("trackSearchPlaceholder")}" />
      </label>
      ${renderSelect(t("track"), "track", uniqueOptions("track"))}
      ${renderSelect(t("weather"), "weather", [
        ["dry", t("dry")],
        ["lightRain", t("lightRain")],
        ["heavyRain", t("heavyRain")],
      ])}
      ${renderSelect(t("purpose"), "purpose", [
        ["qualifying", t("qualifying")],
        ["endurance", t("endurance")],
      ])}
      <div class="coming-soon">
        <strong>LMU</strong>
        <span>${t("comingSoon")}</span>
      </div>
      <div class="template-box">
        <strong>${t("accTemplate")}</strong>
        <p>${gameTemplates.acc.join(" / ")}</p>
      </div>
      <div class="template-box">
        <strong>${t("iracingTemplate")}</strong>
        <p>${gameTemplates.iracing.join(" / ")}</p>
      </div>
    </aside>
  `;
}

function renderList() {
  const visible = getFilteredSetups();
  return `
    <section class="panel list-panel">
      <div class="panel-title">
        <span>${t("setups")}</span>
        <span class="count">${visible.length} ${t("found")}</span>
      </div>
      <div class="setup-list">
        ${
          visible.length
            ? visible
                .map(
                  (setup) => `
                  <button class="setup-card ${setup.id === state.selectedId ? "active" : ""}" data-select="${setup.id}">
                    <div class="card-top"><span class="game-pill">${games[setup.game]}</span><span class="star">☆</span></div>
                    <strong>${setup.car}</strong>
                    <span>${setup.track} · ${weatherLabel(setup.weather)} · ${purposeLabel(setup.purpose)}</span>
                    <div class="card-meta">
                      <span>v2026.05</span>
                      <span>${setup.capturedAt}</span>
                    </div>
                    <small>${t("dataStatus")}: ${setup.status[state.lang]}</small>
                  </button>
                `
                )
                .join("")
            : `<div class="empty">${t("noResults")}</div>`
        }
      </div>
    </section>
  `;
}

function renderGuide(key) {
  const item = guide[key];
  if (!item || state.expandedGuideKey !== key) return "";
  const text = item[state.lang];
  return `
    <tr class="guide-row">
      <td colspan="4">
        <div class="guide-card">
          <strong>${t("beginnerGuide")}: ${item.name}</strong>
          <p><b>${state.lang === "zh" ? "它是什么" : "What it is"}:</b> ${text.what}</p>
          <p><b>${t("increase")}:</b> ${text.up}</p>
          <p><b>${t("decrease")}:</b> ${text.down}</p>
          <p><b>${t("whenToUse")}:</b> ${text.when}</p>
        </div>
      </td>
    </tr>
  `;
}

function renderGuidePanel(setup) {
  const firstGuide = setup.groups.flatMap((group) => group.rows).find((row) => row[3])?.[3];
  const key = state.expandedGuideKey || firstGuide;
  const item = guide[key];
  if (!item) return "";
  const text = item[state.lang];
  return `
    <aside class="guide-panel">
      <div class="guide-panel-head">
        <strong>${item.name}</strong>
        <button class="close-guide" data-guide-close>×</button>
      </div>
      <section>
        <h4>${t("whatIsIt")}</h4>
        <p>${text.what}</p>
      </section>
      <section>
        <h4 class="green-text">${t("increase")}</h4>
        <p>${text.up}</p>
      </section>
      <section>
        <h4 class="red-text">${t("decrease")}</h4>
        <p>${text.down}</p>
      </section>
      <section>
        <h4 class="blue-text">${t("whenToUse")}</h4>
        <p>${text.when}</p>
      </section>
    </aside>
  `;
}

function renderDetails() {
  const setup = setups.find((item) => item.id === state.selectedId);
  if (!setup) {
    return `<section class="panel details-panel"><div class="empty">${t("selectSetup")}</div></section>`;
  }

  return `
    <section class="panel details-panel">
      <div class="details-header">
        <div>
          <span class="game-pill ${setup.game}">${games[setup.game]}</span>
          <h2>${setup.car}</h2>
          <p>${setup.track} · ${weatherLabel(setup.weather)} · ${purposeLabel(setup.purpose)}</p>
        </div>
        <div class="confidence">${t("confidence")}: ${setup.confidence}</div>
      </div>

      <div class="warning">${t("copyWarning")}</div>

      <div class="meta-grid">
        <div><span>${t("gameVersion")}</span><strong>${setup.version}</strong></div>
        <div><span>${t("captured")}</span><strong>${setup.capturedAt}</strong></div>
        <div><span>${t("sourceType")}</span><strong>${setup.sourceType}</strong></div>
        <div><span>${t("source")}</span><a href="${setup.sourceUrl}" target="_blank" rel="noreferrer">${new URL(setup.sourceUrl).hostname}</a></div>
      </div>

      <div class="status-box">
        <strong>${t("dataStatus")}</strong>
        <p>${setup.status[state.lang]}</p>
      </div>

      ${setup.groups
        .map(
          (group) => `
          <div class="param-group">
            <h3>${group.name}</h3>
            <table>
              <thead>
                <tr>
                  <th>${t("parameter")}</th>
                  <th>${t("value")}</th>
                  <th>${t("unit")}</th>
                  <th>${t("explain")}</th>
                </tr>
              </thead>
              <tbody>
                ${group.rows
                  .map(
                    ([name, value, unit, guideKey]) => `
                      <tr>
                        <td>${name}</td>
                        <td class="value-cell">${value}</td>
                        <td>${unit || "-"}</td>
                        <td><button class="help-btn" data-guide="${guideKey}">?</button></td>
                      </tr>
                      ${renderGuide(guideKey)}
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        )
        .join("")}

      <div class="advice">
        <strong>${t("tuningAdvice")}</strong>
        <p>${setup.advice[state.lang]}</p>
      </div>
      <div class="source-note">${t("sourceNote")}</div>
    </section>
  `;
}

function renderDetailsV2() {
  const setup = setups.find((item) => item.id === state.selectedId);
  if (!setup) {
    return `<section class="panel details-panel"><div class="empty">${t("selectSetup")}</div></section>`;
  }

  return `
    <section class="panel details-panel">
      <div class="panel-title detail-toolbar">
        <span>${t("details")}</span>
        <div class="toolbar-actions">
          <a class="ghost-btn" href="${setup.sourceUrl}" target="_blank" rel="noreferrer">${t("sourceButton")}</a>
          <button class="primary-btn">${t("copyValues")}</button>
          <button class="ghost-btn">${t("save")}</button>
        </div>
      </div>
      <div class="details-header compact">
        <div>
          <span class="game-pill ${setup.game}">${games[setup.game]}</span>
          <h2>${setup.car}</h2>
          <p>${setup.track} · ${weatherLabel(setup.weather)} · ${purposeLabel(setup.purpose)}</p>
        </div>
        <div class="confidence">${t("verified")}</div>
      </div>
      <div class="meta-grid">
        <div><span>${t("gameVersion")}</span><strong>${setup.version}</strong></div>
        <div><span>${t("captured")}</span><strong>${setup.capturedAt}</strong></div>
        <div><span>${t("sourceType")}</span><strong>${setup.sourceType}</strong></div>
        <div><span>${t("source")}</span><a href="${setup.sourceUrl}" target="_blank" rel="noreferrer">${new URL(setup.sourceUrl).hostname}</a></div>
      </div>
      <div class="warning hud-warning">${t("copyWarning")}</div>
      <div class="setup-sheet-layout">
        <div class="sheet-main">
          <div class="sheet-tabs">
            ${setup.groups.map((group, index) => `<span class="${index === 0 ? "active" : ""}">${group.name}</span>`).join("")}
          </div>
          ${setup.groups
            .map(
              (group) => `
                <div class="param-group">
                  <h3>${group.name}</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>${t("parameter")}</th>
                        <th>${t("value")}</th>
                        <th>${t("unit")}</th>
                        <th>${t("explain")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${group.rows
                        .map(
                          ([name, value, unit, guideKey]) => `
                            <tr class="${state.expandedGuideKey === guideKey ? "selected-row" : ""}">
                              <td>${name}</td>
                              <td class="value-cell">${value}</td>
                              <td>${unit || "-"}</td>
                              <td><button class="help-btn" data-guide="${guideKey}">?</button></td>
                            </tr>
                          `
                        )
                        .join("")}
                    </tbody>
                  </table>
                </div>
              `
            )
            .join("")}
        </div>
        ${renderGuidePanel(setup)}
      </div>
    </section>
  `;
}

function render() {
  app.innerHTML = `
    <header class="topbar">
      <div>
        <div class="brand">${t("appName")}</div>
        <div class="eyebrow">${t("eyebrow")}</div>
      </div>
      <div class="language-switch" aria-label="${t("language")}">
        <button class="${state.lang === "zh" ? "active" : ""}" data-lang="zh">中文</button>
        <button class="${state.lang === "en" ? "active" : ""}" data-lang="en">English</button>
      </div>
    </header>

    <main>
      <section class="hero">
        <div>
          <h1>${t("title")}</h1>
          <p>${t("subtitle")}</p>
        </div>
      </section>
      <div class="workspace">
        ${renderFilters()}
        ${renderList()}
        ${renderDetails()}
      </div>
    </main>
  `;

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  document.querySelectorAll("[data-filter]").forEach((select) => {
    select.addEventListener("change", () => setFilter(select.dataset.filter, select.value));
  });
  document.querySelectorAll("[data-search-filter]").forEach((input) => {
    input.addEventListener("input", () => setSearchFilter(input.dataset.searchFilter, input.value));
  });
  document.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => selectSetup(button.dataset.select));
  });
  document.querySelectorAll("[data-guide]").forEach((button) => {
    button.addEventListener("click", () => toggleGuide(button.dataset.guide));
  });
}

function bindCommonEvents() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  document.querySelectorAll("[data-game-tab]").forEach((button) => {
    button.addEventListener("click", () => setFilter("game", button.dataset.gameTab));
  });
  document.querySelectorAll("[data-filter]").forEach((select) => {
    select.addEventListener("change", () => setFilter(select.dataset.filter, select.value));
  });
  document.querySelectorAll("[data-filter-short]").forEach((button) => {
    button.addEventListener("click", () => {
      const [key, value] = button.dataset.filterShort.split(":");
      setFilter(key, value);
    });
  });
  document.querySelectorAll("[data-search-filter]").forEach((input) => {
    input.addEventListener("input", () => setSearchFilter(input.dataset.searchFilter, input.value));
  });
  document.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => selectSetup(button.dataset.select));
  });
  document.querySelectorAll("[data-guide]").forEach((button) => {
    button.addEventListener("click", () => toggleGuide(button.dataset.guide));
  });
  document.querySelectorAll("[data-reset]").forEach((button) => {
    button.addEventListener("click", () => resetFilters());
  });
  document.querySelectorAll("[data-guide-close]").forEach((button) => {
    button.addEventListener("click", () => {
      state.expandedGuideKey = "";
      render();
    });
  });
  document.querySelectorAll("[data-toggle-bop]").forEach((button) => {
    button.addEventListener("click", () => {
      state.showBop = !state.showBop;
      render();
    });
  });
}

function renderListV2() {
  const visible = getFilteredSetups();
  return `
    <section class="panel list-panel">
      <div class="panel-title">
        <span>${t("setups")}</span>
        <span class="count">${visible.length} ${t("found")}</span>
      </div>
      <div class="setup-list">
        ${
          visible.length
            ? visible
                .map(
                  (setup) => `
                  <button class="setup-card ${setup.id === state.selectedId ? "active" : ""}" data-select="${setup.id}">
                    <div class="card-top"><span class="game-pill ${setup.game}">${games[setup.game]}</span><span class="star">*</span></div>
                    <strong>${setup.car}</strong>
                    <span>${setup.track} · ${weatherLabel(setup.weather)} · ${purposeLabel(setup.purpose)}</span>
                    <div class="card-meta">
                      <span>v2026.05</span>
                      <span>${setup.capturedAt}</span>
                    </div>
                    <small>${setup.status[state.lang]}</small>
                  </button>
                `
                )
                .join("")
            : `<div class="empty">${t("noResults")}</div>`
        }
      </div>
    </section>
  `;
}

function renderV2() {
  app.innerHTML = `
    <header class="topbar hud-topbar">
      <div>
        <div class="brand">${t("appName")}</div>
        <div class="eyebrow">${t("garageHud")}</div>
      </div>
      ${renderGameTabs()}
      <div class="top-actions">
        <button class="ghost-btn" data-toggle-bop>${state.showBop ? t("hideBop") : t("showBop")}</button>
        <div class="language-switch" aria-label="${t("language")}">
          <button class="${state.lang === "zh" ? "active" : ""}" data-lang="zh">中文</button>
          <button class="${state.lang === "en" ? "active" : ""}" data-lang="en">English</button>
        </div>
      </div>
    </header>

    <main class="hud-main">
      ${renderGarageHero()}
      ${renderBopPanel()}
      <div class="workspace">
        ${renderFilters()}
        ${renderListV2()}
        ${renderDetailsV2()}
      </div>
    </main>
  `;
  bindCommonEvents();
}

render = renderV2;
document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
render();
