export const guideCategories = [
    { id: "all", name: "Tất cả", icon: "ClipboardList" },
    { id: "chuan-bi", name: "Chuẩn bị bề mặt", icon: "BrickWall" },
    { id: "thi-cong", name: "Thi công sơn", icon: "Paintbrush" },
    { id: "chon-son", name: "Chọn sơn", icon: "Target" },
    { id: "phoi-mau", name: "Phối màu", icon: "Palette" },
    { id: "xu-ly-loi", name: "Xử lý lỗi sơn", icon: "Wrench" },
    { id: "bao-quan", name: "Bảo quản", icon: "Package" },
];

export const guides = [
    {
        id: "1",
        title: "Hướng dẫn sơn tường nhà từ A-Z cho người mới",
        slug: "huong-dan-son-tuong-nha-tu-a-z",
        excerpt:
            "Hướng dẫn chi tiết từng bước sơn tường nhà đúng kỹ thuật, từ chuẩn bị bề mặt đến hoàn thiện lớp sơn phủ.",
        thumbnail: "/images/blog/guide-son-tuong.jpg",
        category: "thi-cong",
        categoryName: "Thi công sơn",
        readTime: 12,
        difficulty: "easy",       // easy | medium | hard
        views: 15200,
        publishedAt: "2024-08-15",
        author: {
            name: "KS. Nguyễn Văn A",
            avatar: "/images/authors/author-1.jpg",
            role: "Kỹ sư sơn",
        },
        tags: ["sơn tường", "sơn nội thất", "thi công", "hướng dẫn cơ bản"],
        toolsNeeded: [
            "Rulo sơn (cọ lăn) 7 inch hoặc 9 inch",
            "Cọ sơn 2-3 inch (sơn góc, viền)",
            "Khay sơn",
            "Băng keo giấy (masking tape)",
            "Giấy nhám P120, P180",
            "Bột trét tường",
            "Bay trét bột",
            "Bạt phủ / giấy lót sàn",
            "Thang nhôm",
            "Khẩu trang, găng tay",
        ],
        steps: [
            {
                order: 1,
                title: "Kiểm tra và chuẩn bị bề mặt",
                content: `Kiểm tra toàn bộ bề mặt tường. Xác định các vấn đề như: nứt, bong tróc, 
          ẩm mốc, rêu phong. Dùng bay hoặc bàn chải sắt cạo sạch lớp sơn cũ bong tróc.
          Nếu tường mới xây, cần đợi ít nhất 28 ngày để bê tông khô hoàn toàn.`,
                image: "/images/guides/step-1-chuan-bi.jpg",
                tips: [
                    "Kiểm tra độ ẩm tường bằng cách dán miếng nilon, nếu sau 24h có hơi nước thì tường chưa đủ khô",
                    "Tường mới cần chờ tối thiểu 4 tuần trước khi sơn",
                ],
                warnings: [
                    "Không sơn khi tường còn ẩm, sẽ gây bong tróc sau này",
                ],
            },
            {
                order: 2,
                title: "Xử lý vết nứt và trét bột",
                content: `Dùng bột trét tường (matit) trét kín các vết nứt, lỗ đinh, khuyết tật trên 
          tường. Trét 2-3 lớp mỏng, mỗi lớp cách nhau 2-4 giờ. Sau khi bột trét khô hoàn toàn 
          (khoảng 24 giờ), dùng giấy nhám P180 chà nhẵn bề mặt.`,
                image: "/images/guides/step-2-tret-bot.jpg",
                tips: [
                    "Trét nhiều lớp mỏng tốt hơn 1 lớp dày",
                    "Chà nhám theo chuyển động tròn đều tay",
                    "Dùng đèn chiếu nghiêng để kiểm tra bề mặt phẳng",
                ],
                warnings: [],
            },
            {
                order: 3,
                title: "Vệ sinh và che chắn",
                content: `Quét sạch bụi bột trét bằng chổi mềm hoặc khăn ẩm. Dùng băng keo giấy dán 
          viền cửa sổ, ổ điện, chân tường, những nơi không muốn dính sơn. Trải bạt phủ sàn nhà 
          và đồ nội thất.`,
                image: "/images/guides/step-3-che-chan.jpg",
                tips: [
                    "Dán băng keo thẳng, ấn chặt viền để sơn không chui vào",
                    "Tháo nắp ổ điện, công tắc trước khi sơn",
                ],
                warnings: [],
            },
            {
                order: 4,
                title: "Sơn lót (Primer)",
                content: `Khuấy đều sơn lót, pha thêm 5-10% nước sạch. Dùng cọ sơn viền góc, quanh 
          ổ điện, cửa sổ trước. Sau đó dùng rulo lăn đều sơn lót lên toàn bộ bề mặt tường. 
          Sơn lót giúp chống kiềm, tăng độ bám dính và tiết kiệm sơn phủ.`,
                image: "/images/guides/step-4-son-lot.jpg",
                tips: [
                    "Sơn lót rất quan trọng, KHÔNG được bỏ qua bước này",
                    "Lăn rulo theo hình chữ W để sơn đều",
                    "Đợi sơn lót khô 2-4 giờ trước khi sơn phủ",
                ],
                warnings: [
                    "Bỏ qua sơn lót sẽ khiến sơn phủ bong tróc, loang màu",
                ],
            },
            {
                order: 5,
                title: "Sơn phủ lớp 1",
                content: `Khuấy đều sơn phủ, pha thêm 5-10% nước sạch cho lớp đầu tiên. Sơn viền góc 
          bằng cọ trước, sau đó lăn rulo toàn bộ bề mặt. Lăn theo một hướng thống nhất, tránh 
          lăn đi lăn lại quá nhiều.`,
                image: "/images/guides/step-5-son-phu-1.jpg",
                tips: [
                    "Lăn rulo từ trên xuống dưới, phủ đều không để sót",
                    "Không nhúng quá nhiều sơn vào rulo, tránh chảy giọt",
                    "Sơn theo ánh sáng tự nhiên để dễ thấy chỗ chưa đều",
                ],
                warnings: [],
            },
            {
                order: 6,
                title: "Sơn phủ lớp 2 (hoàn thiện)",
                content: `Sau khi lớp 1 khô hoàn toàn (tối thiểu 2 giờ, tốt nhất 4 giờ), tiến hành 
          sơn lớp 2. Lớp này pha ít nước hơn (0-5%) để đạt độ phủ tốt nhất. Kỹ thuật lăn 
          tương tự lớp 1.`,
                image: "/images/guides/step-6-son-phu-2.jpg",
                tips: [
                    "Lớp 2 pha ít nước hơn lớp 1 để màu đậm và phủ tốt",
                    "Kiểm tra kỹ dưới ánh sáng trước khi sơn lớp 2",
                    "Có thể sơn lớp 3 nếu chưa đều màu",
                ],
                warnings: [
                    "Không sơn lớp 2 khi lớp 1 chưa khô, sẽ gây nhăn bề mặt",
                ],
            },
            {
                order: 7,
                title: "Hoàn thiện và vệ sinh",
                content: `Sau khi sơn khô (24 giờ), nhẹ nhàng gỡ băng keo giấy. Kiểm tra toàn bộ bề mặt, 
          sửa chữa những chỗ chưa hoàn hảo. Thu dọn bạt phủ, vệ sinh dụng cụ bằng nước sạch ngay 
          sau khi dùng.`,
                image: "/images/guides/step-7-hoan-thien.jpg",
                tips: [
                    "Gỡ băng keo khi sơn còn hơi ướt sẽ đẹp hơn",
                    "Giữ lại một ít sơn thừa để sửa chữa sau này",
                    "Rulo và cọ rửa sạch bằng nước có thể tái sử dụng",
                ],
                warnings: [],
            },
        ],
        faqs: [
            {
                q: "Tường mới xây bao lâu thì sơn được?",
                a: "Tường mới xây cần chờ tối thiểu 28 ngày (4 tuần) để bê tông khô và ổn định trước khi sơn.",
            },
            {
                q: "1 lít sơn phủ được bao nhiêu m²?",
                a: "Trung bình 1 lít sơn phủ 10-12 m²/lớp tuỳ loại sơn và bề mặt tường. Tường thô sẽ tốn sơn hơn.",
            },
            {
                q: "Có cần sơn lót không?",
                a: "Rất cần! Sơn lót giúp chống kiềm, chống ẩm, tăng độ bám dính và giúp sơn phủ lên màu đẹp, đều hơn.",
            },
            {
                q: "Sơn bao nhiêu lớp là đủ?",
                a: "Tối thiểu 1 lớp lót + 2 lớp phủ. Nếu đổi từ màu đậm sang nhạt có thể cần 3 lớp phủ.",
            },
        ],
        relatedProducts: ["1", "4"],   // product IDs
        relatedGuides: ["2", "5"],     // guide IDs
        seo: {
            title: "Hướng dẫn sơn tường nhà từ A-Z | Sơn ABC",
            description:
                "Hướng dẫn chi tiết cách sơn tường nhà đúng kỹ thuật cho người mới bắt đầu...",
        },
    },
    {
        id: "2",
        title: "Cách chọn sơn nội thất phù hợp cho từng phòng",
        slug: "cach-chon-son-noi-that-phu-hop",
        excerpt:
            "Mỗi không gian có đặc điểm riêng. Hướng dẫn chọn loại sơn, độ bóng, màu sắc phù hợp cho phòng khách, phòng ngủ, bếp, nhà vệ sinh.",
        thumbnail: "/images/blog/guide-chon-son.jpg",
        category: "chon-son",
        categoryName: "Chọn sơn",
        readTime: 8,
        difficulty: "easy",
        views: 12500,
        publishedAt: "2024-07-20",
        author: {
            name: "KTS. Trần Thị Hạnh",
            avatar: "/images/blog/author-2.jpg",
            role: "Kiến trúc sư",
        },
        tags: ["chọn sơn", "sơn nội thất", "tư vấn"],
        toolsNeeded: [],
        steps: [
            {
                order: 1,
                title: "Phòng khách - Trung tâm ngôi nhà",
                content: `Phòng khách là nơi tiếp khách, sinh hoạt chung nên cần chọn sơn bền, 
          dễ lau chùi. Nên dùng sơn cao cấp chống bám bẩn, độ bóng bán bóng (semi-gloss) 
          hoặc mờ (matt) tuỳ phong cách. Màu sáng như trắng ngà, be nhạt giúp phòng rộng hơn.`,
                image: "/images/guides/room-living.jpg",
                tips: [
                    "Sơn bán bóng dễ lau chùi hơn sơn mờ",
                    "Màu trung tính (be, xám nhạt) dễ phối đồ nội thất",
                    "Có thể sơn 1 mảng tường accent màu đậm tạo điểm nhấn",
                ],
                warnings: [],
            },
            {
                order: 2,
                title: "Phòng ngủ - Không gian thư giãn",
                content: `Phòng ngủ cần sự yên tĩnh, thư giãn. Ưu tiên sơn không mùi, kháng khuẩn. 
          Chọn độ bóng mờ (matt/flat) tạo cảm giác ấm áp. Gam màu pastel nhẹ nhàng như xanh 
          nhạt, hồng phấn, lavender rất phù hợp.`,
                image: "/images/guides/room-bedroom.jpg",
                tips: [
                    "Sơn không mùi, kháng khuẩn đặc biệt quan trọng cho phòng trẻ em",
                    "Tránh màu quá sáng hoặc quá đậm gây khó ngủ",
                    "Trần nhà nên sơn trắng để phòng thoáng",
                ],
                warnings: [],
            },
            {
                order: 3,
                title: "Nhà bếp - Chống bám bẩn là ưu tiên",
                content: `Nhà bếp tiếp xúc nhiều với dầu mỡ, hơi nước. Chọn sơn chống bám bẩn cao cấp, 
          độ bóng bán bóng hoặc bóng (gloss) để dễ lau chùi. Màu sáng giúp bếp thoáng, 
          sạch sẽ.`,
                image: "/images/guides/room-kitchen.jpg",
                tips: [
                    "Sơn bóng (gloss) dễ lau nhất nhưng lộ khuyết điểm tường",
                    "Gạch ốp tường khu bếp nấu, chỉ sơn phần tường còn lại",
                ],
                warnings: [],
            },
            {
                order: 4,
                title: "Nhà vệ sinh - Chống ẩm, chống nấm mốc",
                content: `Nhà vệ sinh có độ ẩm cao nhất trong nhà. Bắt buộc dùng sơn chống ẩm, 
          kháng khuẩn, chống nấm mốc. Sơn bán bóng hoặc bóng. Phần dưới nên ốp gạch, 
          phần trên mới sơn.`,
                image: "/images/guides/room-bathroom.jpg",
                tips: [
                    "Sơn chống thấm cho trần nhà vệ sinh tầng dưới",
                    "Đảm bảo thông gió tốt để sơn bền hơn",
                ],
                warnings: [
                    "Không dùng sơn thường cho nhà vệ sinh, sẽ bong tróc nhanh",
                ],
            },
        ],
        faqs: [
            {
                q: "Sơn mờ hay bán bóng tốt hơn?",
                a: "Sơn mờ (matt) che khuyết điểm tường tốt, tạo cảm giác ấm. Sơn bán bóng dễ lau chùi hơn. Tuỳ mục đích sử dụng.",
            },
        ],
        relatedProducts: ["1", "2"],
        relatedGuides: ["1", "3"],
        seo: {
            title: "Cách chọn sơn nội thất phù hợp cho từng phòng | Sơn ABC",
            description: "Hướng dẫn chọn sơn nội thất...",
        },
    },
    {
        id: "3",
        title: "Cách xử lý tường bị ẩm mốc trước khi sơn lại",
        slug: "xu-ly-tuong-bi-am-moc-truoc-khi-son",
        excerpt:
            "Tường bị ẩm mốc là vấn đề phổ biến. Hướng dẫn cách xử lý triệt để ẩm mốc và sơn lại tường bền đẹp.",
        thumbnail: "/images/blog/guide-am-moc.jpg",
        category: "xu-ly-loi",
        categoryName: "Xử lý lỗi sơn",
        readTime: 10,
        difficulty: "medium",
        views: 18700,
        publishedAt: "2024-06-10",
        author: {
            name: "KS. Nguyễn Văn A",
            avatar: "/images/authors/author-1.jpg",
            role: "Kỹ sư sơn",
        },
        tags: ["ẩm mốc", "xử lý lỗi", "sơn lại tường"],
        toolsNeeded: [
            "Bàn chải cứng",
            "Dung dịch chống mốc / nước Javel pha loãng",
            "Găng tay cao su, khẩu trang",
            "Sơn chống thấm",
            "Sơn lót chống kiềm",
            "Sơn phủ",
        ],
        steps: [
            {
                order: 1,
                title: "Xác định nguyên nhân ẩm mốc",
                content: `Tìm và xác định nguyên nhân gây ẩm: thấm dột từ mái, thấm ngược từ nền, 
          ống nước rò rỉ, hoặc thiếu thông gió. Phải xử lý nguyên nhân gốc trước khi sơn lại.`,
                image: "/images/guides/mold-step-1.jpg",
                tips: [
                    "Nếu ẩm do thấm dột, phải sửa mái/chống thấm trước",
                    "Ẩm ngược từ nền cần xử lý chống thấm chân tường",
                ],
                warnings: [
                    "Sơn đè lên tường ẩm mốc mà không xử lý nguyên nhân sẽ bị lại ngay",
                ],
            },
            {
                order: 2,
                title: "Cạo sạch lớp sơn cũ bị mốc",
                content: `Dùng bay, bàn chải sắt cạo sạch toàn bộ lớp sơn bong tróc, mốc đen. 
          Cạo rộng hơn vùng bị mốc khoảng 20-30cm để đảm bảo sạch hoàn toàn.`,
                image: "/images/guides/mold-step-2.jpg",
                tips: [],
                warnings: [
                    "Đeo khẩu trang và găng tay khi xử lý mốc",
                    "Nấm mốc có thể gây dị ứng, hen suyễn",
                ],
            },
            {
                order: 3,
                title: "Xử lý diệt mốc",
                content: `Pha dung dịch nước Javel với nước theo tỷ lệ 1:3. Dùng bàn chải chà 
          lên vùng bị mốc, để 15-20 phút rồi rửa sạch bằng nước. Để tường khô hoàn toàn 
          (2-3 ngày). Có thể dùng dung dịch chống mốc chuyên dụng.`,
                image: "/images/guides/mold-step-3.jpg",
                tips: [
                    "Dung dịch chống mốc chuyên dụng hiệu quả hơn Javel",
                    "Đảm bảo phòng thông thoáng khi xử lý",
                ],
                warnings: [],
            },
            {
                order: 4,
                title: "Sơn chống thấm và sơn lại",
                content: `Sau khi tường khô: sơn 1 lớp chống thấm (nếu cần) → 1 lớp sơn lót chống kiềm 
          → 2 lớp sơn phủ. Chọn sơn có tính năng kháng khuẩn, chống nấm mốc.`,
                image: "/images/guides/mold-step-4.jpg",
                tips: [
                    "Sơn có chứa chất chống nấm mốc sẽ ngăn ngừa tái phát",
                    "Duy trì thông gió tốt sau khi sơn",
                ],
                warnings: [],
            },
        ],
        faqs: [
            {
                q: "Tường bị mốc có sơn đè lên được không?",
                a: "Tuyệt đối không! Phải xử lý sạch mốc và khô hoàn toàn rồi mới sơn lại, nếu không mốc sẽ xuyên qua lớp sơn mới.",
            },
        ],
        relatedProducts: ["3"],
        relatedGuides: ["1", "4"],
        seo: {
            title: "Xử lý tường ẩm mốc trước khi sơn lại | Sơn ABC",
            description: "Hướng dẫn xử lý ẩm mốc...",
        },
    },
    {
        id: "4",
        title: "Hướng dẫn sơn chống thấm sân thượng đúng cách",
        slug: "huong-dan-son-chong-tham-san-thuong",
        excerpt:
            "Sân thượng là khu vực dễ bị thấm nhất. Hướng dẫn thi công sơn chống thấm từ chuẩn bị đến hoàn thiện.",
        thumbnail: "/images/blog/guide-chong-tham.jpg",
        category: "thi-cong",
        categoryName: "Thi công sơn",
        readTime: 15,
        difficulty: "hard",
        views: 22300,
        publishedAt: "2024-05-05",
        author: {
            name: "KS. Lê Văn C",
            avatar: "/images/authors/author-3.jpg",
            role: "Chuyên gia chống thấm",
        },
        tags: ["chống thấm", "sân thượng", "thi công"],
        toolsNeeded: [
            "Máy mài / đĩa cắt",
            "Rulo lông cừu",
            "Cọ sơn 3 inch",
            "Lưới gia cường (fiber mesh)",
            "Sơn chống thấm đàn hồi",
            "Sơn lót chống thấm",
        ],
        steps: [
            {
                order: 1,
                title: "Vệ sinh bề mặt sân thượng",
                content: `Quét sạch rác, bụi bẩn, rêu mốc. Dùng máy rửa áp lực hoặc chổi cứng 
          chà sạch bề mặt. Xử lý các vết nứt bằng keo chống thấm hoặc vữa chuyên dụng.`,
                image: "/images/guides/waterproof-step-1.jpg",
                tips: ["Đợi sân thượng khô ráo hoàn toàn, tránh thi công mùa mưa"],
                warnings: ["Kiểm tra dự báo thời tiết, cần ít nhất 3 ngày không mưa"],
            },
            {
                order: 2,
                title: "Xử lý vết nứt và mối nối",
                content: `Mở rộng vết nứt thành rãnh hình chữ V bằng máy mài. Làm sạch rãnh, 
          quét lớp sơn lót rồi trám bằng keo chống thấm PU. Dán lưới gia cường lên 
          các vết nứt lớn và mối nối tường-sàn.`,
                image: "/images/guides/waterproof-step-2.jpg",
                tips: ["Mối nối tường-sàn là điểm yếu nhất, cần xử lý kỹ"],
                warnings: [],
            },
            {
                order: 3,
                title: "Sơn lót chống thấm",
                content: `Quét 1 lớp sơn lót chống thấm chuyên dụng, phủ đều toàn bộ bề mặt. 
          Sơn lót giúp tăng độ bám dính cho lớp sơn chống thấm chính.`,
                image: "/images/guides/waterproof-step-3.jpg",
                tips: ["Đợi sơn lót khô 4-6 giờ trước khi sơn lớp tiếp"],
                warnings: [],
            },
            {
                order: 4,
                title: "Thi công sơn chống thấm (3 lớp)",
                content: `Sơn 3 lớp chống thấm, mỗi lớp vuông góc với lớp trước (lớp 1 dọc, 
          lớp 2 ngang, lớp 3 dọc). Mỗi lớp cách nhau 4-6 giờ. Sơn phủ lên tường 
          cao 20-30cm.`,
                image: "/images/guides/waterproof-step-4.jpg",
                tips: [
                    "3 lớp mỏng tốt hơn 1 lớp dày",
                    "Sơn vuông góc giúp kín nước tuyệt đối",
                    "Phủ lên chân tường 20-30cm",
                ],
                warnings: ["Không thi công khi trời mưa hoặc sắp mưa"],
            },
        ],
        faqs: [
            {
                q: "Sơn chống thấm bao lâu phải làm lại?",
                a: "Sơn chống thấm chất lượng tốt có tuổi thọ 5-10 năm. Nên kiểm tra định kỳ mỗi năm.",
            },
        ],
        relatedProducts: ["3"],
        relatedGuides: ["1", "3"],
        seo: {
            title: "Sơn chống thấm sân thượng đúng cách | Sơn ABC",
            description: "Hướng dẫn thi công sơn chống thấm sân thượng...",
        },
    },
    {
        id: "5",
        title: "5 cách phối màu sơn đẹp cho phòng khách",
        slug: "5-cach-phoi-mau-son-dep-phong-khach",
        excerpt:
            "Gợi ý 5 cách phối màu sơn phòng khách đẹp, hiện đại, phù hợp xu hướng 2024.",
        thumbnail: "/images/blog/guide-phoi-mau.jpg",
        category: "phoi-mau",
        categoryName: "Phối màu",
        readTime: 6,
        difficulty: "easy",
        views: 9800,
        publishedAt: "2024-09-01",
        author: {
            name: "KTS. Trần Thị Mỹ Tâm",
            avatar: "/images/blog/author-2.jpg",
            role: "Kiến trúc sư",
        },
        tags: ["phối màu", "phòng khách", "xu hướng 2024"],
        toolsNeeded: [],
        steps: [
            {
                order: 1,
                title: "Phối màu đơn sắc (Monochrome)",
                content: `Sử dụng các sắc độ khác nhau của cùng 1 gam màu. Ví dụ: tường chính xám đậm, 
          tường phụ xám nhạt, trần trắng. Tạo chiều sâu mà vẫn hài hoà.`,
                image: "/images/blog/color-mono.jpg",
                tips: ["Chọn 3 sắc độ: nhạt, trung bình, đậm"],
                warnings: [],
            },
            {
                order: 2,
                title: "Phối màu tương phản nhẹ",
                content: `Kết hợp 2 màu cạnh nhau trên vòng tròn màu sắc. Ví dụ: xanh nhạt + xanh lá bạc hà, 
          be + vàng nhạt. Tạo sự sinh động mà không quá chói.`,
                image: "/images/blog/color-analogous.jpg",
                tips: ["Dùng tỷ lệ 70-30: 70% màu chính, 30% màu phụ"],
                warnings: [],
            },
            {
                order: 3,
                title: "Tường Accent (điểm nhấn)",
                content: `Sơn 3 mặt tường màu sáng trung tính, 1 mặt tường accent màu đậm hoặc nổi bật. 
          Ví dụ: 3 tường trắng + 1 tường xanh navy, hoặc 3 tường be + 1 tường đỏ đất.`,
                image: "/images/blog/color-accent.jpg",
                tips: [
                    "Tường accent nên là tường sau sofa hoặc tường TV",
                    "Màu accent nên liên quan đến màu nội thất trong phòng",
                ],
                warnings: [],
            },
            {
                order: 4,
                title: "Phối trung tính hiện đại",
                content: `Sử dụng các tông trung tính: trắng, be, xám, greige (xám-be). Phong cách 
          minimalist, Scandinavian rất phù hợp. Thêm điểm nhấn bằng nội thất, cây xanh.`,
                image: "/images/blog/color-neutral.jpg",
                tips: ["Greige (xám pha be) là xu hướng nổi bật 2024"],
                warnings: [],
            },
            {
                order: 5,
                title: "Phối màu trần - tường sáng tạo",
                content: `Thay vì trần luôn trắng, thử sơn trần cùng màu tường hoặc đậm hơn 1 tone. 
          Tạo cảm giác ấm cúng, "ôm lấy" không gian. Đặc biệt đẹp với phòng trần cao.`,
                image: "/images/blog/color-ceiling.jpg",
                tips: ["Chỉ áp dụng cho phòng trần cao từ 3m trở lên"],
                warnings: ["Phòng trần thấp sơn trần đậm sẽ gây ngột ngạt"],
            },
        ],
        faqs: [],
        relatedProducts: ["1"],
        relatedGuides: ["2"],
        seo: {
            title: "5 cách phối màu sơn phòng khách đẹp 2024 | Sơn ABC",
            description: "Gợi ý phối màu sơn...",
        },
    },
    {
        id: "6",
        title: "Cách bảo quản sơn thừa đúng cách",
        slug: "cach-bao-quan-son-thua-dung-cach",
        excerpt:
            "Sơn thừa sau thi công nên bảo quản thế nào? Hướng dẫn lưu trữ sơn đúng cách để dùng lại sau này.",
        thumbnail: "/images/blog/guide-bao-quan.jpg",
        category: "bao-quan",
        categoryName: "Bảo quản",
        readTime: 4,
        difficulty: "easy",
        views: 5400,
        publishedAt: "2024-04-12",
        author: {
            name: "KS. Nguyễn Văn A",
            avatar: "/images/authors/author-1.jpg",
            role: "Kỹ sư sơn",
        },
        tags: ["bảo quản", "sơn thừa", "mẹo vặt"],
        toolsNeeded: [],
        steps: [
            {
                order: 1,
                title: "Đóng kín nắp thùng sơn",
                content: `Lau sạch rãnh nắp thùng sơn. Đặt miếng nilon lên miệng thùng rồi đậy nắp chặt. 
          Dùng búa cao su gõ nhẹ quanh nắp để kín hoàn toàn.`,
                image: "/images/guides/store-step-1.jpg",
                tips: ["Đặt ngược thùng sơn 1 lần để sơn bịt kín viền nắp"],
                warnings: [],
            },
            {
                order: 2,
                title: "Lưu trữ nơi mát, khô ráo",
                content: `Để thùng sơn nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. 
          Nhiệt độ lý tưởng 10-30°C. Không để gần nguồn nhiệt.`,
                image: "/images/guides/store-step-2.jpg",
                tips: [
                    "Ghi mã màu, ngày mở thùng lên nắp để tiện tra cứu",
                    "Sơn gốc nước bảo quản tốt dùng được 1-2 năm",
                ],
                warnings: ["Không để sơn ở nơi đóng băng (dưới 5°C)"],
            },
        ],
        faqs: [
            {
                q: "Sơn để bao lâu thì hết hạn?",
                a: "Sơn chưa mở: 2-3 năm. Sơn đã mở và đóng kín: 1-2 năm. Nếu sơn bị vón cục, bốc mùi hôi thì nên bỏ.",
            },
        ],
        relatedProducts: [],
        relatedGuides: ["1"],
        seo: {
            title: "Bảo quản sơn thừa đúng cách | Sơn ABC",
            description: "Hướng dẫn bảo quản sơn...",
        },
    },
];

// ======== HELPERS ========

export function getAllGuides() {
    return guides;
}

export function getGuideBySlug(slug) {
    return guides.find((g) => g.slug === slug) || null;
}

export function getGuidesByCategory(categoryId) {
    if (categoryId === "all") return guides;
    return guides.filter((g) => g.category === categoryId);
}

export function getRelatedGuides(guideId, relatedIds) {
    return guides.filter(
        (g) => g.id !== guideId && relatedIds.includes(g.id)
    );
}

export function searchGuides(query) {
    const q = query.toLowerCase();
    return guides.filter(
        (g) =>
            g.title.toLowerCase().includes(q) ||
            g.excerpt.toLowerCase().includes(q) ||
            g.tags.some((t) => t.toLowerCase().includes(q))
    );
}