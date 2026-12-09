/**
 * Znews.vn Demo Dataset
 * Realistic Vietnamese editorial content & image fallback helpers
 */

export function makeFallbackSvg(title, c1 = '#1e3c72', c2 = '#2a5298') {
  const safe = (title || 'Znews').replace(/[<>&"']/g, '').slice(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#g)"/>
    <circle cx="540" cy="70" r="90" fill="rgba(255,255,255,0.08)"/>
    <circle cx="90" cy="330" r="110" fill="rgba(255,255,255,0.06)"/>
    <text x="32" y="348" fill="rgba(255,255,255,0.9)" font-family="Arial,sans-serif" font-size="22" font-weight="bold">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function imgUrl(seed, w = 640, h = 400) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

export const ARTICLES = [
  // HERO MAIN
  {
    id: 'hero-main-1',
    section: 'hero-main',
    category: 'Kinh doanh',
    tag: 'Thương mại quốc tế',
    title: 'Việt Nam hoàn tất đàm phán hiệp định thương mại với Mỹ',
    excerpt: 'Thỏa thuận mới mở ra hành lang thuế quan ổn định, thúc đẩy xuất khẩu công nghệ cao, nông sản và thu hút dòng vốn đầu tư chất lượng cao.',
    relatedTitle: 'Mở rộng cơ hội hợp tác thiết thực giữa Việt Nam và Cộng hòa Séc',
    image: imgUrl('vietnam-trade-summit', 900, 560),
    author: 'Minh Anh',
    publishedAt: '18:10 09/12/2026',
    body: [
      'Sau nhiều vòng đàm phán kỹ thuật kéo dài, phái đoàn đàm phán hai nước đã thống nhất toàn bộ nội dung văn kiện hiệp định thương mại song phương thế hệ mới.',
      'Các chuyên gia kinh tế nhận định hiệp định không chỉ giúp hàng hóa xuất khẩu chủ lực của Việt Nam giảm bớt rào cản kỹ thuật mà còn tạo động lực chuyển dịch chuỗi cung ứng sang các lĩnh vực bán dẫn, năng lượng sạch và logistics.',
      'Bộ Công Thương sẽ phối hợp với các hiệp hội ngành hàng tổ chức chuỗi hội thảo hướng dẫn doanh nghiệp tận dụng quy tắc xuất xứ ngay trong quý I tới.'
    ]
  },
  // HERO LEFT (5 items)
  {
    id: 'hero-left-1',
    section: 'hero-left',
    category: 'Đời sống',
    title: 'Vì sao Phở Thìn vẫn đông khách dù bát 100.000 đồng bị chê đắt?',
    excerpt: 'Hương vị bò tái lăn đặc trưng cùng câu chuyện thương hiệu lâu đời giúp quán duy trì lượng khách ổn định.',
    image: imgUrl('pho-ha-noi', 320, 210),
    author: 'Thảo Vy',
    publishedAt: '17:45 09/12/2026',
    body: [
      'Dù mức giá 100.000 đồng/bát từng gây tranh luận trên mạng xã hội, nhiều thực khách vẫn sẵn sàng xếp hàng chờ thưởng thức vào mỗi buổi sáng.',
      'Đại diện cơ sở cho biết chi phí nguyên liệu thịt bò tươi, mặt bằng trung tâm và quy trình chế biến thủ công là những yếu tố cấu thành giá bán.'
    ]
  },
  {
    id: 'hero-left-2',
    section: 'hero-left',
    category: 'Thể thao',
    title: '10 ngoại binh và Việt kiều không cứu nổi đương kim á quân V.League',
    excerpt: 'Hàng thủ lỏng lẻo và lịch thi đấu dày đặc khiến đội bóng phố núi tiếp tục đánh rơi điểm số.',
    image: imgUrl('vleague-football', 320, 210),
    author: 'Quốc Bảo',
    publishedAt: '17:20 09/12/2026',
    body: [
      'Dù sở hữu lực lượng ngoại binh và cầu thủ Việt kiều đông đảo bậc nhất giải đấu, đội bóng vẫn bộc lộ nhiều khoảng trống ở khu vực trung tuyến.',
      'HLV trưởng thừa nhận đội cần thêm thời gian để các tân binh hòa nhập chiến thuật pressing tầm cao.'
    ]
  },
  {
    id: 'hero-left-3',
    section: 'hero-left',
    category: 'Xã hội',
    title: 'Chủ tịch HĐND Hà Nội chất vấn nóng Chủ tịch phường vụ vỉa hè vừa lát lại đục',
    excerpt: 'Yêu cầu làm rõ trách nhiệm phối hợp giữa các đơn vị hạ tầng điện, nước và chỉnh trang đô thị.',
    image: imgUrl('hanoi-street', 320, 210),
    author: 'Hoàng Nam',
    publishedAt: '16:55 09/12/2026',
    body: [
      'Tại phiên chất vấn chiều 9/12, vấn đề thi công thiếu đồng bộ khiến vỉa hè mới lát đá bị đào xới trở lại nhận được nhiều sự quan tâm.',
      'Lãnh đạo thành phố yêu cầu công khai lịch trình hạ ngầm cáp viễn thông trước khi phê duyệt dự án lát vỉa hè mới.'
    ]
  },
  {
    id: 'hero-left-4',
    section: 'hero-left',
    category: 'Công nghệ',
    title: 'Cầm lái Lotus Emira - xe thể thao 2 cửa giá hơn 8 tỷ đồng',
    excerpt: 'Mẫu coupe động cơ đặt giữa mang lại cảm giác lái thuần cơ khí hiếm hoi trong kỷ nguyên xe điện.',
    image: imgUrl('lotus-sports-car', 320, 210),
    author: 'Thành Đạt',
    publishedAt: '16:12 09/12/2026',
    body: [
      'Lotus Emira gây ấn tượng với thiết kế khí động học sắc sảo lấy cảm hứng từ siêu xe điện Evija.',
      'Vô-lăng trợ lực thủy lực truyền thống mang lại phản hồi mặt đường chân thực ở mọi dải tốc độ.'
    ]
  },
  {
    id: 'hero-left-5',
    section: 'hero-left',
    category: 'Thế giới',
    title: 'Châu Âu siết quy chuẩn AI trong y tế và tài chính từ đầu năm mới',
    excerpt: 'Các doanh nghiệp công nghệ phải minh bạch dữ liệu huấn luyện trước khi thương mại hóa mô hình.',
    image: imgUrl('eu-ai-regulation', 320, 210),
    author: 'Lan Phương',
    publishedAt: '15:40 09/12/2026',
    body: [
      'Ủy ban châu Âu vừa ban hành bộ hướng dẫn chi tiết cho Đạo luật AI, tập trung vào nhóm ứng dụng rủi ro cao.',
      'Các bệnh viện và ngân hàng sử dụng thuật toán chấm điểm tự động phải có cơ chế kiểm toán định kỳ.'
    ]
  },

  // HERO RIGHT (2 items)
  {
    id: 'hero-right-1',
    section: 'hero-right',
    category: 'Kinh doanh',
    title: "Cách các nhà thầu xây dựng 'nuôi' hàng chục vạn công nhân",
    excerpt: 'Bài toán giữ chân thợ lành nghề qua chế độ phúc lợi, nhà ở công nhân và đào tạo tại công trường.',
    image: imgUrl('construction-workers', 480, 320),
    author: 'Đức Minh',
    publishedAt: '17:05 09/12/2026',
    body: [
      'Khi hàng loạt dự án hạ tầng trọng điểm bước vào giai đoạn nước rút, áp lực nhân lực tại các đại công trường tăng mạnh.',
      'Nhiều tổng thầu lớn đã thiết lập khu lưu trú tiêu chuẩn, bếp ăn tập thể và thưởng tiến độ theo tuần để ổn định đội ngũ.'
    ]
  },
  {
    id: 'hero-right-2',
    section: 'hero-right',
    category: 'Công nghệ',
    title: 'Công việc nào sẽ biến mất trong 5 năm tới',
    excerpt: 'Báo cáo thị trường lao động toàn cầu chỉ ra sự chuyển dịch mạnh ở nhóm việc làm văn phòng lặp lại.',
    image: imgUrl('future-work-ai', 480, 320),
    author: 'Ngọc Hân',
    publishedAt: '16:30 09/12/2026',
    body: [
      'Tự động hóa quy trình và trợ lý AI đang thay đổi cấu trúc nhân sự tại nhiều tập đoàn đa quốc gia.',
      'Ngược lại, nhu cầu tuyển dụng kỹ sư dữ liệu, chuyên gia an ninh mạng và nhân lực chăm sóc sức khỏe tăng trưởng hai chữ số.'
    ]
  },

  // XUẤT BẢN CAROUSEL (8 items)
  {
    id: 'xb-1',
    section: 'xuat-ban',
    category: 'Xuất bản',
    title: 'Anne Carson - Đọc cội rễ của ngôn ngữ để chạm sâu bản chất ngôn từ',
    image: imgUrl('book-anne-carson', 360, 240),
    author: 'Thu Hà',
    publishedAt: '14:20 09/12/2026',
    body: ['Tác phẩm mới dịch của Anne Carson đưa độc giả trở về với văn học cổ điển Hy Lạp qua góc nhìn đương đại.']
  },
  {
    id: 'xb-2',
    section: 'xuat-ban',
    category: 'Xuất bản',
    title: 'TP.HCM trang bị hơn 184.000 bản sách cho cơ sở trong năm 2026',
    image: imgUrl('library-books-hcm', 360, 240),
    author: 'Gia Huy',
    publishedAt: '13:50 09/12/2026',
    body: ['Chương trình mở rộng tủ sách cộng đồng giúp học sinh vùng ven tiếp cận nguồn tri thức mới.']
  },
  {
    id: 'xb-3',
    section: 'xuat-ban',
    category: 'Sách hay',
    title: 'Bí quyết của Warren Buffett trong những lá thư gửi cổ đông',
    image: imgUrl('warren-buffett-book', 360, 240),
    author: 'Minh Khôi',
    publishedAt: '12:15 09/12/2026',
    body: ['Tuyển tập phân tích tư duy đầu tư giá trị và sự kiên nhẫn suốt hơn nửa thế kỷ của huyền thoại phố Wall.']
  },
  {
    id: 'xb-4',
    section: 'xuat-ban',
    category: 'Tác giả',
    title: 'Nhà văn trẻ và hành trình đưa văn học Việt ra hội sách Frankfurt',
    image: imgUrl('frankfurt-book-fair', 360, 240),
    author: 'Quỳnh Anh',
    publishedAt: '11:30 09/12/2026',
    body: ['Nhiều bản thảo tiểu thuyết lịch sử và tản văn đô thị đã được đối tác châu Âu quan tâm mua bản quyền.']
  },
  {
    id: 'xb-5',
    section: 'xuat-ban',
    category: 'Cuốn sách tôi đọc',
    title: 'Đọc "Nghệ thuật tối giản" giữa nhịp sống hối hả cuối năm',
    image: imgUrl('minimalist-reading', 360, 240),
    author: 'Khánh Linh',
    publishedAt: '10:45 09/12/2026',
    body: ['Cuốn sách gợi ý cách sắp xếp lại không gian sống và ưu tiên những giá trị tinh thần bền vững.']
  },
  {
    id: 'xb-6',
    section: 'xuat-ban',
    category: 'Xuất bản',
    title: 'Xu hướng sách nói tăng trưởng 45% tại thị trường Việt Nam',
    image: imgUrl('audiobook-headphones', 360, 240),
    author: 'Tuấn Kiệt',
    publishedAt: '09:30 09/12/2026',
    body: ['Người trẻ tận dụng thời gian di chuyển bằng tàu điện và xe buýt để nghe sách kỹ năng, văn học.']
  },
  {
    id: 'xb-7',
    section: 'xuat-ban',
    category: 'Sách hay',
    title: 'Bộ sách lịch sử bằng tranh thu hút hàng chục nghìn độc giả nhí',
    image: imgUrl('history-illustrated-book', 360, 240),
    author: 'Bích Ngọc',
    publishedAt: '08:40 09/12/2026',
    body: ['Hình ảnh minh họa công phu giúp các sự kiện lịch sử trở nên gần gũi và dễ ghi nhớ hơn.']
  },

  // SPOTLIGHT QUỐC PHÒNG
  {
    id: 'spot-1',
    section: 'spotlight',
    category: 'Xã hội',
    tag: 'Triển lãm Quốc phòng 2026',
    title: 'Khai mạc Triển lãm Quốc phòng quốc tế 2026 với hơn 200 gian hàng công nghệ cao',
    excerpt: 'Nhiều khí tài hiện đại, hệ thống radar và thiết bị không người lái lần đầu ra mắt công chúng.',
    bullets: [
      'Lịch trình bay biểu diễn và hướng dẫn tham quan cho người dân cuối tuần',
      'Doanh nghiệp công nghiệp quốc phòng Việt Nam ký kết nhiều hợp đồng hợp tác'
    ],
    image: imgUrl('defense-expo-2026', 640, 400),
    author: 'Văn Hùng',
    publishedAt: '15:00 09/12/2026',
    body: [
      'Triển lãm Quốc phòng quốc tế 2026 quy tụ các tập đoàn công nghiệp quốc phòng hàng đầu từ gần 30 quốc gia.',
      'Khu vực trưng bày ngoài trời giới thiệu nhiều tổ hợp kỹ thuật hiện đại cùng màn trình diễn ấn tượng.'
    ]
  },

  // VĂN HÓA ĐỌC (1 lead + 4 cards)
  {
    id: 'vhd-lead',
    section: 'vanhoadoc-lead',
    category: 'Văn hóa',
    title: 'Không gian đọc sách 24/7 giữa lòng đô thị: Điểm hẹn mới của người trẻ',
    excerpt: 'Mô hình thư phòng kết hợp cà phê yên tĩnh và kho sách tuyển chọn đang lan rộng tại Hà Nội và TP.HCM.',
    image: imgUrl('reading-space-cafe', 600, 380),
    author: 'Mai Chi',
    publishedAt: '14:00 09/12/2026',
    body: ['Nhiều bạn trẻ chọn thư phòng làm nơi học tập, làm việc từ xa và trao đổi sách cuối tuần.']
  },
  {
    id: 'vhd-1',
    section: 'vanhoadoc-grid',
    category: 'Văn hóa',
    title: 'Tủ sách gia đình thời công nghệ: Làm sao để con rời màn hình?',
    image: imgUrl('family-bookshelf', 320, 210),
    author: 'Hồng Nhung',
    publishedAt: '13:10 09/12/2026',
    body: ['Cha mẹ cùng đọc 20 phút mỗi tối là cách hiệu quả nhất hình thành thói quen đọc cho trẻ.']
  },
  {
    id: 'vhd-2',
    section: 'vanhoadoc-grid',
    category: 'Sách hay',
    title: '5 tiểu thuyết trinh thám Bắc Âu được tìm đọc nhiều nhất tháng 12',
    image: imgUrl('nordic-noir-books', 320, 210),
    author: 'Đức Anh',
    publishedAt: '12:00 09/12/2026',
    body: ['Cốt truyện chặt chẽ và không khí mùa đông đặc trưng tạo sức hút khó cưỡng cho dòng sách trinh thám.']
  },
  {
    id: 'vhd-3',
    section: 'vanhoadoc-grid',
    category: 'Văn hóa',
    title: 'Phố sách cuối tuần nhộn nhịp với chuỗi tọa đàm cùng dịch giả',
    image: imgUrl('book-street-weekend', 320, 210),
    author: 'Thanh Tâm',
    publishedAt: '11:05 09/12/2026',
    body: ['Các buổi giao lưu trực tiếp giúp độc giả hiểu thêm hậu trường chuyển ngữ những tác phẩm kinh điển.']
  },
  {
    id: 'vhd-4',
    section: 'vanhoadoc-grid',
    category: 'Sách hay',
    title: 'Kho ebook bản quyền miễn phí cho sinh viên các trường đại học',
    image: imgUrl('ebook-tablet-student', 320, 210),
    author: 'Hoàng Long',
    publishedAt: '10:10 09/12/2026',
    body: ['Hơn 15.000 đầu sách giáo trình và tham khảo đã được số hóa phục vụ nghiên cứu học thuật.']
  },

  // MULTIMEDIA BENTO (2 small + 1 big)
  {
    id: 'mm-1',
    section: 'multimedia-small',
    category: 'Đời sống',
    title: 'Toàn cảnh đại công trường metro kết nối sân bay trong những ngày cuối năm',
    image: imgUrl('metro-construction-site', 400, 250),
    author: 'Nhóm Phóng Viên',
    publishedAt: '16:00 09/12/2026',
    body: ['Hàng nghìn kỹ sư và công nhân làm việc 3 ca liên tục để hoàn thành các ga ngầm đúng tiến độ.']
  },
  {
    id: 'mm-2',
    section: 'multimedia-small',
    category: 'Công nghệ',
    title: 'Ngắm mưa sao băng lớn nhất năm vào cuối tuần này bằng mắt thường',
    image: imgUrl('meteor-shower-night', 400, 250),
    author: 'Thiên Văn',
    publishedAt: '15:20 09/12/2026',
    body: ['Thời điểm quan sát lý tưởng nhất là từ 1h đến 4h sáng tại khu vực ít ánh sáng đô thị.']
  },
  {
    id: 'mm-big',
    section: 'multimedia-big',
    category: 'Lifestyle',
    title: '48 giờ khám phá cung đường đèo mùa mây trắng vùng cao Tây Bắc',
    excerpt: 'Bộ ảnh ghi lại vẻ đẹp bình minh trên biển mây và nhịp sống yên bình nơi bản làng vùng cao.',
    image: imgUrl('northwest-mountains-clouds', 680, 420),
    author: 'Việt Hoàng',
    publishedAt: '14:40 09/12/2026',
    body: ['Những cung đường uốn lượn trong sương sớm mang đến trải nghiệm khó quên cho du khách ưa khám phá.']
  },

  // PODCAST (4 items)
  {
    id: 'pod-1',
    section: 'podcast',
    category: 'Kinh doanh',
    title: 'Làm sao quản trị tài chính cá nhân khi lãi suất biến động?',
    duration: '24:15',
    image: imgUrl('podcast-finance', 200, 200),
    author: 'Znews Podcast',
    publishedAt: '09/12/2026',
    body: ['Tập podcast phân tích nguyên tắc phân bổ quỹ dự phòng và đầu tư dài hạn an toàn.']
  },
  {
    id: 'pod-2',
    section: 'podcast',
    category: 'Đời sống',
    title: 'Áp lực đồng trang lứa của thế hệ 9x, Gen Z tại nơi công sở',
    duration: '19:40',
    image: imgUrl('podcast-genz', 200, 200),
    author: 'Znews Podcast',
    publishedAt: '08/12/2026',
    body: ['Cuộc trò chuyện cởi mở về cách đặt mục tiêu thực tế và giữ cân bằng sức khỏe tinh thần.']
  },
  {
    id: 'pod-3',
    section: 'podcast',
    category: 'Văn hóa',
    title: 'Nghe lại những bản nhạc phim Việt ghi dấu ấn một thời',
    duration: '31:05',
    image: imgUrl('podcast-music', 200, 200),
    author: 'Znews Podcast',
    publishedAt: '07/12/2026',
    body: ['Nhạc sĩ chia sẻ câu chuyện sáng tác đằng sau những giai điệu quen thuộc với nhiều thế hệ khán giả.']
  },
  {
    id: 'pod-4',
    section: 'podcast',
    category: 'Công nghệ',
    title: 'Trí tuệ nhân tạo có thực sự hiểu được cảm xúc con người?',
    duration: '27:50',
    image: imgUrl('podcast-ai-mind', 200, 200),
    author: 'Znews Podcast',
    publishedAt: '06/12/2026',
    body: ['Góc nhìn từ các chuyên gia khoa học máy tính và tâm lý học về tương tác người - máy.']
  },

  // HÀNH TRÌNH TỪ TRÁI TIM (1 lead + 2 mini)
  {
    id: 'heart-1',
    section: 'heart-lead',
    category: 'Sách hay',
    title: 'Trao tặng hàng chục nghìn đầu sách đổi đời đến sinh viên miền Trung',
    image: imgUrl('heart-journey-books', 400, 250),
    author: 'T.T',
    publishedAt: '09/12/2026',
    body: ['Hành trình tiếp tục mang những cuốn sách quý về khởi nghiệp và tư duy đến giảng đường đại học.']
  },
  {
    id: 'heart-2',
    section: 'heart-mini',
    category: 'Sách hay',
    title: 'Thư viện container tại vùng sâu vùng xa',
    image: imgUrl('library-container', 260, 170),
    author: 'T.T',
    publishedAt: '08/12/2026',
    body: ['Không gian đọc sách lưu động phục vụ hơn 1.200 học sinh mỗi tuần.']
  },
  {
    id: 'heart-3',
    section: 'heart-mini',
    category: 'Sách hay',
    title: 'Khơi dậy khát vọng lập thân qua trang sách',
    image: imgUrl('youth-reading-campus', 260, 170),
    author: 'T.T',
    publishedAt: '07/12/2026',
    body: ['Nhiều câu lạc bộ đọc sách sinh viên được thành lập và duy trì sinh hoạt định kỳ.']
  },

  // DI CHUYỂN XANH (3 items)
  {
    id: 'green-1',
    section: 'green-move',
    category: 'Công nghệ',
    title: 'Mạng lưới trạm sạc nhanh xe điện phủ kín các tuyến cao tốc trọng điểm',
    image: imgUrl('ev-charging-station', 240, 160),
    author: 'Bảo Long',
    publishedAt: '09/12/2026',
    body: ['Người dùng xe điện có thể yên tâm thực hiện các hành trình xuyên tỉnh dịp lễ Tết.']
  },
  {
    id: 'green-2',
    section: 'green-move',
    category: 'Đời sống',
    title: 'Xe buýt điện nội đô tăng chuyến giờ cao điểm giảm ùn tắc',
    image: imgUrl('electric-bus-city', 240, 160),
    author: 'Minh Thư',
    publishedAt: '08/12/2026',
    body: ['Lượng hành khách sử dụng phương tiện công cộng xanh tăng 22% so với cùng kỳ.']
  },
  {
    id: 'green-3',
    section: 'green-move',
    category: 'Công nghệ',
    title: 'Ưu đãi phí trước bạ tiếp sức thị trường ôtô năng lượng mới',
    image: imgUrl('green-car-road', 240, 160),
    author: 'Thành Đạt',
    publishedAt: '07/12/2026',
    body: ['Doanh số xe thuần điện và hybrid ghi nhận mức tăng trưởng cao nhất trong 3 năm qua.']
  },

  // TRENDING (1 lead + 4 grid)
  {
    id: 'tr-lead',
    section: 'trending-lead',
    category: 'Đời sống',
    tag: 'Thời tiết bất thường',
    title: 'Không khí lạnh tăng cường kết hợp nhiễu động gió gây mưa diện rộng',
    excerpt: 'Cơ quan khí tượng cảnh báo nền nhiệt miền Bắc giảm sâu về đêm, trong khi Nam Bộ xuất hiện mưa trái mùa cục bộ.',
    image: imgUrl('weather-rain-city', 640, 400),
    author: 'Khánh An',
    publishedAt: '17:50 09/12/2026',
    body: ['Người dân được khuyến cáo giữ ấm và theo dõi sát bản tin dự báo thời tiết trong 72 giờ tới.']
  },
  {
    id: 'tr-1',
    section: 'trending-grid',
    category: 'Công nghệ',
    title: 'Năm 2027, điện thoại thông minh có thể còn đắt hơn do giá chip nhớ',
    image: imgUrl('smartphone-chip', 320, 210),
    author: 'Sơn Tùng',
    publishedAt: '16:20 09/12/2026',
    body: ['Chi phí sản xuất bộ nhớ AI đẩy giá linh kiện di động cao cấp tăng nhẹ.']
  },
  {
    id: 'tr-2',
    section: 'trending-grid',
    category: 'Thể thao',
    title: 'MU nên mua Nusa để giải bài toán hành lang cánh trái',
    image: imgUrl('football-stadium-manchester', 320, 210),
    author: 'Quốc Bảo',
    publishedAt: '15:50 09/12/2026',
    body: ['Cầu thủ chạy cánh trẻ tuổi sở hữu tốc độ và khả năng qua người ấn tượng tại giải VĐQG.']
  },
  {
    id: 'tr-3',
    section: 'trending-grid',
    category: 'Giải trí',
    title: 'Pink ly hôn sau 20 năm cưới: Hồi kết của cuộc hôn nhân nhiều sóng gió',
    image: imgUrl('concert-singer-stage', 320, 210),
    author: 'Hà Trang',
    publishedAt: '15:10 09/12/2026',
    body: ['Nữ ca sĩ chia sẻ thông tin trên trang cá nhân và mong muốn giữ sự riêng tư cho các con.']
  },
  {
    id: 'tr-4',
    section: 'trending-grid',
    category: 'Du lịch',
    title: "'Phượt thủ đời đầu' kể Hà Giang thời vắng vẻ trước khi bùng nổ du lịch",
    image: imgUrl('ha-giang-pass', 320, 210),
    author: 'Lê Minh',
    publishedAt: '14:30 09/12/2026',
    body: ['Những cung đường đèo Mã Pí Lèng hoang sơ cách đây gần hai thập kỷ qua ký ức người đi trước.']
  },

  // KINH DOANH (1 lead + 4 grid)
  {
    id: 'kd-lead',
    section: 'kinhdoanh-lead',
    category: 'Kinh doanh',
    title: 'ADB, World Bank đồng loạt nâng dự báo tăng trưởng kinh tế Việt Nam',
    excerpt: 'Động lực đến từ sự phục hồi mạnh mẽ của xuất khẩu điện tử, tiêu dùng nội địa và giải ngân đầu tư công.',
    image: imgUrl('economy-skyline-hcmc', 640, 400),
    author: 'Hoàng Việt',
    publishedAt: '17:15 09/12/2026',
    body: ['Các tổ chức tài chính quốc tế đánh giá cao nỗ lực cải cách thủ tục và ổn định kinh tế vĩ mô của Việt Nam.']
  },
  {
    id: 'kd-1',
    section: 'kinhdoanh-grid',
    category: 'Kinh doanh',
    title: 'Chứng khoán tăng gần 30 điểm, dòng tiền ngoại trở lại nhóm ngân hàng',
    image: imgUrl('stock-market-chart', 320, 210),
    author: 'Minh Đức',
    publishedAt: '16:40 09/12/2026',
    body: ['VN-Index bứt phá mạnh mẽ trong phiên chiều với thanh khoản vượt mốc 24.000 tỷ đồng.']
  },
  {
    id: 'kd-2',
    section: 'kinhdoanh-grid',
    category: 'Kinh doanh',
    title: 'Giá căn hộ sơ cấp TP.HCM thấp nhất về dưới 39 triệu đồng/m2 ở vùng ven',
    image: imgUrl('apartment-building-hcm', 320, 210),
    author: 'Thanh Tùng',
    publishedAt: '15:35 09/12/2026',
    body: ['Nguồn cung nhà ở vừa túi tiền bắt đầu xuất hiện trở lại tại khu vực cửa ngõ phía Đông và phía Tây.']
  },
  {
    id: 'kd-3',
    section: 'kinhdoanh-grid',
    category: 'Kinh doanh',
    title: 'Samsung đốt tiền kỷ lục cho trung tâm R&D bán dẫn thế hệ mới',
    image: imgUrl('semiconductor-lab', 320, 210),
    author: 'Tuấn Anh',
    publishedAt: '14:50 09/12/2026',
    body: ['Khoản đầu tư nhằm giành lại lợi thế cạnh tranh ở tiến trình 2nm và bộ nhớ băng thông cao.']
  },
  {
    id: 'kd-4',
    section: 'kinhdoanh-grid',
    category: 'Kinh doanh',
    title: 'Doanh nghiệp bán lẻ tăng tốc chuẩn bị hàng hóa cho mùa mua sắm Tết',
    image: imgUrl('supermarket-retail', 320, 210),
    author: 'Ngọc Mai',
    publishedAt: '13:45 09/12/2026',
    body: ['Nhiều hệ thống siêu thị cam kết bình ổn giá nhóm thực phẩm thiết yếu và hàng tiêu dùng nhanh.']
  },

  // LIFESTYLE (1 lead + 4 grid)
  {
    id: 'ls-lead',
    section: 'lifestyle-lead',
    category: 'Lifestyle',
    title: 'Trào lưu chạy bộ sáng sớm và cà phê "no-laptop" của dân văn phòng',
    excerpt: 'Thay vì vội vã đến công sở, nhiều người dành 1 tiếng đầu ngày để vận động và kết nối bạn bè.',
    image: imgUrl('morning-running-park', 640, 400),
    author: 'Kỳ Duyên',
    publishedAt: '16:10 09/12/2026',
    body: ['Các câu lạc bộ chạy bộ cộng đồng giúp duy trì kỷ luật tập luyện và cải thiện năng suất làm việc.']
  },
  {
    id: 'ls-1',
    section: 'lifestyle-grid',
    category: 'Sức khỏe',
    title: '5 thói quen buổi tối giúp cải thiện chất lượng giấc ngủ sâu tự nhiên',
    image: imgUrl('sleep-wellness', 320, 210),
    author: 'Bác sĩ Minh',
    publishedAt: '15:00 09/12/2026',
    body: ['Hạn chế ánh sáng xanh trước khi ngủ 45 phút và giữ nhiệt độ phòng mát mẻ giúp cơ thể phục hồi tốt hơn.']
  },
  {
    id: 'ls-2',
    section: 'lifestyle-grid',
    category: 'Giáo dục',
    title: 'Học sinh Việt Nam giành nhiều huy chương tại kỳ thi Olympic Khoa học trẻ',
    image: imgUrl('science-olympiad-students', 320, 210),
    author: 'Thu Thảo',
    publishedAt: '14:15 09/12/2026',
    body: ['Đoàn học sinh gây ấn tượng ở cả phần thi thực hành thí nghiệm lẫn giải quyết vấn đề liên môn.']
  },
  {
    id: 'ls-3',
    section: 'lifestyle-grid',
    category: 'Du lịch',
    title: 'Đà Lạt vào mùa hoa mai anh đào nở rộ sớm thu hút khách check-in',
    image: imgUrl('dalat-cherry-blossom', 320, 210),
    author: 'Hải Đăng',
    publishedAt: '13:20 09/12/2026',
    body: ['Các tuyến đường quanh hồ Xuân Hương và khu vực Cầu Đất rực sắc hồng trong tiết trời se lạnh.']
  },
  {
    id: 'ls-4',
    section: 'lifestyle-grid',
    category: 'Lifestyle',
    title: 'Nghệ thuật bài trí bàn ăn tối giản cho căn hộ studio hiện đại',
    image: imgUrl('minimalist-dining-table', 320, 210),
    author: 'Phương Linh',
    publishedAt: '11:40 09/12/2026',
    body: ['Sử dụng gốm thủ công và ánh sáng vàng ấm tạo điểm nhấn tinh tế cho không gian nhỏ.']
  },

  // MAGAZINE (6 portrait items)
  {
    id: 'mag-1',
    section: 'magazine',
    category: 'Lifestyle',
    magTag: 'eFORMAT',
    title: 'Những người giữ lửa nghề gốm trăm năm bên bờ sông Hồng',
    image: imgUrl('pottery-artisan-portrait', 360, 540),
    author: 'Longform Znews',
    publishedAt: '09/12/2026',
    body: ['Câu chuyện về thế hệ nghệ nhân trẻ kết hợp kỹ thuật men cổ truyền với thiết kế đương đại.']
  },
  {
    id: 'mag-2',
    section: 'magazine',
    category: 'Kinh doanh',
    magTag: 'MINI MAGAZINE',
    title: 'Cuộc đua năng lượng tái tạo ngoài khơi: Cơ hội tỷ USD mới',
    image: imgUrl('offshore-wind-portrait', 360, 540),
    author: 'Longform Znews',
    publishedAt: '08/12/2026',
    body: ['Bờ biển dài và tốc độ gió ổn định giúp Việt Nam trở thành tâm điểm thu hút vốn xanh khu vực.']
  },
  {
    id: 'mag-3',
    section: 'magazine',
    category: 'Văn hóa',
    magTag: 'eFORMAT',
    title: 'Kiến trúc Đông Dương giữa lòng Sài Gòn: Ký ức qua từng ô cửa',
    image: imgUrl('saigon-heritage-building', 360, 540),
    author: 'Longform Znews',
    publishedAt: '07/12/2026',
    body: ['Những công trình hơn trăm tuổi vẫn bền bỉ đứng vững và kể câu chuyện đô thị trăm năm.']
  },
  {
    id: 'mag-4',
    section: 'magazine',
    category: 'Thể thao',
    magTag: 'SPECIAL',
    title: 'Hành trình trở lại đỉnh cao của những vận động viên sau chấn thương',
    image: imgUrl('athlete-training-portrait', 360, 540),
    author: 'Longform Znews',
    publishedAt: '06/12/2026',
    body: ['Ý chí bền bỉ và y học thể thao hiện đại giúp họ viết tiếp giấc mơ huy chương.']
  },
  {
    id: 'mag-5',
    section: 'magazine',
    category: 'Công nghệ',
    magTag: 'eFORMAT',
    title: 'Bên trong phòng thí nghiệm robot tự hành của kỹ sư Việt',
    image: imgUrl('robotics-lab-portrait', 360, 540),
    author: 'Longform Znews',
    publishedAt: '05/12/2026',
    body: ['Những chú robot giao hàng thông minh đang được thử nghiệm tại các khu công nghệ cao.']
  },
  {
    id: 'mag-6',
    section: 'magazine',
    category: 'Du lịch',
    magTag: 'MINI MAGAZINE',
    title: 'Mùa nước nổi miền Tây: Vẻ đẹp trù phú trên những dòng kênh',
    image: imgUrl('mekong-delta-river', 360, 540),
    author: 'Longform Znews',
    publishedAt: '04/12/2026',
    body: ['Chợ nổi buổi sớm mai và mùa bông điên điển vàng rực níu chân du khách phương xa.']
  }
];

export const DIRECTORY_CATEGORIES = [
  'XUẤT BẢN',
  'VĂN HÓA',
  'SÁCH HAY',
  'TÁC GIẢ',
  'CUỐN SÁCH TÔI ĐỌC',
  'CÔNG NGHỆ',
  'SỨC KHỎE',
  'GIẢI TRÍ',
  'THỂ THAO',
  'DU LỊCH',
  'ĐỜI SỐNG',
  'XÃ HỘI',
  'THẾ GIỚI',
  'GIÁO DỤC',
  'TTDN'
];

export const DIRECTORY_DATA = {
  'XUẤT BẢN': [
    'Thị trường sách cuối năm sôi động với loạt ấn phẩm lịch sử',
    'Chuyển đổi số ngành xuất bản: Từ bản in đến đa nền tảng',
    'Hội sách mùa đông thu hút hơn 50.000 lượt bạn đọc'
  ],
  'VĂN HÓA': [
    'Bảo tồn không gian di sản đô thị qua nghệ thuật sắp đặt',
    'Liên hoan phim độc lập tôn vinh các đạo diễn trẻ',
    'Sân khấu kịch thử nghiệm tìm hướng đi mới cho khán giả trẻ'
  ],
  'SÁCH HAY': [
    '10 cuốn sách kinh tế nên đọc để hiểu biến động toàn cầu',
    'Tuyển tập truyện ngắn đoạt giải thưởng văn học năm 2026',
    'Cẩm nang nuôi dạy con tự lập của chuyên gia giáo dục Nhật'
  ],
  'TÁC GIẢ': [
    'Cuộc trò chuyện cùng tác giả tiểu thuyết bán chạy nhất năm',
    'Nhà văn Nguyễn Nhật Ánh và kỷ niệm 40 năm cầm bút',
    'Góc nhìn của dịch giả trẻ về văn học châu Mỹ Latinh'
  ],
  'CUỐN SÁCH TÔI ĐỌC': [
    'Trang sách thay đổi tư duy nghề nghiệp ở tuổi 30',
    'Đọc lại "Số Đỏ" dưới góc nhìn xã hội học hiện đại',
    'Vì sao sách triết học phổ thông ngày càng được ưa chuộng?'
  ],
  'CÔNG NGHỆ': [
    'Chip xử lý di động thế hệ mới tối ưu AI trực tiếp trên máy',
    'Cảnh báo thủ đoạn giả mạo cuộc gọi video bằng deepfake',
    'Thị trường laptop mỏng nhẹ bùng nổ với pin hơn 20 giờ'
  ],
  'SỨC KHỎE': [
    'Phòng tránh bệnh hô hấp khi thời tiết chuyển lạnh đột ngột',
    'Dinh dưỡng cân bằng cho người làm việc văn phòng ít vận động',
    'Lợi ích của việc đi bộ 30 phút mỗi ngày với tim mạch'
  ],
  'GIẢI TRÍ': [
    'Phim Việt doanh thu trăm tỷ tạo hiệu ứng lan tỏa tại rạp',
    'Đêm nhạc ngoài trời quy tụ hàng chục nghìn khán giả trẻ',
    'Xu hướng thời trang thảm đỏ tối giản lên ngôi cuối năm'
  ],
  'THỂ THAO': [
    'Đội tuyển Việt Nam tích cực rèn quân chuẩn bị giải khu vực',
    'Cuộc đua vô địch Ngoại hạng Anh bước vào chặng nước rút',
    'Giải marathon quốc tế ghi nhận kỷ lục số lượng VĐV tham dự'
  ],
  'DU LỊCH': [
    'Khám phá hang động kỳ vĩ tại Quảng Bình mùa khô',
    'Du lịch đường sắt cao cấp hút khách quốc tế dịp cuối năm',
    'Top 5 điểm săn mây đẹp nhất miền Bắc tháng 12'
  ],
  'ĐỜI SỐNG': [
    'Người trẻ chuộng phong cách sống xanh, hạn chế rác thải nhựa',
    'Chợ hoa đêm những ngày giáp Tết nhộn nhịp từ nửa đêm',
    'Nghề làm bánh thủ công mang lại thu nhập ổn định dịp lễ'
  ],
  'XÃ HỘI': [
    'Đẩy nhanh tiến độ thông xe các nút giao cửa ngõ thành phố',
    'Mở rộng mạng lưới xe buýt kết nối tuyến đường sắt đô thị',
    'Tăng cường kiểm tra an toàn thực phẩm dịp cuối năm'
  ],
  'THẾ GIỚI': [
    'Kinh tế toàn cầu tìm điểm cân bằng mới trước thềm năm 2027',
    'Nhiều quốc gia đẩy mạnh đầu tư lưới điện thông minh',
    'Hội nghị khí hậu thông qua gói tài chính xanh cho các nước đang phát triển'
  ],
  'GIÁO DỤC': [
    'Đổi mới phương pháp đánh giá năng lực học sinh bậc THPT',
    'Cơ hội học bổng ngành bán dẫn và trí tuệ nhân tạo tại châu Âu',
    'Trường học tăng cường kỹ năng số và an toàn mạng cho học sinh'
  ],
  'TTDN': [
    'Doanh nghiệp Việt đẩy mạnh chuyển đổi xanh trong chuỗi cung ứng',
    'Giải pháp thanh toán không tiền mặt tiện lợi cho tiểu thương',
    'Chương trình ưu đãi tài chính hỗ trợ doanh nghiệp vừa và nhỏ'
  ]
};

export const VIDEOS = [
  {
    id: 'vid-1',
    title: 'Bên trong nhà máy sản xuất linh kiện công nghệ cao hoạt động hoàn toàn bằng robot',
    category: 'Công nghệ',
    duration: '04:32',
    views: '128K lượt xem',
    image: imgUrl('video-robot-factory', 800, 450)
  },
  {
    id: 'vid-2',
    title: 'Cận cảnh tuyến metro số 1 vận hành thử nghiệm toàn tuyến trước giờ đón khách',
    category: 'Xã hội',
    duration: '03:18',
    views: '94K lượt xem',
    image: imgUrl('video-metro-train', 800, 450)
  },
  {
    id: 'vid-3',
    title: 'Đánh giá nhanh xe thể thao 2 cửa Lotus Emira trên cung đường ven biển',
    category: 'Xe',
    duration: '06:45',
    views: '76K lượt xem',
    image: imgUrl('video-sports-car', 800, 450)
  },
  {
    id: 'vid-4',
    title: 'Không khí nhộn nhịp tại phố sách cuối tuần và buổi ký tặng của tác giả trẻ',
    category: 'Xuất bản',
    duration: '02:54',
    views: '41K lượt xem',
    image: imgUrl('video-book-fair', 800, 450)
  },
  {
    id: 'vid-5',
    title: 'Bí quyết nấu phở bò gia truyền giữ hương vị suốt 40 năm giữa lòng Hà Nội',
    category: 'Ẩm thực',
    duration: '05:12',
    views: '152K lượt xem',
    image: imgUrl('video-pho-cooking', 800, 450)
  }
];
