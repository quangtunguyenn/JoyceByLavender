import type { ImageKey } from "./image-manifest";

export const marqueeWords = ["Ảnh cưới", "Váy cưới", "Trang điểm cô dâu", "Phóng sự cưới", "Gói cưới trọn gói"] as const;

export const usp = [
  { k: "01", title: "Trọn gói một nơi", text: "Váy cưới, makeup và ảnh cưới đồng bộ phong cách – không phải chạy nhiều nơi." },
  { k: "02", title: "Váy cưới đa phong cách", text: "Bộ sưu tập sang trọng, chú trọng thiết kế và chất liệu, từ ren cổ điển đến lụa tối giản." },
  { k: "03", title: "Ảnh nhẹ nhàng, tinh tế", text: "Câu chuyện của bạn được kể lãng mạn, tự nhiên – giữ trọn cảm xúc ngày trọng đại." },
] as const;

export type Service = { id: string; no: string; title: string; text: string; image: ImageKey; alt: string };
export const services: Service[] = [
  { id: "photo", no: "01", title: "Chụp ảnh cưới", text: "Studio tối giản hoặc ngoại cảnh thơ mộng – concept xây dựng riêng theo câu chuyện của hai bạn.", image: "studio-veil", alt: "Cô dâu phủ voan trong studio ánh sáng tự nhiên" },
  { id: "dress", no: "02", title: "Thuê & tư vấn váy cưới", text: "Thử váy cùng stylist, chọn dáng và chất liệu hợp vóc dáng, hợp concept ngày cưới.", image: "gown-lace-ball", alt: "Váy cưới ren công chúa đuôi dài" },
  { id: "makeup", no: "03", title: "Trang điểm cô dâu", text: "Lớp nền mỏng nhẹ, bền suốt ngày dài, đồng bộ với váy và phong cách ảnh cưới.", image: "makeup-bride", alt: "Cô dâu đang được chỉnh váy trước giờ làm lễ" },
  { id: "reportage", no: "04", title: "Phóng sự cưới", text: "Lưu giữ trọn vẹn khoảnh khắc thật: lễ vu quy, tiệc cưới, những cái ôm và nụ cười bất chợt.", image: "report-ballroom", alt: "Cô dâu chú rể giữa sảnh tiệc cưới" },
  { id: "package", no: "05", title: "Gói cưới trọn gói", text: "Tư vấn gói dịch vụ từ váy, makeup đến ảnh – gọn gàng, rõ ràng, tối ưu cho ngân sách của bạn.", image: "red-embrace", alt: "Cặp đôi ôm nhau trong concept áo dài đỏ" },
];

export type DressCategory = "princess" | "lace" | "minimal" | "detail";
export const dressTabs: { id: DressCategory | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "princess", label: "Công chúa" },
  { id: "lace", label: "Ren cổ điển" },
  { id: "minimal", label: "Tối giản" },
  { id: "detail", label: "Chi tiết thủ công" },
];

