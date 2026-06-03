/* data.js — shared content for all redesign directions (vanilla global). */
window.HOH = (function () {
  const HUES = [
    {
      id: "cuisine", hue: "#B7352A", accent: "#E8A33D", short: "Ẩm thực", shortEn: "Cuisine",
      no: "01",
      title: { vi: ["Ẩm thực", "phong phú"], en: ["A rich", "cuisine"] },
      body: {
        vi: "Từ gánh cơm hến dân dã luôn “đỏ lửa” bên đường, đến mỹ vị cung đình tinh tuyển — ẩm thực Huế chiêu đãi bạn muôn vàn hương vị đã ăn sâu vào văn hoá của bao thế hệ người dân Cố đô.",
        en: "From the humble cơm hến cart glowing by the roadside to the refined dishes of the royal court — Huế’s cuisine offers a thousand flavours steeped in generations of culture.",
      },
      image: "../assets/images/cuisine-comhen.jpg",
      ink: "../assets/illustrations/cuisine-ink.png",
      line: "../assets/illustrations/cuisine-line.png",
      image2: "../assets/images/cuisine-bunbo.jpg",
      stat: null,
    },
    {
      id: "heritage", hue: "#C99A3A", accent: "#F2D290", short: "Di sản", shortEn: "Heritage",
      no: "02", colorField: true,
      title: { vi: ["Thếp vàng", "di sản"], en: ["Gilded", "heritage"] },
      body: {
        vi: "Huế mở ra một miền lịch sử được sơn son thếp vàng — nơi những công trình kiến trúc lấp lánh câu chuyện của một Cố đô huy hoàng, kiêu hãnh.",
        en: "Huế opens onto a lacquered-and-gilded history — architecture that glitters with the story of a proud and radiant imperial capital.",
      },
      image: "../assets/images/hero-huong-river.png",
      ink: "../assets/illustrations/heritage-ink.png",
      line: "../assets/illustrations/heritage-line.png",
      stat: { n: "8", label: { vi: "di sản thế giới UNESCO", en: "UNESCO World Heritage sites" } },
    },
    {
      id: "spirituality", hue: "#6E4A7E", accent: "#B79BC8", short: "Tín ngưỡng", shortEn: "Devotion",
      no: "03",
      title: { vi: ["Bề dày", "tín ngưỡng"], en: ["A depth of", "devotion"] },
      body: {
        vi: "Một trong những kinh đô Phật giáo lớn nhất cả nước — nơi giao thoa của lễ nghi cung đình và tín ngưỡng dân gian, kết nối con người với thần linh và cội nguồn.",
        en: "One of Vietnam’s great Buddhist capitals — where court ritual meets folk belief, binding people to the divine and to their roots.",
      },
      image: "../assets/images/spirituality-temple.jpg",
      ink: "../assets/illustrations/spirituality-ink.png",
      line: "../assets/illustrations/spirituality-line.png",
      stat: { n: "300+", label: { vi: "đền chùa & cổ tự", en: "temples & pagodas" } },
    },
    {
      id: "traditions", hue: "#4F6B4A", accent: "#82B479", short: "Phong tục", shortEn: "Customs",
      no: "04",
      title: { vi: ["Phong tục", "tập quán"], en: ["Customs &", "traditions"] },
      body: {
        vi: "Xứ sở của phong tục nghìn đời, nơi sắc lục bén rễ trong từng nếp sống — từ bonsai Vườn Nhà Rường, lục ngọc Pháp Lam đến phỉ thuý của dòng sông Hương.",
        en: "A land of age-old customs where the colour green takes root in every rhythm of life — from garden bonsai to jade-green pháp lam enamel to the Perfume River itself.",
      },
      image: "../assets/images/traditions-phaplam.jpg",
      ink: "../assets/illustrations/traditions-ink.png",
      line: "../assets/illustrations/traditions-line.png",
      stat: null,
    },
    {
      id: "future", hue: "#5F8FA3", accent: "#9FC4D3", short: "Tương lai", shortEn: "Tomorrow",
      no: "05",
      title: { vi: ["Giao thoa di sản", "& tương lai"], en: ["Where heritage", "meets tomorrow"] },
      body: {
        vi: "Chuyển mình cùng một thế hệ trẻ đầy khát vọng — nơi giá trị di sản được đánh thức bằng tinh thần đương đại, truyền thống song hành cùng tư duy cách tân.",
        en: "Transforming alongside an ambitious young generation — where heritage is reawakened by a contemporary spirit, tradition walking hand in hand with new ideas.",
      },
      image: "../assets/images/future-cityscape.jpg",
      ink: "../assets/illustrations/future-ink.png",
      line: "../assets/illustrations/future-line.png",
      stat: null,
    },
  ];

  const HERO = {
    pre: { vi: "Về", en: "Discover" },
    word: "Huế",
    tag: { vi: "Sắc màu Cố đô", en: "Colours of the old capital" },
    blurb: {
      vi: "Năm sắc màu, năm câu chuyện. Khám phá Cố đô qua phổ màu của ẩm thực, di sản, tín ngưỡng, phong tục và tương lai.",
      en: "Five colours, five stories. Discover the imperial city through a spectrum of taste, heritage, faith, custom and tomorrow.",
    },
    cta: { vi: "Bắt đầu hành trình", en: "Begin the journey" },
    image: "../assets/images/hero-huong-river.png",
  };

  const NAV = { links: { vi: ["Trải nghiệm", "Hành trình", "Blog"], en: ["Experiences", "Journeys", "Blog"] } };

  const T = (o, lang) => (o && o[lang] != null ? o[lang] : o);
  return { HUES, HERO, NAV, T };
})();
