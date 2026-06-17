import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'ao-so-mi-lua-cao-cap',
    name: 'Áo Sơ Mi Lụa Cao Cấp',
    price: 2450000,
    description: 'Được chế tác từ lụa tơ tằm tự nhiên 100%, thiết kế sơ mi này mang lại cảm giác mềm mại tuyệt đối và độ rủ hoàn hảo. Một món đồ thiết yếu cho tủ đồ thanh lịch và vượt thời gian.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlowjfIJuGPDg-e34MzUgaDe6WoHnqYzNqIu47z5mcxcVAZ3BQfk2jiNUJo9j1Odph5I5eSF6BrLlo4y0RvpaRU2kcUn3GMXR2YgyAwhTsIcxIMhTFMyrHqOS-AqPc8IuA9ZlKFgbBjBudyy_yXiGb8lK3SaSd3yC12II5FMaPcvBkjYOPMLWhtgF9-0U69MkB1I1ikkc-0H3_wQCCldjbsD4mhf3-vBZoMKK_rILYMLfG6BWYvcz4ZCvnyCxyXw_577VDrZPOu7t9',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4PSOGZdglhtBg3VrXtRjX9nwIeGV0PlAb_ZBQD9q5ocCVIyKgO7x8lDcmny6Dl_X_uElfPAueSdjqIQPq7H1nOVB7pJI6T5bquay7k2_5JVucaK_WfqfG3swWj81DYKVETQoX8rb2wSCxijcSOLsZtdVKDgbmIKdz025zdglG4tXUm83ihkPsBqfMHpoR9C-rlwAEp60pB-3aUl_hMiYsMpUePtFl9RaIaYltLQZ2-ZqPwyvxIS6Y6PNSAn_g47n1sG6Je0rz3ImJ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmhYEadPABm_fSNm-ci9LaY2234s6FtLaR-VAhqLXcdH0cy7uCVeP8yIeaaAEn5aZVBdwMwJ1q22GTWuOxKyBBN_Vv2iyjWY_vhx4N3TcvTH6frbTdpIya6I-hen97oJaiDSahosNyxqq-D1MK-y5rOMGvMdi2gFx0WeGWEXW11TpKkBr6JtwrRRu8AdCaDlWQXrYrKmDAyl_aURjxoDp0EUrfesb9xPWazTJ0ojWVk9URsJRqm__WauVXyQifTyL0nwWA6g3hD2M3'
    ],
    category: 'shirt',
    gender: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Trắng Ngà', hex: '#FDFDFD' },
      { name: 'Đen Tuyền', hex: '#1A1A1A' },
      { name: 'Be Cát', hex: '#D2B48C' }
    ],
    details: [
      'Chất liệu: 100% Lụa Mulberry cao cấp dệt tay truyền thống.',
      'Cấu trúc: Cổ áo sơ mi cổ điển định hình sắc nét, khuy cài ẩn tinh tế tối giản hóa vẻ ngoài.',
      'Form dáng: Oversized vừa phải linh hoạt cho mọi hoạt động, tạo độ rủ mềm mại tôn vinh đường nét cơ thể.',
      'Xuất xứ: Tự hào thiết kế và chế tác thủ công tinh xảo bởi nghệ nhân tại Việt Nam.',
      'Bảo quản: Khuyến nghị giặt khô hoặc giặt nhẹ bằng tay bằng dầu gội nhẹ để lưu giữ chất lụa sáng bóng.'
    ],
    stylingTips: 'Để có vẻ ngoài công sở hiện đại, hãy phối cùng quần âu ống rộng và giày cao gót mũi nhọn. Cho một buổi tối dạo phố, bạn có thể mặc sơ vin hờ với chân váy midi lụa cùng tông để tạo hiệu ứng set đồ đồng nhất sang trọng.',
    shippingInfo: 'Miễn phí vận chuyển cho đơn hàng từ 2.000.000₫. Hỗ trợ đổi trả trong vòng 7 ngày kể từ ngày nhận hàng với sản phẩm còn nguyên tem mác.',
    inStock: true,
    isNew: true
  },
  {
    id: 'ao-khoac-wool-cau-truc',
    name: 'Áo Khoác Wool Cấu Trúc',
    price: 2450000,
    description: 'Chiếc áo khoác may đo tối giản với chất liệu len lông cừu cấu trúc tinh xảo, tạo phom dáng hộp cứng cáp thời thượng và sang trọng tối đa.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDf8Yahp38apnUGklC6At8IEdHuEZOayafcqdYt-V11n1e0qg6s2sz2wIPXu4kEO7ucAck2V666W_ROJp2zC4fP8lWZl_sHT8AJ2bCBNN6YgE1JmzemwlKUTbjLHB1lo_tUZBisoQSyBqEgpOX5L6FJzYW1uGilm_GGZ94JYebR4f2vWGEH1AlXh5VVO5_nwMwRxbbqA274vfmlK99Dy2vEQi7Ii7r9ol87iIAkenfCXtC1uw7MdG2orlbgwWwl-AzVez1kQM78Arl7'
    ],
    category: 'outerwear',
    gender: 'women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Xám Than', hex: '#4A4B4D' },
      { name: 'Đen Tuyền', hex: '#1A1A1A' }
    ],
    details: [
      'Chất liệu: 70% Len Wool cao cấp, 30% Cashmere pha sợi mềm mại.',
      'Chi tiết: Lót trong bằng lụa láng mịn tạo sự dễ chịu tối đa khi khoác ngoài.',
      'Form dáng: Cấu trúc vai tinh tế sắc sảo, khuy cài kim loại phủ đen mờ.'
    ],
    stylingTips: 'Phối khoác ngoài áo cổ lọ Cashmere và quần tây ống rộng cùng đôi boots da sành điệu để tôn chân tối đa.',
    shippingInfo: 'Miễn phí giao hàng tiêu chuẩn trên toàn quốc. Đổi size miễn phí trong 15 ngày.',
    inStock: true,
    isNew: true
  },
  {
    id: 'dam-silk-midi-thanh-lich',
    name: 'Đầm Silk Midi Thanh Lịch',
    price: 1890000,
    description: 'Sự kết hợp hoàn hảo giữa độ bay của tơ tằm nguyên bản và nét thướt tha nữ tính. Chi tiết trễ vai xếp nếp thủ công dệt nên vẻ quyến rũ vĩnh cửu.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiapH5eSrYJHxFF6eMoWHkP_aPuGRDS0BedD9QxSsWXM9DH7EA2uE_KVh8Jt23kcZhImqW7oTyC5fpLQwgoHy-KgujFfnSHmidpl0yQbIiwxoms_FGDO7BwrvaE1h_2_LZJ9q1Yb5D1W9wZTnI9foP9Nmrw9wnCOXb01s4nQ9Qjygo5r03csFcwXixx-rsbt5rl1LMvXq29UwsoHK9yMVpV-GRmFaiI0v76sEnVpIVG5qgVGmwEQfbSn2jJeU06zdZQadjleZkfGKs'
    ],
    category: 'dress',
    gender: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Trắng Kem', hex: '#FFFDD0' },
      { name: 'Be Nhạt', hex: '#F5F5DC' }
    ],
    details: [
      'Chất liệu: 100% Silk Crepe tơ tằm dệt rủ cao cấp.',
      'Phần ngực lót đệm ẩn tinh tế giúp tạo phom tôn ngực tuyệt mỹ.',
      'Khóa chìm tinh xảo phía sau kéo phom hông thon gọn vượt bậc.'
    ],
    stylingTips: 'Một đôi stiletto gót nhọn tối giản, chiếc clutch da thật đen bóng và trang sức ngọc trai trang nhã là quá đủ cho bữa tiệc tối sang trọng.',
    shippingInfo: 'Bảo quản kỹ lưỡng trong hộp quà cao cấp kèm hướng dẫn giữ nếp lụa.',
    inStock: true
  },
  {
    id: 'ao-cashmere-co-cao',
    name: 'Áo Cashmere Cổ Cao',
    price: 3200000,
    description: 'Chế tác từ sợi len Cashmere vùng Mongolia siêu mềm mại và ấm áp vượt thời gian. Thiết kế cổ lọ kinh điển là món đồ không thể thiếu khi trời chuyển lạnh.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKFeSxIWf--hb_8MOPC8HG2Tq6fLf1D1zjIKkSEm0jgmX0zQfYbKH85xWo5ophvqYwlkms-8LXhBiS3ykX6euW5m9OUuhCIHfvcXsyW4rwzDNllAUkNbklNGhNVvD6QnVGtD3lzPP87iP1CFSF8Wdmgom_fW2tWA62R6-qQ562BHY4GCAYTSIyb141S4_959dN5aFDQ1zGM1yiOqlx7XwZfqPjTK6yKKs7xYcrrgIx0E1cej86V2ckRt1A1oxhEgpDcFld1NOe_ptQ'
    ],
    category: 'outerwear',
    gender: 'women',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Đen Tuyền', hex: '#1A1A1A' },
      { name: 'Trắng Ngà', hex: '#FDFDFD' },
      { name: 'Cát Ấm', hex: '#E6D7C3' }
    ],
    details: [
      'Chất liệu: 100% Pure Mongolian Cashmere siêu nhẹ, không gây kích ứng da.',
      'Kỹ thuật dệt kim dập gân phom đứng sắc sảo không lo nhão xù.',
      'Cổ áo gấp nếp êm ái ôm nhẹ nhàng bảo vệ vùng tủy ấm áp.'
    ],
    stylingTips: 'Hãy sơ vin nhẹ với quần âu ống rộng dập ly sâu, khoác thêm blazer dạ cao cấp cho phong cách menswear thời thượng.',
    shippingInfo: 'Miễn phí giao hàng nhanh trong vòng 24h đối với khu vực nội thành.',
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'quan-tay-wide-leg-camel',
    name: 'Quần Tây Wide-Leg Camel',
    price: 1550000,
    description: 'Quần âu phom rộng cạp cao dập xếp ly sâu đầy khí chất, ứng dụng chất vải tuýt-si nhập khẩu co giãn nhẹ, giữ ly phẳng phiu suốt cả ngày dài năng động.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOv7r46uxrzXAwpBzoIyl0dpvWBouOKh4ut3k3vj-oHsJnLJA-RvWriX7cXjYmTRaiLWbIjg1_k3-2LRV1aGU4OofoN1jHJy0lKvB5aLFNiPL1S5MPaiAS7N7ZyN2u5kIJ4b9HSm3Qz9TeO97aQK3sPUQpdCpYLKqNniB1_O3Fj8LgLd-O0sBnKNudZjohMVDtimN1bv9AAmltkcYhhy39sCBQvrh3ruxc-RhBMWJ6gXNYHYrnh7gqmxXkZiQ-PFv_WvHq8GJh6b02'
    ],
    category: 'pants',
    gender: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Màu Lạc Đà', hex: '#C19A6B' },
      { name: 'Đen Tuyền', hex: '#1A1A1A' }
    ],
    details: [
      'Vải tuýt-si sợi cao cấp kết hợp dệt chéo giữ phom đứng thẳng.',
      'Cạp cao giấu khuy cài thon gọn vòng eo duyên dáng.',
      'Túi mổ hai bên sâu và tiện lợi chứa vật dụng nhỏ gọn.'
    ],
    stylingTips: 'Hãy tự tin phối cùng sơ mi lụa trắng L\'ÉLÉGANCE thắt hờ và giày gót nhọn cho khí chất nàng thơ tối giản quý phái.',
    shippingInfo: 'Hỗ trợ lên gấu quần miễn phí tại hệ thống cửa hàng flagship.',
    inStock: true
  },
  {
    id: 'ao-so-mi-cotton-cao-cap',
    name: 'Áo Sơ Mi Cotton Cao Cấp',
    price: 950000,
    description: 'Dòng sơ mi cơ bản tinh giản tuyệt đối từ cotton hữu cơ siêu dài, cho độ bóng tự nhiên, chống nhăn tự động và khả năng thấm hút cực đỉnh.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2hEO_6hfOMZ67bO_gcx_b1I7DaZMyRN42WXR2aMBEtvFDlqF4hIh08yr2krKGRTWs8bnvcjsI835UQoGRtMZE7WAWrHsCJLxl7kyI9Uf3HmjfWy1Oe1H68zcE0_scF6ol1OQFROuepz7AC1sgmnlXFSdRAn8OOSvvNb2JRqUvDLSZHc1goRw0BRBSgQYKaZz28kBCjNPTYk-s2uqIKIQeuxddcS84zxI8Tpq_XI2sd8c9GWHwwwjRohJ49PNk2DkZH97fCBki5Bqz'
    ],
    category: 'shirt',
    gender: 'unisex',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Trắng Tinh Khôi', hex: '#FFFFFF' },
      { name: 'Xanh Khói', hex: '#B2C4CF' }
    ],
    details: [
      'Chất liệu: 100% Organic Pima Cotton mềm mại quý hiếm.',
      'Thiết kế nút cài xà cừ thiên nhiên bóng bẩy cuốn hút.',
      'Đường may giấu tinh xảo mật độ 20 mũi/inch chuẩn may đo xa xỉ.'
    ],
    stylingTips: 'Phù hợp mặc trơn tối giản hay lót trong blazer dạ, áo khoác bò hay khoác hờ ngoài áo thun năng động.',
    shippingInfo: 'Sản phẩm tạm cháy hàng trên toàn quốc. Đang nhận pre-order đợt mới.',
    inStock: false
  },
  {
    id: 'denim-selvedge-dark-indigo',
    name: 'Denim Selvedge Dark Indigo',
    price: 1750000,
    description: 'Quần jeans raw denim cao cấp dệt biên đỏ Selvedge trứ danh từ vùng Okayama Nhật Bản. Chất liệu đằm chắc, tạo vết mài cá nhân hóa độc nhất qua thời gian.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCi-59eh0IKrzergom8OBrcETOl5oerkG_bdxR598sgsp6URcKL791S9H9Cn54pjGL3Wqr_3Oq-5RFG3tjanG9xFgZMWFR-XaTAMtg4a9mSt_tmFSOXep46OwrSoUcbfFCN3IVtOJfEEj3oWjg2ntyOwUhMHgXBFPX2UaWXmswNJAX6e3MJ3Q-vu82cMInh0ttfyJQyknm8YKCit6RSCRJyYG4N2X-9wzLmobS7NR5ZALM-zXjhoxJFW270xXNZ0jbBYzKuE7rXtRwS'
    ],
    category: 'pants',
    gender: 'unisex',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Xanh Chàm Đậm', hex: '#1D2A44' }
    ],
    details: [
      'Chất liệu: 100% Hard raw cotton, biên đỏ dệt cổ điển siêu bền bỉ.',
      'Cúc cài kim loại dập nổi hoạ tiết sang trọng chống rỉ sét.',
      'Phom dáng đứng, phai màu thời thượng theo bước chân của bạn.'
    ],
    stylingTips: 'Xắn nhẹ gấu quần để lộ biên đỏ cá tính, đi cùng giày boots da thật cổ lửng bụi bặm mà lịch lãm tôn dáng.',
    shippingInfo: 'Khuyến cáo không giặt nước trong 6 tháng đầu để tạo phom mài râu rồng tự nhiên nhất.',
    inStock: true
  },
  {
    id: 'ao-blazer-may-do',
    name: 'Áo Blazer May Đo',
    price: 4200000,
    description: 'Tinh hoa chế tác thủ công xa xỉ hiện hữu trong phom dáng blazer may đo sắc sảo. Từng đường khâu và nếp vai được dựng phom mút lót đệm ngực vô cùng cầu kỳ.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgdWRz32rNpttiOX_NCav-W33E6VuW0hhPW2Ti4NJ-lCNjNqCC6OIzIqUlTO3MzOQMVMamQbGsRGcgUXXDfbpOrblTrGYr3by-WxkMoYV3zxte_CrEuCP1-ch_6DfWFCjb8mqiD_81Ig8ETMZH98XE3GnM5ryisdcMZLXt8Pjvntyv3lz_YeLlmkXKz2eJOPgWwzcBCDCsZIK5W2LCCqR5zZudN-9NdZYCyICsLPcQyUrLHbxwZO9yRrYzD1RSmsgGFrbjA1gSexB0'
    ],
    category: 'blazer',
    gender: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Đen Tuyền', hex: '#1A1A1A' },
      { name: 'Xám Ghi', hex: '#8B8C8E' }
    ],
    details: [
      'Chất liệu: Wool kết cấu dệt sần đắt giá giúp bền phom tối đa.',
      'Cấu trúc ve vai nhọn quyền lực lót lông ngựa cao cấp giữ ve đứng.',
      'Khuy sừng tự nhiên nguyên khối khâu đính chỉ xích độc đáo.'
    ],
    stylingTips: 'Lựa chọn hàng đầu cho cuộc gặp đối tác hay sự kiện trang trọng. Kết hợp với sơ mi trắng tinh khôi và cà vạt lụa đen bóng.',
    shippingInfo: 'Giao kèm móc áo gỗ sồi nguyên khối và bao bọc chống bụi satin sang trọng.',
    inStock: true
  },
  {
    id: 'blazer-wool-cao-cap',
    name: 'Blazer Wool Cao Cấp',
    price: 4250000,
    description: 'Kiệt tác blazer cấu trúc mềm phóng khoáng từ sợi wool dệt siêu mịn. Sắc vàng lạc đà ấm áp khẳng định vị thế chủ nhân sành điệu, thời thượng.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBBMjhL4hCw8eTxqTxzC9pxjYN8wiHKe8fjYN8wiHKe8fjNjFbf5mi1Q2Y4ZVwEPSLLj_dZBBHSo4PJoeNwgbkm_TJp3rie3kT_ZOBe2PRWr_DA_BRhcojM1rDN1HmvRDjoy6cZ4IV4lUpVpva6ELzO78H4dGBmM32s589Sx0jHWOLpQZTQ_n_8Og2Ru4suE6YoiTrHz9h4TBZeGlWA4EGaAj9i1_wp12CSdxo4wXbX4WKjhOJRf4GAvQdBjm46YKKQpdmW8_fwOrMzPjbtmcH6l_'
    ],
    category: 'blazer',
    gender: 'unisex',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Vàng Lạc Đà', hex: '#C19A6B' }
    ],
    details: [
      'Chất liệu: 85% Merino Wool siêu hoạt tính, 15% Sợi thực vật siêu nhẹ.',
      'Cấu trúc vai gập đệm bông tối thiểu tạo độ êm ôm tự nhiên.',
      'Túi ốp mặt ngoài phóng khoáng bụi bặm đậm chất Italo-style.'
    ],
    stylingTips: 'Mix layer với áo thun trắng trơn tinh khiết cùng quần tây trắng ngà tạo nên tổng thể xa xỉ sành điệu đầy lôi cuốn.',
    shippingInfo: 'Miễn phí đổi trả hàng lỗi kỹ thuật trọn đời sản phẩm.',
    inStock: true
  },
  {
    id: 'tui-cam-tay-da-that',
    name: 'Túi Cầm Tay Da Thật',
    price: 5600000,
    description: 'Đại diện tiêu biểu cho tinh thần tối giản thuần khiết. Thiết kế hình thang kinh điển chế tác tinh xảo bằng da bò Togo nguyên miếng thượng hạng.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsR1YP5-gVMET-pEAS2yKSQF3Y9sCrstPt8B5auMmnqVLiXpbByJ3K5n_46mMwmHk-xlgwyA1qVjCIaZMuRJIcxgEIMqZw3v81G1zcgnPQ9ct-uxnk24W08juMhi9sPH2fbNzoiBt2o5WS8IBVCjzbUYiwC0xChgJuGAjKgngbC7I6_jmmN5tmXTWUTr38FM0Yd6TuVz_6jI6ftCGBdubpB78T5V47dvOrnyu9savCMjMmyyCjZvtKAYHBFJEIl6ILDz5qtzIKR6XI'
    ],
    category: 'bag',
    gender: 'women',
    sizes: ['OS'],
    colors: [
      { name: 'Đen Noir', hex: '#000000' },
      { name: 'Nâu Cognac', hex: '#9E5B3D' }
    ],
    details: [
      'Chất liệu: 100% Full-grain Togo Leather nhập khẩu từ Pháp có độ lì tự nhiên.',
      'Phụ kiện khóa cài xoay bằng đồng thau mạ vàng 18K chống xước.',
      'Quai xé may tay bằng chỉ sáp gân chắc chắn sắc nét đến từng dặm đường.'
    ],
    stylingTips: 'Tôn vinh hoàn hảo mọi phong cách, từ trang phục dạo phố tinh tế với áo sơ mi lụa cho đến đầm tiệc thanh lịch cao sang.',
    shippingInfo: 'Giao kèm bộ chăm sóc da chuyên sâu, thẻ chứng nhận xuất xứ da thật và túi vải bảo quản flannel.',
    inStock: true
  },
  {
    id: 'giay-cao-got-mui-nhon',
    name: 'Giày Cao Gót Mũi Nhọn',
    price: 3150000,
    description: 'Vẻ kiêu sa tột đỉnh ẩn chứa trong phom mũi nhọn quyến rũ. Gót đinh thanh mảnh sắc sảo dốc chuẩn mực nhân trắc học tạo sự uyển chuyển tự nhiên nhất cho phái đẹp.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyX8L0EKxNTWTlE-uMOco1YzkYFm6KfkVKzuJtXCHkM46N_oQoFaNgrWcmrXoHVLwUnjgsnb7PZdLTWvaXqyUQGNo1saOorJN6qxSsM1rC8gKJCyxH9HwyrceON3kjXmaDzbFt3khiCTrb2UxicfJJbBZgjjlXdW5ESVmL3Yivf1Wv7M9HmwwVUuJklgYvFvwzlJDxjf8P9SdJelBukYyjf_29o8JGUP4JCT7oMIAlQnKqeVUEQJssjMGgNJMwwvHHS1hKXNKIkzzS'
    ],
    category: 'shoes',
    gender: 'women',
    sizes: ['35', '36', '37', '38', '39'],
    colors: [
      { name: 'Xám Carbon', hex: '#3E3E3E' },
      { name: 'Đen Tuyền', hex: '#1A1A1A' }
    ],
    details: [
      'Chất liệu: Da dê mềm mại tuyển chọn lót trong êm ái chống phồng rộp.',
      'Đế ngoài bằng da thật ép mộc cách âm không phát tiếng ồn lớn.',
      'Chiều cao gót lý tưởng: 9cm tạo độ cong gợi cảm tôn dáng chân tuyệt mỹ.'
    ],
    stylingTips: 'Hãy phối hợp cùng đầm Silk Midi hoặc chân váy lụa để cộng hưởng bước đi thướt tha, tràn đầy sức hút quý phái.',
    shippingInfo: 'Miễn phí lót đế silicon bảo vệ chân và dán đế chống trơn chống ồn cao cấp.',
    inStock: true
  },
  {
    id: 'chan-vay-lua-xep-ly',
    name: 'Chân Váy Lụa Xếp Ly',
    price: 2890000,
    description: 'Chân váy lụa xếp ly satin tinh tế với hiệu ứng ánh sáng tự nhiên tuyệt đẹp theo từng nhịp chuyển động. Kỹ thuật xếp ly nhiệt vĩnh cửu độc quyền giúp váy không mất nếp sau giặt.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVKHSoSGqRjsG58JwVVSXxl1fUQF06P17PVA0L9I0qAvlfxtJLp-ydmGvc9YkUuTzp7QCfM_vYBdifJmNFmrglFI0EP_m9Q0noiRmWFOgt2sOAJI8EGmH9av3V7bMuWCGT2jKq5h1OjGMzGN9pqfodifWYiLB1vGlbmTTq2jERNCjV5qleSySvNEz0g5XZ5j3d2aRXtrHWSe4vc6zDrWTt5yr3sdjMNf09CcfzVuzCTbg95upabHmVvpF1zhKfCJkJCdFrObjieYap'
    ],
    category: 'dress',
    gender: 'women',
    sizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Trắng Kem', hex: '#FFFDD0' }
    ],
    details: [
      'Chất liệu: Premium Heavyweight Silk Satin có độ trơn bóng sang nét.',
      'Nếp ly sắc bén tạo chiều sâu cảm xúc dạt dào khi chuyển động.',
      'Cạp chun bản chìm co giãn êm nhẹ thoải mái và thon thả.'
    ],
    stylingTips: 'Cực kỳ tinh tế khi phối cùng sơ mi lụa cùng tông hay áo thun dệt kim cổ lọ sang trọng cho phong cách thanh tao tao nhã.',
    shippingInfo: 'Giao kèm móc treo kẹp đệm lót nhung giữ phom ly thẳng thớm.',
    inStock: true,
    isNew: true
  },
  {
    id: 'giay-cao-got-da-bong',
    name: 'Giày Cao Gót Da Bóng',
    price: 3450000,
    description: 'Mẫu stiletto thời trang đắt giá với mũi nhọn nhô kiêu hãnh chế tác từ da bóng cao cấp Patent Leather cực sang. Đường cắt uốn lượn bên sườn khơi gợi nét quyến rũ bất tận.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeN2xnG1YO_6EpmSAIt2zw5Tvdu3RcRxaFs5md319eVVYpM9Qp7_g_FGi3TscdCbRh7qs-s5T1hF8qYOcZABv4wLwVveDqxqjpcoSAexdA2NOkC5iC2ztPTcyin6hJ8hrvUHmjID45DWiN0ITLBHxC2whQ2b2MkfNPu8XrS82bV5HffXlg_hlxqV318Wz1VDOHUjUNpyUWelkS9uW6ojDzICONJpc8is91_T02D5MqK6joYM16-0R3xQjubIAPRd1t534Klo0G0SDl'
    ],
    category: 'shoes',
    gender: 'women',
    sizes: ['35', '36', '37', '38'],
    colors: [
      { name: 'Đen Bóng', hex: '#000000' }
    ],
    details: [
      'Chất liệu: Patent leather tuyển chọn cao cấp chống bám bụi nứt gãy.',
      'Gót nhọn mạ crom bạc siêu mảnh cao 10cm đầy mê hoặc.',
      'Lót gót bằng mút cao su hoạt tính phân tán trọng lực tối ưu nhất.'
    ],
    stylingTips: 'Nâng tầm mọi vóc dáng ngay khi phối layer quần jeans raw denim xắn gấu hoặc chân váy midi xếp ly sâu quyến rũ.',
    shippingInfo: 'Tặng kèm túi vải chống bám bụi bọc bóng lót satin nhung cho từng chiếc giày.',
    inStock: true
  },
  {
    id: 'ao-len-cashmere-trang',
    name: 'Áo Len Cashmere Trắng',
    price: 5100000,
    description: 'Đỉnh cao mặc ấm tinh tươm. Áo len tơ cashmere hảo hạng vùng nội mông thiết kế cổ lọ gân to siêu sang quý, bao bọc cơ thể trong sự nuông chiều dạt dào.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpNTyVwg5BX_Vndyg-8bUcQRfKA5v__mUct_wJcK2W_02OQRhQGT1-t9Fmzwf2htoK8LLuJN81aCBQlRU0PWlUDY_Hk1G6-hpaJ0kHNVqg8EEMOXy41EJHyE12SxOh42A9TgW43Vgqju8H3aSkrrGzbviRV0DX9IzQv0QPcZ3zr0HSl8GOvzmP6lHWzhuLRCBsF4lRUM1ZYYRbzdzrJbZAOFGKAXmLU53unLJbIYoKGzfmgdQAdvUC8y280ygedqsyFYpOeneWfZf'
    ],
    category: 'outerwear',
    gender: 'women',
    sizes: ['S', 'M'],
    colors: [
      { name: 'Trắng Sữa', hex: '#F3EFE0' }
    ],
    details: [
      'Chất liệu: 100% Pure Organic Cashmere dệt sợi chập bốn siêu dày dặn.',
      'Kiểu đan gân gờ nổi gấu đùi mềm lượn lách phom tinh xảo.',
      'Sản phẩm bền đẹp qua hàng thập kỷ nếu được chăm sóc thích đáng.'
    ],
    stylingTips: 'Hãy khoác hờ bờ vai tự do, hay kết hợp quần âu trắng ống loe cho phom dáng Monochromatic quý tộc vẹn toàn.',
    shippingInfo: 'Cháy hàng tạm thời. Hỗ trợ đặt chỗ trước qua Hotline CSKH VIP.',
    inStock: false
  },
  {
    id: 'quan-tay-ong-rong-beige',
    name: 'Quần Tây Ống Rộng',
    price: 1850000,
    description: 'Chiếc quần tây chất cát sạn phong cách tối giản tuyệt đối, ly gấp sâu tạo độ phồng đứng chân thẳng thanh tú hoàn hảo.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYGoo52_IOYGg1MVMmCJpjLaGSwxNYGVCmc64JLLcWhs6r28M3CbcA59ZBdrvdtjQfEqIqGq59wScUk658-kmSt6HPE3HTp2b5Hu7VmaVAIA8pmCB7_YrBwzzC9MYHj1ZBN6lJtHOL24d3XegkagN2maMYPD8ppoGgegWN8t7uN33fSI0wk9mtOt_3cf61LJzXovhqF2riDK5WVitBtdVZwteEfbmkiOc4hGGO8GoU8Z_jrmx2F6MH5emlLErJH1lK3-FuZaMirMOx'
    ],
    category: 'pants',
    gender: 'women',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Be Cát nhạt', hex: '#D2B48C' },
      { name: 'Đen Tuyền', hex: '#1A1A1A' }
    ],
    details: [
      'Chất liệu: Crepe cát dệt chéo cao cấp đứng sợi chảy mướt.',
      'Cạp lật phối chỉ may đột thủ công bọc lót nẹp hông tinh sạch.',
      'Độ dài ống chạm gót lý tưởng tôn chân cao ngút.'
    ],
    stylingTips: 'Matching hoàn mỹ với áo sơ mi lụa tơ tằm cổ bẻ nhọn hoặc áo croptop lụa đầy trẻ trung tinh sảo.',
    shippingInfo: 'Giao hàng miễn phí nội thành Hà Nội & TP. HCM trong 2h.',
    inStock: true
  }
];

export const CATEGORIES_WITH_COUNTS = [
  { id: 'all', name: 'TẤT CẢ', count: 14 },
  { id: 'shirt', name: 'ÁO SƠ MI', count: 2 },
  { id: 'dress', name: 'VÁY & ĐẦM', count: 3 },
  { id: 'pants', name: 'QUẦN TÂY & JEANS', count: 3 },
  { id: 'outerwear', name: 'ÁO KHOÁC & COAT', count: 4 },
  { id: 'shoes', name: 'GIÀY CAO GÓT', count: 2 },
  { id: 'bag', name: 'TÚI CẦM TAY', count: 1 }
];