export type Dress = { title: string; tag: string; text: string; image: ImageKey; alt: string; cat: DressCategory };
// Tên mẫu là tên mô tả tạm – thay bằng tên thật của tiệm.
export const dresses: Dress[] = [
  { cat: "princess", title: "Công chúa ren hoa", tag: "Ren · Đuôi dài", text: "Ren hoa phủ toàn thân váy, đuôi dài thướt tha – dáng công chúa cổ điển cho cô dâu mơ mộng.", image: "gown-lace-ball", alt: "Váy cưới công chúa ren hoa" },
  { cat: "princess", title: "Voan lụa thướt tha", tag: "Đính kết · Cúp ngực", text: "Cúp ngực đính kết lấp lánh cùng voan dài mềm mại, tạo nên vẻ đẹp kiêu sa.", image: "gown-veil-ball", alt: "Váy cưới cúp ngực đính kết kèm voan dài" },
  { cat: "princess", title: "Tùng xoè tulle", tag: "Bồng bềnh", text: "Nhiều lớp tulle bồng bềnh cùng ren đính hạt, bước đi nhẹ như mây.", image: "gown-skirt", alt: "Chân váy tulle đính ren" },
  { cat: "princess", title: "Dáng thướt tha bên cửa sổ", tag: "Đuôi dài · Voan", text: "Dáng váy mềm mại với voan dài, rất hợp ảnh studio và ngoại cảnh.", image: "gown-window", alt: "Váy cưới đuôi dài bên cửa sổ lớn" },
  { cat: "princess", title: "Công chúa ánh nắng", tag: "Ren · Bồng xoè", text: "Hai mẫu váy bồng xoè dưới ánh sáng ấm áp của tiệm.", image: "gown-warm", alt: "Hai mẫu váy cưới bồng xoè treo trên mắc" },
  { cat: "lace", title: "Corset ren cổ điển", tag: "Ren Pháp", text: "Phom corset ôm eo với ren Pháp tinh xảo – tôn dáng và đậm chất lãng mạn.", image: "gown-corset", alt: "Váy corset ren treo trên mắc" },
  { cat: "lace", title: "Dáng ôm tinh khôi", tag: "Hiện đại", text: "Ren cúp ngực dáng ôm, tinh khôi và dễ phối với mọi concept ngày cưới.", image: "gown-pair", alt: "Hai mẫu váy ren cúp ngực" },
  { cat: "lace", title: "Cổ ren nổi", tag: "Ren 3D", text: "Chi tiết ren nổi viền cổ váy – cổ điển mà vẫn nữ tính.", image: "gown-neckline", alt: "Chi tiết ren nổi viền cổ váy" },
  { cat: "lace", title: "Tulle nhiều lớp", tag: "Mềm mại", text: "Nhiều lớp tulle mềm, tạo độ bồng nhẹ nhàng cho dáng váy.", image: "gown-tulle", alt: "Bàn tay chạm vào lớp tulle của váy cưới" },
  { cat: "minimal", title: "Nơ lụa thanh lịch", tag: "Tối giản · Satin", text: "Satin tối giản điểm nơ lụa ở vai, thanh lịch và rất hiện đại.", image: "gown-bow", alt: "Váy satin có nơ lụa ở vai" },
  { cat: "minimal", title: "Lụa xếp ly", tag: "Tối giản", text: "Chất liệu lụa xếp ly sang trọng, đường nét gọn gàng.", image: "gown-fitting", alt: "Stylist chỉnh váy lụa xếp ly" },
  { cat: "minimal", title: "Dãy váy chờ bạn thử", tag: "Thử váy", text: "Những mẫu váy tối giản treo sẵn bên rèm cửa nắng, chờ bạn đến thử.", image: "gown-rack", alt: "Dãy váy cưới treo cạnh rèm cửa" },
  { cat: "detail", title: "Đính hạt lấp lánh", tag: "Thủ công", text: "Hạt ngọc trai được đính thủ công từng chi tiết trên phần ngực váy.", image: "gown-beaded", alt: "Chi tiết ngực váy đính hạt ngọc trai" },
  { cat: "detail", title: "Corset thêu hạt", tag: "Thủ công", text: "Phần thân váy đính hạt tỉ mỉ, ôm dáng và nổi bật dưới ánh sáng.", image: "gown-bodice", alt: "Chi tiết thân váy corset đính hạt" },
  { cat: "detail", title: "Sequin ánh kim", tag: "Lộng lẫy", text: "Sequin ánh kim lấp lánh dưới ánh đèn – lộng lẫy cho đêm tiệc cưới.", image: "gown-sequin", alt: "Vai váy sequin ánh kim" },
  { cat: "detail", title: "Ren Pháp", tag: "Chất liệu", text: "Ren Pháp mảnh với hoạ tiết hoa tinh tế.", image: "lace-texture", alt: "Cận cảnh ren Pháp hoạ tiết hoa" },
];

export type GalleryCategory = "studio" | "traditional" | "reportage" | "behind";
export const galleryTabs: { id: GalleryCategory; label: string }[] = [
  { id: "studio", label: "Studio" },
  { id: "traditional", label: "Áo dài & Á Đông" },
  { id: "reportage", label: "Phóng sự" },
  { id: "behind", label: "Hậu trường" },
];

