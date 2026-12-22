export const site = {
  name: "Joyce by Lavender",
  tagline: "Wedding Studio · Cần Thơ",
  description:
    "Joyce by Lavender – studio cưới tại Cần Thơ: chụp ảnh cưới studio & ngoại cảnh, thuê và tư vấn váy cưới, trang điểm cô dâu, phóng sự cưới và gói cưới trọn gói. Đặt lịch thử váy miễn phí.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "0939515256",
  phoneDisplay: "0939 515 256",
  phones: [
    { name: "Mrs. Tuyên", number: "0775847744", display: "077 584 7744" },
    { name: "Mr. Văn", number: "0939515256", display: "0939 515 256" },
  ],
  priceFrom: "29.990.000",
  email: "nguyenvan.photo88@gmail.com",
  address: "71–73 Ung Văn Khiêm, P. Tân An, TP. Cần Thơ",
  hours: "09:00 – 21:00, mỗi ngày",
  social: {
    facebook: "https://www.facebook.com/JoyceWeddingStudioCanTho/",
    messenger: "https://m.me/JoyceWeddingStudioCanTho",
    zalo: "https://zalo.me/0939515256",
  },
  maps: {
    link: "https://www.google.com/maps/search/?api=1&query=Joyce+by+Lavender+71-73+Ung+V%C4%83n+Khi%C3%AAm%2C+P.+T%C3%A2n+An%2C+TP.+C%E1%BA%A7n+Th%C6%A1",
    embed:
      "https://www.google.com/maps?q=Joyce+by+Lavender+71-73+Ung+V%C4%83n+Khi%C3%AAm%2C+P.+T%C3%A2n+An%2C+TP.+C%E1%BA%A7n+Th%C6%A1&output=embed",
  },
} as const;

export const nav = {
  left: [
    { label: "Giới thiệu", href: "#about" },
    { label: "Dịch vụ", href: "#services" },
    { label: "Váy cưới", href: "#collection" },
  ],
  right: [
    { label: "Album", href: "#gallery" },
    { label: "Trọn gói", href: "#package" },
    { label: "Liên hệ", href: "#contact" },
  ],
} as const;

export const sideSections = [
  { id: "top", label: "Trang chủ" },
  { id: "services", label: "Dịch vụ" },
  { id: "package", label: "Trọn gói" },
  { id: "collection", label: "Váy cưới" },
  { id: "gallery", label: "Album" },
  { id: "contact", label: "Liên hệ" },
] as const;
