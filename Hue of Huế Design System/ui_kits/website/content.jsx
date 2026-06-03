// content.jsx — all copy (VN primary / EN), chapter data, the asset paths.
const A = "../../assets";

const NAV = {
  links: { vi: ["Trải nghiệm", "Blog", "Passport"], en: ["Experiences", "Blog", "Passport"] },
  search: { vi: "Tìm kiếm…", en: "Search…" },
  user: "NgocDam_1608",
};

const HERO = {
  pre: { vi: "Về", en: "Discover" },
  word: "Huế",
  blurb: {
    vi: "Lorem ipsum dolor sit amet, dolor amet, consectetur adipiscing elit.",
    en: "The former imperial capital, told through its colours — a spectrum of taste, faith, craft and time.",
  },
  cta: { vi: "Khám phá ngay", en: "Explore now" },
};

const CHAPTERS = [
  {
    id: "cuisine", hue: "#B7352A", title: { vi: ["ẨM THỰC", "PHONG PHÚ"], en: ["A RICH", "CUISINE"] },
    titleColor: "#C99A3A",
    body: {
      vi: "Từ gánh cơm hến dân dã luôn “đỏ lửa” bên đường, đến mỹ vị cung đình tinh tuyển, ẩm thực Huế chiêu đãi bạn với muôn vàn hương vị đã ăn sâu vào lát cắt văn hoá của bao thế hệ người dân Cố đô.",
      en: "From the humble cơm hến cart glowing by the roadside to the refined dishes of the royal court, Huế’s cuisine treats you to a thousand flavours steeped in the culture of generations.",
    },
    image: `${A}/images/cuisine-comhen.jpg`, imageWide: `${A}/images/cuisine-bunbo.jpg`,
    layout: "blockTopRight",
  },
  {
    id: "heritage", hue: "#C99A3A", panel: true,
    title: { vi: ["THẾP VÀNG", "DI SẢN"], en: ["GILDED", "HERITAGE"] },
    titleColor: "#C99A3A", titleColor2: "#fff",
    body: {
      vi: "Với 8 di sản thế giới UNESCO, Huế mở ra một miền lịch sử được sơn son thếp vàng — nơi những công trình kiến trúc lấp lánh câu chuyện của một Cố đô huy hoàng, kiêu hãnh.",
      en: "With 8 UNESCO World Heritage sites, Huế opens onto a lacquered-and-gilded history — architecture that glitters with the story of a proud and radiant capital.",
    },
    onPanelText: "#fff", btn: "onColor",
  },
  {
    id: "spirituality", hue: "#6E4A7E",
    title: { vi: ["BỀ DÀY", "TÍN NGƯỠNG"], en: ["A DEPTH OF", "DEVOTION"] },
    titleColor: "#6E4A7E",
    body: {
      vi: "Huế là một trong những kinh đô Phật giáo lớn nhất cả nước với hơn 300 đền chùa, là nơi giao thoa của lễ nghi cung đình và tín ngưỡng dân gian, kết nối con người với thần linh và cội nguồn.",
      en: "One of Vietnam’s great Buddhist capitals with over 300 temples and pagodas — where court ritual meets folk belief, binding people to the divine and to their roots.",
    },
    image: `${A}/images/spirituality-temple.jpg`, layout: "imageLeft",
  },
  {
    id: "traditions", hue: "#4F6B4A", greenLt: "#82B479",
    title: { vi: ["PHONG TỤC", "TẬP QUÁN"], en: ["CUSTOMS &", "TRADITIONS"] },
    titleColor: "#4F6B4A",
    body: {
      vi: "Huế là xứ sở của phong tục tập quán nghìn đời, nơi sắc xanh lục bén rễ trong từng nếp sống Cố đô. Từ bonsai Vườn Nhà Rường, sắc lục ngọc Pháp Lam đến lục phỉ thuý của dòng sông Hương — tất cả âm thầm chứng kiến sự chảy trôi của nền văn hoá độc đáo qua bao thế hệ.",
      en: "A land of age-old customs, where the colour green takes root in every rhythm of life — from garden bonsai to jade-green pháp lam enamel to the Perfume River itself.",
    },
    image: `${A}/images/traditions-phaplam.jpg`, layout: "imageRight",
  },
  {
    id: "future", hue: "#5F8FA3",
    title: { vi: ["GIAO THOA", "DI SẢN & TƯƠNG LAI"], en: ["WHERE HERITAGE", "MEETS TOMORROW"] },
    titleColor: "#5F8FA3",
    body: {
      vi: "Chuyển mình cùng một thế hệ trẻ đầy khát vọng, Cố đô Huế là nơi giá trị di sản được đánh thức bằng tinh thần đương đại — nơi truyền thống song hành cùng công nghệ và tư duy cách tân.",
      en: "Transforming alongside an ambitious young generation, Huế is where heritage is reawakened by a contemporary spirit — tradition walking hand in hand with technology and new ideas.",
    },
    image: `${A}/images/future-cityscape.jpg`, layout: "imageLeft",
  },
];

const EVENTS = {
  title: { vi: "NỔI BẬT THÁNG NÀY", en: "FEATURED THIS MONTH" },
  more: { vi: "XEM THÊM", en: "READ MORE" },
  all: { vi: "XEM TẤT CẢ", en: "SEE ALL" },
  items: [
    { img: `${A}/images/spirituality-temple.jpg`, date: "21/5 – 31/5",
      title: { vi: "Lễ hội Phật Đản", en: "Vesak Buddhist Festival" },
      teaser: { vi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", en: "A city of lanterns and incense as Huế’s pagodas mark the birth of the Buddha." } },
    { img: `${A}/images/future-cityscape.jpg`, date: "T5 – T6",
      title: { vi: "Festival Huế 2026", en: "Hue Festival 2026" },
      teaser: { vi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.", en: "Court music, light and craft — heritage reawakened with a contemporary spirit." } },
    { img: `${A}/images/cuisine-bunbo.jpg`, date: "T5 – T6",
      title: { vi: "Chương trình “Lăng Cô – Vịnh đẹp thế giới 2026”", en: "“Lăng Cô — World’s Finest Bay 2026”" },
      teaser: { vi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", en: "An arts programme celebrating one of the world’s most beautiful bays." } },
  ],
};

const FOOTER = {
  org: { vi: "SỞ DU LỊCH THÀNH PHỐ HUẾ", en: "HUẾ CITY DEPARTMENT OF TOURISM" },
  addr: { vi: "Chịu trách nhiệm nội dung: Bà Trần Thị Hoài Trâm — Giám đốc · Giấy phép số 06/2017/GP-TTĐT.", en: "Editorial responsibility: Trần Thị Hoài Trâm, Director · Licence 06/2017/GP-TTĐT." },
  rights: { vi: "© 2026 Hue of Huế. All rights reserved.", en: "© 2026 Hue of Huế. All rights reserved." },
  newsletter: { vi: "ĐĂNG KÝ ĐỂ NHẬN TIN HÀNG TUẦN", en: "SUBSCRIBE FOR WEEKLY STORIES" },
  emailPh: { vi: "email của bạn", en: "your email" },
  send: { vi: "Đăng ký", en: "Sign up" },
  connect: { vi: "LIÊN HỆ VỚI CHÚNG TÔI", en: "CONNECT WITH US" },
};

Object.assign(window, { A, NAV, HERO, CHAPTERS, EVENTS, FOOTER });