export type GalleryItem = { image: ImageKey; alt: string; cat: GalleryCategory };
export const gallery: GalleryItem[] = [
  { cat: "studio", image: "studio-veil", alt: "Cô dâu phủ voan cầm hoa đỏ" },
  { cat: "studio", image: "studio-embrace", alt: "Cặp đôi ôm nhau trong studio" },
  { cat: "studio", image: "studio-white", alt: "Chú rể vest trắng bên cô dâu" },
  { cat: "studio", image: "studio-dance", alt: "Chú rể xoay cô dâu" },
  { cat: "studio", image: "studio-kiss-hand", alt: "Chú rể hôn tay cô dâu" },
  { cat: "studio", image: "studio-sofa", alt: "Cặp đôi trên ghế sofa kem" },
  { cat: "studio", image: "studio-window", alt: "Cô dâu bên cửa sổ lớn" },
  { cat: "studio", image: "studio-ring", alt: "Đôi bàn tay trao nhẫn cùng hoa đỏ" },
  { cat: "traditional", image: "red-pair-screen", alt: "Cặp đôi trước bình phong tre" },
  { cat: "traditional", image: "red-qipao", alt: "Cô dâu áo dài đỏ thêu" },
  { cat: "traditional", image: "red-embrace", alt: "Cặp đôi ôm nhau nền đỏ" },
  { cat: "traditional", image: "red-portrait", alt: "Chân dung cô dâu áo choàng đỏ" },
  { cat: "traditional", image: "red-groom", alt: "Chú rể áo dài đỏ" },
  { cat: "traditional", image: "red-motion", alt: "Cô dâu áo dài đỏ, nền chuyển động" },
  { cat: "reportage", image: "report-ballroom", alt: "Cô dâu chú rể giữa sảnh tiệc" },
  { cat: "reportage", image: "report-veil-petals", alt: "Voan và cánh hoa bay trong sảnh tiệc" },
  { cat: "reportage", image: "report-confetti", alt: "Lễ vu quy với pháo giấy" },
  { cat: "reportage", image: "report-cheer", alt: "Cô dâu chú rể nâng ly" },
  { cat: "reportage", image: "report-car", alt: "Khoảnh khắc trong xe hoa" },
  { cat: "reportage", image: "report-ring", alt: "Cặp đôi khoe nhẫn cưới" },
  { cat: "behind", image: "makeup-bride", alt: "Chuẩn bị váy cho cô dâu" },
  { cat: "behind", image: "bts-camera", alt: "Nhiếp ảnh gia đang làm việc" },
  { cat: "behind", image: "bts-lace-hands", alt: "Chỉnh chi tiết ren trên váy" },
  { cat: "behind", image: "store-staff", alt: "Stylist chọn váy tại tiệm" },
  { cat: "behind", image: "bts-outdoor", alt: "Chụp ngoại cảnh giữa vườn" },
  { cat: "behind", image: "store-fitting", alt: "Cô dâu thử váy cùng người thân" },
];

export type Step = { no: string; title: string; short: string; text: string; image: ImageKey; alt: string };
export const process: Step[] = [
  { no: "01", title: "Tư vấn & đặt lịch", short: "Tư vấn", text: "Chia sẻ mong muốn, ngân sách và ngày cưới. Joyce gợi ý gói dịch vụ phù hợp nhất với bạn.", image: "store-staff", alt: "Stylist Joyce chọn váy cưới cho cô dâu tại tiệm" },
  { no: "02", title: "Thử váy & chọn concept", short: "Thử váy", text: "Thử váy cùng stylist, chốt dáng, chất liệu và phong cách ảnh cho ngày trọng đại.", image: "store-fitting", alt: "Cô dâu thử váy cưới cùng người thân" },
  { no: "03", title: "Makeup & ngày chụp", short: "Makeup & chụp", text: "Trang điểm đồng bộ với váy, hỗ trợ tạo dáng tự nhiên và thoải mái trước ống kính.", image: "makeup-bride", alt: "Cô dâu được chỉnh váy và trang điểm trước giờ chụp" },
  { no: "04", title: "Nhận ảnh & kỷ niệm", short: "Nhận ảnh", text: "Chọn ảnh, chỉnh sửa tinh tế và nhận album trọn vẹn cảm xúc để giữ mãi về sau.", image: "studio-embrace", alt: "Cặp đôi ôm nhau trong studio sáng" },
];
