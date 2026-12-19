(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C6_01",
    "chapter": 6,
    "level": 1,
    "topic": "Luật Thuế TNCN 109/2025/QH15 & tính chất thuế TNCN",
    "q": "Theo Luật Thuế thu nhập cá nhân mới nhất số 109/2025/QH15, thuế TNCN có đặc điểm cơ bản nào?",
    "options": [
      "Thuế lũy thoái đánh tỷ lệ cao hơn vào người có thu nhập thấp nhằm khuyến khích tăng cường tiêu dùng xã hội và hoàn toàn không xem xét đến các khoản giảm trừ gia cảnh",
      "Thuế không phân biệt cá nhân cư trú và cá nhân không cư trú, chỉ áp dụng một mức thuế suất phẳng duy nhất cho tất cả các khoản thu nhập phát sinh trong và ngoài nước",
      "Thuế trực thu có độ nhạy cảm cao, xem xét đến hoàn cảnh cá nhân thông qua giảm trừ gia cảnh và thường áp dụng biểu thuế lũy tiến từng phần cho tiền lương, tiền công",
      "Thuế gián thu đánh đồng loạt 10% lên mọi khoản chi tiêu mua sắm hàng hóa, dịch vụ của cá nhân tương tự cơ chế thu của thuế giá trị gia tăng và thuế tiêu thụ đặc biệt"
    ],
    "answer": 2,
    "explain": "Mục 1.1–1.2 Chương 6 & Luật 109/2025/QH15: Thuế TNCN là thuế trực thu nhạy cảm cao, tính đến hoàn cảnh cá nhân qua các khoản giảm trừ có tính chất xã hội và đánh theo biểu lũy tiến từng phần."
  },
  {
    "id": "C6_02",
    "chapter": 6,
    "level": 1,
    "topic": "Tiêu chí xác định cá nhân cư trú",
    "q": "Một người nước ngoài được xác định là 'cá nhân cư trú' tại Việt Nam khi thỏa mãn một trong các điều kiện nào sau đây?",
    "options": [
      "Có mặt tại Việt Nam từ 183 ngày trở lên tính trong một năm dương lịch hoặc 12 tháng liên tục kể từ ngày đầu tiên có mặt, HOẶC có nơi ở thường xuyên tại Việt Nam",
      "Chỉ cần có mặt tại Việt Nam từ 90 ngày trở lên trong năm dương lịch và ký hợp đồng lao động ngắn hạn trên 01 tháng với doanh nghiệp hoạt động tại Việt Nam",
      "Có mặt tại Việt Nam trên 300 ngày liên tục trong cùng một năm dương lịch và tuyệt đối không có bất kỳ chuyến xuất cảnh nào ra nước ngoài trong năm tính thuế",
      "Phải có quốc tịch Việt Nam hoặc được cấp thẻ thường trú hợp pháp, đồng thời sở hữu ít nhất một bất động sản đứng tên chính chủ trên lãnh thổ Việt Nam"
    ],
    "answer": 0,
    "explain": "Mục 1.3 Chương 6: Cá nhân cư trú là người có mặt tại VN >= 183 ngày trong 1 năm dương lịch hoặc 12 tháng liên tục, hoặc có nơi ở thường xuyên tại VN. Người không thỏa mãn điều kiện nào là cá nhân không cư trú."
  },
  {
    "id": "C6_03",
    "chapter": 6,
    "level": 1,
    "topic": "Mức giảm trừ gia cảnh mới từ 01/01/2026",
    "q": "Theo Luật Thuế TNCN số 109/2025/QH15 (áp dụng từ kỳ tính thuế năm 2026), mức giảm trừ gia cảnh đối với bản thân người nộp thuế và mỗi người phụ thuộc là bao nhiêu?",
    "options": [
      "Bản thân: 11 triệu đồng/tháng; Người phụ thuộc: 4,4 triệu đồng mỗi người/tháng",
      "Bản thân: 18 triệu đồng/tháng; Người phụ thuộc: 8,0 triệu đồng mỗi người/tháng",
      "Bản thân: 13 triệu đồng/tháng; Người phụ thuộc: 5,0 triệu đồng mỗi người/tháng",
      "Bản thân: 15,5 triệu đồng/tháng; Người phụ thuộc: 6,2 triệu đồng/người/tháng"
    ],
    "answer": 3,
    "explain": "Trang 90 Chương 6 & Luật 109/2025/QH15: Từ 01/01/2026, mức giảm trừ cho bản thân là 15.500.000đ/tháng (186 triệu/năm) và mỗi người phụ thuộc là 6.200.000đ/tháng."
  },
  {
    "id": "C6_04",
    "chapter": 6,
    "level": 1,
    "topic": "Biểu thuế lũy tiến từng phần 5 bậc mới (Luật 109/2025)",
    "q": "Biểu thuế lũy tiến từng phần đối với thu nhập từ tiền lương, tiền công của cá nhân cư trú theo Luật Thuế TNCN 109/2025/QH15 gồm bao nhiêu bậc và mức thuế suất thấp nhất – cao nhất là bao nhiêu?",
    "options": [
      "7 bậc, từ 5% (đến 5 triệu) đến 35% (trên 80 triệu/tháng)",
      "5 bậc, từ 5% (đến 10 triệu/tháng) đến 35% (trên 100 triệu/tháng)",
      "5 bậc, từ 5% (đến 15 triệu) đến 25% (trên 100 triệu)",
      "4 bậc, từ 10% (đến 20 triệu) đến 40% (trên 120 triệu)"
    ],
    "answer": 1,
    "explain": "Điều 9 Luật 109/2025/QH15 rút gọn biểu thuế từ 7 bậc xuống còn 5 bậc: <=10 tr (5%); >10–30 tr (10%); >30–60 tr (20%); >60–100 tr (30%); >100 tr (35%)."
  },
  {
    "id": "C6_05",
    "chapter": 6,
    "level": 1,
    "topic": "Thuế suất TNCN cá nhân không cư trú (tiền lương)",
    "q": "Cá nhân KHÔNG cư trú tại Việt Nam có thu nhập chịu thuế từ tiền lương, tiền công phát sinh tại Việt Nam phải nộp thuế TNCN theo thuế suất nào?",
    "options": [
      "Biểu thuế lũy tiến từng phần 5 bậc từ 5% đến 35% sau giảm trừ",
      "5% trên tổng thu nhập chịu thuế, được phép tính giảm trừ gia cảnh",
      "20% trên tổng thu nhập chịu thuế (không được giảm trừ gia cảnh)",
      "10% trên thu nhập tính thuế sau khi trừ giảm trừ bản thân 15,5 triệu"
    ],
    "answer": 2,
    "explain": "Mục 7.2 (trang 174): Thuế TNCN từ tiền lương, tiền công của cá nhân không cư trú = Thu nhập chịu thuế x 20%, không áp dụng giảm trừ gia cảnh."
  },
  {
    "id": "C6_06",
    "chapter": 6,
    "level": 1,
    "topic": "Ngưỡng doanh thu hộ/cá nhân kinh doanh không chịu thuế TNCN",
    "q": "Từ ngày 01/01/2026, cá nhân cư trú có hoạt động sản xuất, kinh doanh với doanh thu năm ở mức nào thì KHÔNG phải chịu thuế TNCN?",
    "options": [
      "Mọi cá nhân kinh doanh đều phải nộp thuế TNCN từ đồng doanh thu đầu tiên",
      "Doanh thu từ 100 triệu đồng/năm trở xuống",
      "Doanh thu từ 300 triệu đồng/năm trở xuống",
      "Doanh thu từ 1 tỷ đồng/năm trở xuống"
    ],
    "answer": 3,
    "explain": "Trang 49 & 83 Chương 6: Thu nhập từ sản xuất kinh doanh có doanh thu từ 1 tỷ đồng/năm trở xuống không phải chịu thuế TNCN, áp dụng từ ngày 01/01/2026."
  },
  {
    "id": "C6_07",
    "chapter": 6,
    "level": 1,
    "topic": "Thu nhập miễn thuế từ lãi tiết kiệm và kiều hối",
    "q": "Khoản thu nhập nào sau đây của cá nhân được MIỄN thuế TNCN?",
    "options": [
      "Lãi tiền gửi tại tổ chức tín dụng, lãi hợp đồng bảo hiểm nhân thọ, lãi trái phiếu Chính phủ và thu nhập từ kiều hối",
      "Tiền thưởng Tết âm lịch, tiền thưởng KPI cuối năm, phụ cấp chức vụ và hoa hồng bán hàng do công ty chi trả cho nhân viên",
      "Cổ tức nhận được từ việc nắm giữ cổ phiếu của công ty đại chúng, lợi tức chia từ phần vốn góp và thưởng bằng cổ phiếu",
      "Lãi cho doanh nghiệp hoặc cá nhân khác vay vốn theo hợp đồng vay, lãi chậm trả thương mại và thu nhập từ góp vốn hợp tác"
    ],
    "answer": 0,
    "explain": "Trang 67-69 Chương 6: Lãi tiền gửi ngân hàng/TCTD, lãi bảo hiểm nhân thọ, lãi trái phiếu Chính phủ/chính quyền địa phương, kiều hối, lương hưu BHXH được miễn thuế TNCN; còn lãi cho vay và cổ tức chịu thuế đầu tư vốn 5%."
  },
  {
    "id": "C6_08",
    "chapter": 6,
    "level": 1,
    "topic": "Thuế suất chuyển nhượng BĐS và đầu tư vốn",
    "q": "Thuế suất thuế TNCN đối với thu nhập từ đầu tư vốn và thu nhập từ chuyển nhượng bất động sản (tính trên giá chuyển nhượng) lần lượt là:",
    "options": [
      "Đầu tư vốn: 2%; Chuyển nhượng BĐS: 0,1%",
      "Đầu tư vốn: 5%; Chuyển nhượng BĐS: 2%",
      "Đầu tư vốn: 10%; Chuyển nhượng BĐS: 5%",
      "Đầu tư vốn: 20%; Chuyển nhượng BĐS: 10%"
    ],
    "answer": 1,
    "explain": "Trang 135 & 147 Chương 6: Đầu tư vốn chịu 5% trên thu nhập tính thuế; Chuyển nhượng bất động sản chịu 2% trên giá chuyển nhượng từng lần."
  },
  {
    "id": "C6_09",
    "chapter": 6,
    "level": 1,
    "topic": "Lợi tức chủ DNTN & TNHH MTV cá nhân làm chủ",
    "q": "Lợi tức mà cá nhân là chủ doanh nghiệp tư nhân hoặc chủ công ty TNHH một thành viên nhận được sau khi doanh nghiệp đã nộp thuế TNDN được xử lý thế nào về thuế TNCN?",
    "options": [
      "Phải nộp 5% thuế TNCN từ đầu tư vốn tính trên lợi tức nhận về",
      "Phải cộng vào tiền lương để tính theo biểu thuế lũy tiến 5 bậc",
      "Phải nộp 20% thuế chuyển nhượng vốn khi doanh nghiệp chia lãi",
      "Không tính vào thu nhập chịu thuế từ đầu tư vốn / được miễn thuế TNCN"
    ],
    "answer": 3,
    "explain": "Trang 33 & 77 Chương 6: Không tính vào thu nhập chịu thuế từ đầu tư vốn / miễn thuế TNCN đối với thu nhập sau khi đã nộp thuế TNDN của cá nhân là chủ DNTN, chủ công ty TNHH MTV."
  },
  {
    "id": "C6_10",
    "chapter": 6,
    "level": 2,
    "topic": "Các khoản thu nhập chịu thuế mới trong Luật 109/2025/QH15",
    "q": "Luật Thuế TNCN 109/2025/QH15 bổ sung nhóm 'thu nhập khác' nào vào đối tượng chịu thuế TNCN?",
    "options": [
      "Thu nhập từ tiền ăn trưa giữa ca theo định mức quy định, phần trả cao hơn cho giờ làm thêm ban đêm và tiền trợ cấp đám hiếu, hỉ của doanh nghiệp",
      "Tiền trợ cấp thai sản, trợ cấp ốm đau, trợ cấp tai nạn lao động, bệnh nghề nghiệp và lương hưu định kỳ do Quỹ Bảo hiểm xã hội chi trả hàng tháng",
      "Thu nhập từ chuyển nhượng tên miền quốc gia '.vn', biển số xe ô tô trúng đấu giá, tín chỉ các-bon, tài sản số và vàng miếng (từ 01/07/2026)",
      "Thu nhập từ lãi tiền gửi tiết kiệm tại ngân hàng thương mại, lãi trái phiếu Chính phủ và tiền bồi thường hợp đồng bảo hiểm nhân thọ cho cá nhân"
    ],
    "answer": 2,
    "explain": "Trang 45, 165-171 Chương 6: Luật 109/2025/QH15 bổ sung thu nhập từ TMĐT/nền tảng số, chuyển nhượng tên miền '.vn' (5% vượt 20tr), biển số xe đấu giá (5% vượt 20tr), tín chỉ các-bon (miễn lần đầu), tài sản số (0,1%) và vàng miếng (0,1% từ 01/07/2026)."
  },
  {
    "id": "C6_11",
    "chapter": 6,
    "level": 2,
    "topic": "Nâng ngưỡng miễn/không chịu thuế lên 20 triệu đồng (Luật 109/2025)",
    "q": "Theo Luật Thuế TNCN 109/2025/QH15, ngưỡng thu nhập không phải chịu thuế theo từng lần phát sinh đối với bản quyền, nhượng quyền thương mại, trúng thưởng, thừa kế và quà tặng được nâng lên mức nào?",
    "options": [
      "Phần giá trị từ 10 triệu đồng trở xuống mỗi lần (chỉ tính thuế trên phần vượt 10 triệu đồng)",
      "Phần giá trị từ 20 triệu đồng trở xuống (chỉ tính thuế trên phần vượt trên 20 triệu đồng)",
      "Phần giá trị từ 50 triệu đồng trở xuống (chỉ tính thuế đối với phần vượt trên 50 triệu đồng)",
      "Phần giá trị từ 5 triệu đồng trở xuống mỗi lần (tính thuế trên phần vượt trên 5 triệu đồng)"
    ],
    "answer": 1,
    "explain": "Trang 63, 152-168 Chương 6: Luật 109/2025/QH15 nâng ngưỡng chịu thuế từ 10 triệu lên vượt trên 20 triệu đồng cho các khoản trúng thưởng, thừa kế, quà tặng (10% phần vượt) và bản quyền, nhượng quyền thương mại, tên miền .vn, biển số xe đấu giá (5% phần vượt)."
  },
  {
    "id": "C6_12",
    "chapter": 6,
    "level": 2,
    "topic": "Giảm trừ chi phí y tế & giáo dục-đào tạo (điểm mới 2026)",
    "q": "Từ ngày 01/01/2026 theo Luật Thuế TNCN 109/2025/QH15, khoản giảm trừ mới về chi phí y tế và giáo dục - đào tạo cho người nộp thuế và mỗi người phụ thuộc được quy định tối đa là bao nhiêu?",
    "options": [
      "Chi phí y tế tối đa 23 triệu đồng/năm; chi phí giáo dục - đào tạo tối đa 24 triệu đồng/năm (tổng tối đa 47 triệu đồng/năm)",
      "Tối đa 10 triệu đồng/năm cho cả hai nhóm chi phí y tế và giáo dục cộng lại, chỉ áp dụng cho bản thân người nộp thuế cư trú",
      "Không giới hạn mức giảm trừ tối đa đối với mọi chi phí y tế và giáo dục trong hay ngoài nước miễn có đủ hóa đơn, chứng từ hợp lệ",
      "Chi phí y tế tối đa 15 triệu đồng/năm; chi phí giáo dục tối đa 15 triệu đồng/năm và chỉ áp dụng cho người lao động nước ngoài"
    ],
    "answer": 0,
    "explain": "Trang 90 Chương 6: Từ 01/01/2026 bổ sung giảm trừ chi phí y tế tối đa 23 triệu/năm (tại CSYT trong nước thuộc phạm vi danh mục BHYT chi trả) và giáo dục - đào tạo tối đa 24 triệu/năm, tổng tối đa 47 triệu/năm cho cả NNT và mỗi người phụ thuộc."
  },
  {
    "id": "C6_13",
    "chapter": 6,
    "level": 2,
    "topic": "Ưu đãi thuế TNCN công nghệ cao & quỹ mở (Luật 109/2025)",
    "q": "Chính sách ưu đãi miễn/giảm thuế TNCN mới nào được quy định tại Mục 5 Chương 6 (Luật 109/2025/QH15)?",
    "options": [
      "Miễn thuế TNCN vĩnh viễn cho cá nhân bán hàng trực tuyến và livestream có doanh thu dưới 5 tỷ đồng/năm; miễn thuế cho hoạt động cho thuê nhà ở xã hội và giảm 50% thuế cho người làm môi giới bất động sản",
      "Giảm 50% thuế TNCN cho thu nhập từ trúng thưởng xổ số, trò chơi có thưởng tại casino và quà tặng tài sản phải đăng ký; miễn thuế 03 năm cho tiền lương nhân viên kinh doanh tại doanh nghiệp khởi nghiệp",
      "Miễn thuế 05 năm cho nhân lực công nghiệp công nghệ số chất lượng cao & R&D công nghệ cao; miễn thuế chuyển nhượng chứng chỉ quỹ mở nắm giữ từ 02 năm trở lên; giảm 50% thuế lợi tức từ quỹ đầu tư CK/BĐS",
      "Miễn thuế TNCN 10 năm cho mọi giao dịch mua bán bất động sản thứ hai trở đi; giảm 50% thuế đầu tư vốn cho lãi cho doanh nghiệp vay và miễn thuế chuyển nhượng cổ phiếu thông thường giữ từ 06 tháng"
    ],
    "answer": 2,
    "explain": "Trang 81-83 Chương 6: Miễn 05 năm lương tiền công cho nhân lực công nghệ số chất lượng cao/R&D công nghệ cao; miễn thuế chuyển nhượng chứng chỉ quỹ mở giữ >= 2 năm; giảm 50% thuế lợi tức chia từ quỹ đầu tư CK, quỹ đầu tư BĐS."
  },
  {
    "id": "C6_14",
    "chapter": 6,
    "level": 2,
    "topic": "Các khoản tiền lương/phúc lợi KHÔNG tính vào TNCT",
    "q": "Khoản thu nhập nào sau đây do người sử dụng lao động chi cho người lao động KHÔNG tính vào thu nhập chịu thuế TNCN?",
    "options": [
      "Phí hội viên sân golf, thẻ tập thể thao, dịch vụ chăm sóc thẩm mỹ và phí tham gia câu lạc bộ giải trí được doanh nghiệp chi trả đứng tên đích danh cá nhân quản lý",
      "Tiền phụ cấp chức vụ, phụ cấp trách nhiệm, phụ cấp quản lý, hoa hồng môi giới bán hàng và khoản thưởng năng suất định kỳ hàng tháng chi trả trực tiếp bằng tiền mặt",
      "Tiền thưởng quý, thưởng tháng lương thứ 13 bằng tiền mặt, thưởng KPI năm và tiền thưởng cổ phiếu (ESOP) phát hành riêng lẻ cho người lao động trong doanh nghiệp",
      "Hỗ trợ khám chữa bệnh hiểm nghèo; tiền ăn giữa ca/ăn trưa; tiền chi đám hiếu, hỉ; vé máy bay khứ hồi về nước và học phí cho con của người lao động nước ngoài học tại Việt Nam"
    ],
    "answer": 3,
    "explain": "Trang 29-31 và 57-61 Chương 6: Hỗ trợ bệnh hiểm nghèo, ăn giữa ca/trưa, đám hiếu/hỉ, vé máy bay khứ hồi & học phí con người nước ngoài tại VN không tính vào TNCT; còn thưởng, phụ cấp chức vụ, phí hội viên đích danh cá nhân đều phải tính thuế."
  },
  {
    "id": "C6_15",
    "chapter": 6,
    "level": 2,
    "topic": "Khấu trừ 10% hợp đồng dưới 3 tháng / vãng lai từ 01/07/2026",
    "q": "Đối với cá nhân cư trú ký hợp đồng lao động dưới 03 tháng hoặc thu nhập vãng lai, ngưỡng chi trả mỗi lần phải khấu trừ 10% thuế TNCN tại nguồn áp dụng từ ngày 01/07/2026 là bao nhiêu?",
    "options": [
      "Khấu trừ 20% trên tổng thu nhập bất kể giá trị chi trả mỗi lần cao hay thấp",
      "Mỗi lần chi trả trên 5.000.000 đồng (nâng từ mức 2.000.000 đồng trước đây)",
      "Mỗi lần chi trả từ 2.000.000 đồng trở lên (áp dụng thống nhất không thay đổi)",
      "Mỗi lần chi trả từ 10.000.000 đồng trở lên (áp dụng từ ngày 01/07/2026)"
    ],
    "answer": 1,
    "explain": "Trang 129 Chương 6: Đối với lao động ký hợp đồng < 3 tháng, mỗi lần chi trả lương trên 5.000.000 đồng phải khấu trừ 10% thuế TNCN (từ 01/07/2026)."
  },
  {
    "id": "C6_16",
    "chapter": 6,
    "level": 2,
    "topic": "Điều kiện người phụ thuộc là con thành niên và cha mẹ/vợ chồng",
    "q": "Con từ 18 tuổi trở lên đang theo học đại học tại Việt Nam được tính là người phụ thuộc giảm trừ gia cảnh nếu đáp ứng điều kiện thu nhập nào?",
    "options": [
      "Không có thu nhập hoặc có thu nhập bình quân tháng trong năm từ tất cả các nguồn không vượt quá 1.000.000 đồng",
      "Chỉ cần xuất trình thẻ sinh viên hoặc giấy xác nhận đang theo học đại học, không xem xét mức thu nhập làm thêm",
      "Có thu nhập bình quân tháng trong năm từ tất cả các nguồn không vượt quá 5.000.000 đồng mỗi tháng dương lịch",
      "Chỉ được tính là người phụ thuộc nếu theo học tại trường đại học công lập trong nước và chưa vượt quá 22 tuổi"
    ],
    "answer": 0,
    "explain": "Trang 94-98 Chương 6: Con từ 18 tuổi trở lên học ĐH/CĐ/THCN/dạy nghề (hoặc con lớp 12 chờ kết quả T6–T9) và vợ/chồng/cha mẹ ngoài tuổi LĐ được tính là NPT nếu không có thu nhập hoặc thu nhập bình quân tháng từ tất cả các nguồn không vượt quá 1.000.000 đồng."
  },
  {
    "id": "C6_17",
    "chapter": 6,
    "level": 2,
    "topic": "Miễn thuế chuyển nhượng BĐS giữa người thân & nhà ở duy nhất",
    "q": "Trường hợp chuyển nhượng, thừa kế hoặc quà tặng bất động sản nào sau đây KHÔNG được miễn thuế TNCN theo quy định về quan hệ gia đình?",
    "options": [
      "Giữa cha chồng, mẹ chồng với con dâu hoặc bố vợ, mẹ vợ với con rể",
      "Giữa ông nội, bà nội với cháu nội hoặc ông ngoại, bà ngoại với cháu ngoại",
      "Giữa anh ruột, chị ruột, em ruột với nhau khi tặng cho hoặc thừa kế nhà đất",
      "Giữa chú ruột, bác ruột, cô ruột, cậu ruột, dì ruột với cháu ruột"
    ],
    "answer": 3,
    "explain": "Trang 65 Chương 6: Miễn thuế BĐS giữa vợ-chồng; cha mẹ đẻ/nuôi-con đẻ/nuôi; cha mẹ chồng-con dâu; bố mẹ vợ-con rể; ông bà nội/ngoại-cháu nội/ngoại; anh chị em ruột. Cô/dì/chú/bác với cháu KHÔNG nằm trong danh sách miễn thuế BĐS!"
  },
  {
    "id": "C6_18",
    "chapter": 6,
    "level": 2,
    "topic": "Thuế suất chuyển nhượng vốn góp vs chuyển nhượng chứng khoán",
    "q": "Sự khác biệt giữa cách tính thuế TNCN đối với chuyển nhượng phần vốn góp (trong công ty TNHH) và chuyển nhượng chứng khoán (cổ phiếu công ty cổ phần) của cá nhân cư trú là gì?",
    "options": [
      "Chuyển nhượng phần vốn góp tính 10% trên giá ghi hợp đồng; Chuyển nhượng chứng khoán tính 5% trên thu nhập tính thuế từng lần giao dịch",
      "Cả chuyển nhượng phần vốn góp và chuyển nhượng chứng khoán đều tính thuế 20% trên phần lãi thực tế sau khi trừ giá mua và chi phí hợp lý",
      "Chuyển nhượng vốn góp tính 20% trên thu nhập tính thuế (Giá bán - Giá mua - Chi phí); Chuyển nhượng chứng khoán tính 0,1% trên giá chuyển nhượng từng lần",
      "Cả chuyển nhượng phần vốn góp và chuyển nhượng chứng khoán đều áp dụng thuế suất cố định 0,1% trên giá chuyển nhượng, không phân biệt lãi lỗ"
    ],
    "answer": 2,
    "explain": "Trang 137 & 139 Chương 6: Chuyển nhượng phần vốn góp = 20% x (Giá chuyển nhượng - Giá mua - Chi phí liên quan); Chuyển nhượng chứng khoán = 0,1% x Giá chuyển nhượng từng lần."
  },
  {
    "id": "C6_19",
    "chapter": 6,
    "level": 2,
    "topic": "Thuế suất TNCN kinh doanh cá nhân cư trú (>1 tỷ/năm)",
    "q": "Cá nhân cư trú kinh doanh có doanh thu vượt 1 tỷ đồng/năm áp dụng mức thuế suất TNCN nào đối với nhóm 'Phân phối hàng hóa', 'Sản xuất/vận tải/dịch vụ gắn hàng hóa', 'Dịch vụ' và 'Cho thuê tài sản / nội dung thông tin số'?",
    "options": [
      "Lần lượt là 0,5%; 1,5%; 2% và 5%",
      "Lần lượt là 1,0%; 3,0%; 5,0% và 10%",
      "Lần lượt là 1,0%; 2,0%; 2,0% và 5,0%",
      "Áp dụng đồng loạt 2% cho mọi ngành nghề"
    ],
    "answer": 0,
    "explain": "Bảng trang 133 Chương 6: Phân phối/cung cấp hàng hóa 0,5%; Sản xuất/vận tải/DV gắn HH/XD có bao thầu 1,5%; Dịch vụ/XD không bao thầu 2%; Cho thuê TS/đại lý BH-xổ số-đa cấp/nội dung thông tin số 5%; Hoạt động khác 1%."
  },
  {
    "id": "C6_20",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế TNCN tháng theo biểu 5 bậc mới (ví dụ Bà C)",
    "q": "Bà C (cá nhân cư trú, không có người phụ thuộc) có thu nhập tiền lương trong tháng là 30.000.000 đồng và nộp bảo hiểm bắt buộc 10,5% trên mức lương đóng BH 26.000.000 đồng (không đóng từ thiện). Áp dụng Luật 109/2025/QH15, số thuế TNCN Bà C phải nộp trong tháng là:",
    "options": [
      "1.477.000 đồng",
      "677.000 đồng",
      "1.177.000 đồng",
      "588.500 đồng"
    ],
    "answer": 1,
    "explain": "BH bắt buộc = 10,5% x 26.000.000 = 2.730.000đ. TNTT = 30.000.000 - 2.730.000 - 15.500.000 = 11.770.000đ. Bậc 1 (10 tr x 5% = 500.000đ) + Bậc 2 (1.770.000 x 10% = 177.000đ) = 677.000 đồng (VD1 trang 112)."
  },
  {
    "id": "C6_21",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế TNCN tháng có 1 người phụ thuộc (BT1 Bà H)",
    "q": "Bà H có thu nhập từ tiền lương 45.000.000 đồng/tháng, đóng bảo hiểm bắt buộc 1.000.000 đồng/tháng và đang nuôi 1 con 20 tuổi học đại học tại Việt Nam (không có thu nhập). Áp dụng Luật 109/2025/QH15, số thuế TNCN Bà H phải nộp hàng tháng là:",
    "options": [
      "2.230.000 đồng",
      "2.350.000 đồng",
      "1.115.000 đồng",
      "1.730.000 đồng"
    ],
    "answer": 3,
    "explain": "Con 20 tuổi học ĐH không có thu nhập đủ ĐK là người phụ thuộc (6,2 triệu). TNTT = 45.000.000 - 1.000.000 - 15.500.000 - 6.200.000 = 22.300.000đ. Bậc 1: 10.000.000 x 5% = 500.000đ; Bậc 2: 12.300.000 x 10% = 1.230.000đ. Tổng = 1.730.000 đồng (BT1 trang 118)."
  },
  {
    "id": "C6_22",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế chuyển nhượng chứng khoán khi bán LỖ",
    "q": "Ông B mua cổ phiếu công ty cổ phần với giá mua 12.000.000 đồng, sau đó bán toàn bộ số cổ phiếu đó thu về 10.000.000 đồng (bị lỗ 2.000.000 đồng). Số thuế TNCN ông B phải nộp khi chuyển nhượng chứng khoán là:",
    "options": [
      "12.000 đồng",
      "0 đồng vì bán bị lỗ",
      "10.000 đồng",
      "20.000 đồng"
    ],
    "answer": 2,
    "explain": "Thuế TNCN chuyển nhượng chứng khoán tính bằng 0,1% x Giá chuyển nhượng từng lần, không phụ thuộc giao dịch lãi hay lỗ. Thuế TNCN = 10.000.000 x 0,1% = 10.000 đồng (Ví dụ trang 145)."
  },
  {
    "id": "C6_23",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế trúng thưởng nhiều tờ vé số (ngưỡng 20 triệu)",
    "q": "Một cá nhân mua 2 tờ vé số cùng mệnh giá và đều trúng giải đặc biệt với giá trị giải thưởng là 2 tỷ đồng/tờ (tổng nhận 4 tỷ đồng). Theo Luật Thuế TNCN 109/2025/QH15 (ngưỡng 20 triệu đồng/lần phát sinh), tổng số thuế TNCN phải nộp là:",
    "options": [
      "398.000.000 đồng",
      "396.000.000 đồng",
      "198.000.000 đồng",
      "400.000.000 đồng"
    ],
    "answer": 1,
    "explain": "Mỗi tờ vé số tính giảm trừ 20 triệu theo từng lần phát sinh: 1 tờ = (2.000.000.000 - 20.000.000) x 10% = 198.000.000đ. Hai tờ = 198 tr x 2 = 396.000.000 đồng (Ví dụ trang 161)."
  },
  {
    "id": "C6_24",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế TNCN bản quyền / tên miền .vn / biển số xe đấu giá",
    "q": "Ông T chuyển nhượng quyền sử dụng tên miền quốc gia Việt Nam '.vn' thu về tổng số tiền 120.000.000 đồng (trong 1 lần giao dịch). Theo Luật 109/2025/QH15, số thuế TNCN Ông T phải nộp là bao nhiêu?",
    "options": [
      "5.000.000 đồng",
      "6.000.000 đồng",
      "120.000 đồng",
      "10.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Trang 165 Chương 6: Thu nhập từ chuyển nhượng tên miền '.vn' chịu thuế suất 5% tính trên phần thu nhập vượt trên 20 triệu đồng từng lần phát sinh = (120.000.000 - 20.000.000) x 5% = 5.000.000 đồng."
  },
  {
    "id": "C6_25",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế chuyển nhượng tài sản số / vàng miếng (Luật 109/2025)",
    "q": "Theo hướng dẫn tại Chương 6 về Luật Thuế TNCN 109/2025/QH15, nếu cá nhân thực hiện chuyển nhượng tài sản số với giá trị chuyển nhượng 500.000.000 đồng (thuộc diện điều chỉnh), thuế suất và số thuế tính theo từng lần chuyển nhượng được xác định là:",
    "options": [
      "Thuế suất 10%; Số thuế = 50.000.000 đồng",
      "Thuế suất 2%; Số thuế = 10.000.000 đồng",
      "Thuế suất 5% trên phần vượt 20 triệu = 24.000.000 đồng",
      "Thuế suất 0,1%; Số thuế = 500.000 đồng"
    ],
    "answer": 3,
    "explain": "Trang 169 Chương 6: Thu nhập từ chuyển nhượng tài sản số, chuyển nhượng vàng miếng áp dụng công thức 0,1% x Giá chuyển nhượng từng lần → 500.000.000 x 0,1% = 500.000 đồng."
  },
  {
    "id": "C6_26",
    "chapter": 6,
    "level": 3,
    "topic": "Bẫy cá nhân không cư trú có người phụ thuộc (trang 177)",
    "q": "Ông C là cá nhân KHÔNG cư trú tại Việt Nam, trong tháng phát sinh tiền lương làm việc tại Việt Nam là 25.000.000 đồng. Ông C có 1 người phụ thuộc đang nuôi dưỡng và không đóng từ thiện. Số thuế TNCN Ông C phải nộp là:",
    "options": [
      "475.000 đồng",
      "5.000.000 đồng",
      "165.000 đồng",
      "660.000 đồng"
    ],
    "answer": 1,
    "explain": "Cá nhân không cư trú KHÔNG được giảm trừ gia cảnh (không trừ 15,5 tr hay 6,2 tr) và áp dụng thuế suất phẳng 20% trên thu nhập chịu thuế = 25.000.000 x 20% = 5.000.000 đồng (Bài ôn tập trang 177)."
  },
  {
    "id": "C6_27",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế chuyển nhượng BĐS đồng sở hữu",
    "q": "Hai người bạn A và B đồng sở hữu một lô đất (trên giấy chứng nhận quyền sử dụng đất không ghi rõ tỷ lệ sở hữu của từng người), nay bán với giá chuyển nhượng trên hợp đồng là 4 tỷ đồng (phù hợp bảng giá UBND tỉnh). Nghĩa vụ thuế TNCN của riêng ông A là bao nhiêu?",
    "options": [
      "0 đồng vì không xác định được tỷ lệ sở hữu",
      "80.000.000 đồng",
      "40.000.000 đồng",
      "20.000.000 đồng"
    ],
    "answer": 2,
    "explain": "Trang 150 Chương 6: Với BĐS đồng sở hữu không xác định được tỷ lệ sở hữu thì chia theo tỷ lệ bình quân từng người (mỗi người 50% = 2 tỷ). Thuế TNCN của ông A = 2 tỷ x 2% = 40.000.000 đồng."
  },
  {
    "id": "C6_28",
    "chapter": 6,
    "level": 3,
    "topic": "Tính thuế cá nhân không cư trú có thu nhập kinh doanh",
    "q": "Một cá nhân không cư trú tại Việt Nam phát sinh doanh thu kinh doanh tại Việt Nam gồm 300 triệu đồng từ bán hàng hóa và 100 triệu đồng từ cung cấp dịch vụ tư vấn. Theo mục 7.1 Chương 6, tổng số thuế TNCN phải nộp là:",
    "options": [
      "8.000.000 đồng (1% hàng hóa + 5% dịch vụ)",
      "3.500.000 đồng (0,5% hàng hóa + 2% dịch vụ)",
      "80.000.000 đồng (20% toàn bộ doanh thu)",
      "5.000.000 đồng (1% hàng hóa + 2% dịch vụ)"
    ],
    "answer": 0,
    "explain": "Mục 7.1 (trang 171): Thuế suất TNCN kinh doanh của cá nhân không cư trú là 1% đối với hàng hóa, 5% đối với dịch vụ, 2% đối với SX/XD/vận tải/khác. Thuế = 300 tr x 1% + 100 tr x 5% = 3 tr + 5 tr = 8.000.000 đồng."
  },
  {
    "id": "C6_29",
    "chapter": 6,
    "level": 4,
    "topic": "Quyết toán thuế TNCN năm có thu nhập vãng lai & hoàn thuế (BT2 Anh Bình)",
    "q": "Trong năm 2026, Anh Bình (cư trú, có 1 người phụ thuộc cả năm) có thu nhập tiền lương tại Công ty X là 350.000.000 đồng/năm, bảo hiểm bắt buộc đã trừ là 20.600.000 đồng, thu nhập vãng lai ghi nhận vào tiền lương là 30.000.000 đồng. Tổng số thuế TNCN đã bị khấu trừ tạm nộp trong năm là 48.000.000 đồng. Khi quyết toán năm, Anh Bình phải nộp thêm hay được hoàn bao nhiêu?",
    "options": [
      "Được hoàn 48.000.000 đồng (thu nhập tính thuế cả năm bằng 0 nên miễn thuế)",
      "Được hoàn 43.050.000 đồng (tổng thuế phải nộp cả năm là 4.950.000 đồng)",
      "Được hoàn 40.500.000 đồng (tổng thuế phải nộp cả năm là 7.500.000 đồng)",
      "Phải nộp thêm 4.950.000 đồng (tổng thuế phải nộp cả năm là 52.950.000 đồng)"
    ],
    "answer": 1,
    "explain": "Tổng thu nhập chịu thuế = 350 + 30 = 380 tr. Các khoản giảm trừ năm 2026: BH 20,6 tr + bản thân (15,5 x 12 = 186 tr) + 1 NPT (6,2 x 12 = 74,4 tr) = 281 tr. Thu nhập tính thuế năm = 380 - 281 = 99 tr. Theo biểu 5 bậc mới, bậc 1 năm là <= 120 tr thuế suất 5% → Thuế phải nộp cả năm = 99 tr x 5% = 4.950.000đ. Đã khấu trừ 48 tr → Được hoàn = 48.000.000 - 4.950.000 = 43.050.000 đồng (BT2 trang 127)."
  },
  {
    "id": "C6_30",
    "chapter": 6,
    "level": 4,
    "topic": "Tính thuế TNCN thu nhập cao qua 4 bậc biểu mới + quỹ hưu trí tự nguyện",
    "q": "Ông K (cá nhân cư trú, có 2 người phụ thuộc) có lương tháng 110.000.000 đồng, đóng BH bắt buộc 4.900.000 đồng/tháng và đóng quỹ hưu trí tự nguyện 1.500.000 đồng/tháng (biết mức giảm trừ quỹ hưu trí tự nguyện tối đa được trừ là 1.000.000 đồng/tháng). Thu nhập tính thuế và số thuế TNCN Ông K phải nộp tháng đó theo biểu 5 bậc mới (Luật 109/2025) là:",
    "options": [
      "TNTT = 82.400.000 đồng; Thuế TNCN = 15.220.000 đồng",
      "TNTT = 76.200.000 đồng; Thuế TNCN = 15.240.000 đồng",
      "TNTT = 75.700.000 đồng; Thuế TNCN = 13.210.000 đồng",
      "TNTT = 76.200.000 đồng; Thuế TNCN = 13.360.000 đồng"
    ],
    "answer": 3,
    "explain": "Giảm trừ: Bản thân 15,5 tr + 2 NPT (6,2 x 2 = 12,4 tr) + BH bắt buộc 4,9 tr + Quỹ hưu trí tự nguyện tối đa 1,0 tr (không trừ phần vượt 0,5 tr) = 33,8 tr. TNTT = 110 - 33,8 = 76,2 tr. Tính theo biểu 5 bậc: B1 (10 tr x 5% = 0,5 tr) + B2 (20 tr x 10% = 2,0 tr) + B3 (30 tr x 20% = 6,0 tr) + B4 (16,2 tr x 30% = 4,86 tr) = 13,36 triệu đồng (13.360.000đ)."
  },
  {
    "id": "C6_31",
    "chapter": 6,
    "level": 4,
    "topic": "Tính thuế TNCN có tiền thưởng, ăn trưa, làm thêm giờ ban đêm & giảm trừ y tế/giáo dục",
    "q": "Trong năm 2026, chị L (độc thân, không có người phụ thuộc) có tổng thu nhập nhận được gồm: Lương chính 350 triệu; Tiền ăn trưa do công ty chi 12 triệu; Phần tiền lương trả cao hơn cho giờ làm thêm ban đêm (được miễn theo quy định) là 18 triệu. Chị L đóng BH bắt buộc 25 triệu và có hóa đơn chi phí khám chữa bệnh tại bệnh viện trong nước thuộc phạm vi BHYT chi trả là 30 triệu (mức tối đa được trừ 23 triệu/năm) cùng học phí đào tạo hợp lệ của bản thân 30 triệu (mức tối đa 24 triệu/năm). Số thuế TNCN cả năm 2026 của chị L là:",
    "options": [
      "4.600.000 đồng",
      "6.100.000 đồng",
      "5.200.000 đồng",
      "3.950.000 đồng"
    ],
    "answer": 0,
    "explain": "1) Thu nhập chịu thuế = 350 triệu (tiền ăn trưa 12 tr không tính vào TNCT; phần trả cao hơn làm thêm giờ ban đêm 18 tr được miễn thuế). 2) Giảm trừ năm 2026: Bản thân 186 tr + BH bắt buộc 25 tr + Y tế tối đa 23 tr + Giáo dục tối đa 24 tr = 258 tr. 3) TNTT = 350 - 258 = 92 tr (thuộc bậc 1 <= 120 tr/năm, thuế suất 5%). 4) Thuế TNCN = 92 tr x 5% = 4.600.000 đồng."
  },
  {
    "id": "C6_32",
    "chapter": 6,
    "level": 4,
    "topic": "Tính thuế chuyển nhượng phần vốn góp trong công ty TNHH",
    "q": "Ông M góp vốn thành lập công ty TNHH với giá trị phần vốn góp ban đầu là 1.000 triệu đồng. Sau 3 năm, Ông M chuyển nhượng toàn bộ phần vốn góp này với giá 1.450 triệu đồng, chi phí hợp lý liên quan đến việc chuyển nhượng có chứng từ hợp lệ là 50 triệu đồng. Số thuế TNCN Ông M phải nộp từ chuyển nhượng phần vốn góp là:",
    "options": [
      "29.000.000 đồng",
      "90.000.000 đồng",
      "80.000.000 đồng",
      "1.450.000 đồng"
    ],
    "answer": 2,
    "explain": "Trang 137 Chương 6: Thu nhập tính thuế chuyển nhượng phần vốn góp = Giá chuyển nhượng - Giá mua - Chi phí liên quan = 1.450 - 1.000 - 50 = 400 triệu đồng. Thuế suất 20% → Thuế TNCN = 400 tr x 20% = 80.000.000 đồng."
  },
  {
    "id": "C6_33",
    "chapter": 6,
    "level": 4,
    "topic": "Tính thuế thừa kế/quà tặng tài sản phải đăng ký sở hữu vs không đăng ký",
    "q": "Trong năm, Bà N nhận 2 khoản quà tặng từ người quen (không phải người thân ruột thịt): (1) Một chiếc xe ô tô trị giá 520 triệu đồng (tài sản phải đăng ký sở hữu); (2) Một túi xách hàng hiệu trị giá 100 triệu đồng (không thuộc diện phải đăng ký sở hữu). Theo Luật Thuế TNCN 109/2025/QH15, tổng số thuế TNCN Bà N phải nộp khi nhận quà tặng là:",
    "options": [
      "52.000.000 đồng (đánh thuế 10% trên toàn bộ giá trị ô tô không trừ 20 triệu)",
      "58.000.000 đồng (đánh thuế 10% phần vượt 20 triệu của cả ô tô và túi xách)",
      "0 đồng vì tài sản tặng cho giữa cá nhân với nhau đều thuộc diện được miễn thuế",
      "50.000.000 đồng (chỉ đánh thuế 10% phần vượt 20 triệu của chiếc ô tô)"
    ],
    "answer": 3,
    "explain": "Trang 43 & 163 Chương 6: Thu nhập chịu thuế từ quà tặng chỉ áp dụng với chứng khoán, phần vốn, BĐS và TÀI SẢN KHÁC PHẢI ĐĂNG KÝ SỞ HỮU HOẶC SỬ DỤNG (như ô tô, xe máy...). Túi xách không phải đăng ký sở hữu nên không chịu thuế. Thuế cho ô tô = (520 tr - 20 tr) x 10% = 50.000.000 đồng."
  },
  {
    "id": "C6_34",
    "chapter": 6,
    "level": 4,
    "topic": "Phân biệt thu nhập hỗn hợp nhiều nguồn trong năm của cá nhân cư trú",
    "q": "Trong năm 2026, Ông P (cư trú) phát sinh các khoản thu nhập sau: (a) Cổ tức từ công ty cổ phần 100 triệu; (b) Lãi tiền gửi tiết kiệm ngân hàng 60 triệu; (c) Tiền công giảng dạy vãng lai 1 lần (hợp đồng < 3 tháng) trị giá 10 triệu; (d) Chuyển nhượng quyền sở hữu sáng chế (bản quyền) theo 1 hợp đồng trị giá 50 triệu. Tổng số thuế TNCN đã khấu trừ/tính riêng tại nguồn cho 4 khoản trên (biết khoản vãng lai khấu trừ 10% khi chi trả > 5 triệu từ 01/07/2026) là bao nhiêu?",
    "options": [
      "10.500.000 đồng",
      "7.500.000 đồng",
      "8.500.000 đồng",
      "9.000.000 đồng"
    ],
    "answer": 1,
    "explain": "(a) Cổ tức (đầu tư vốn): 100 tr x 5% = 5.000.000đ. (b) Lãi tiết kiệm ngân hàng: được MIỄN thuế = 0đ. (c) Tiền công vãng lai 10 tr (> 5 tr): khấu trừ 10% = 1.000.000đ. (d) Bản quyền 50 tr: 5% x phần vượt 20 tr = (50 - 20) tr x 5% = 1.500.000đ. Tổng cộng = 5.000.000 + 0 + 1.000.000 + 1.500.000 = 7.500.000 đồng."
  },
  {
    "id": "C6_35",
    "chapter": 6,
    "level": 1,
    "topic": "Các khoản tiền thưởng KHÔNG tính vào thu nhập chịu thuế TNCN",
    "q": "Khoản tiền thưởng nào sau đây KHÔNG tính vào thu nhập chịu thuế TNCN theo mục 3 (trang 24–25 Chương 6)?",
    "options": [
      "Tiền thưởng kèm theo danh hiệu được Nhà nước phong tặng, giải thưởng quốc gia/quốc tế được NN thừa nhận, thưởng sáng chế/phát minh được công nhận và thưởng phát hiện khai báo vi phạm pháp luật",
      "Tiền thưởng tháng lương thứ 13, thưởng KPI hoàn thành mục tiêu cuối năm, tiền thưởng nóng dự án và các khoản thưởng năng suất định kỳ do công ty chi trả theo quy chế tài chính nội bộ của doanh nghiệp",
      "Tiền thưởng doanh số bán hàng hàng quý, hoa hồng giới thiệu khách hàng mới, thưởng vượt chỉ tiêu doanh thu năm và tiền thưởng lễ Tết được doanh nghiệp chi trả bằng tiền mặt hoặc hiện vật tương đương",
      "Tiền thưởng bằng cổ phiếu (ESOP) cho nhân viên xuất sắc, quyền chọn mua cổ phiếu ưu đãi, tiền thưởng gắn với thâm niên công tác và các khoản cổ tức chia thêm từ lợi nhuận giữ lại của công ty cổ phần"
    ],
    "answer": 0,
    "explain": "Trang 24–25 Chương 6: 4 nhóm tiền thưởng không tính vào TNCT gồm: (1) danh hiệu NN phong tặng; (2) giải thưởng quốc gia/quốc tế được NN thừa nhận; (3) cải tiến kỹ thuật/sáng chế/phát minh được công nhận; (4) phát hiện, khai báo vi phạm PL."
  },
  {
    "id": "C6_36",
    "chapter": 6,
    "level": 1,
    "topic": "Phân loại thu nhập từ tiền lương, tiền công (thù lao, HĐQT, lợi ích)",
    "q": "Khoản thu nhập nào sau đây được tính vào thu nhập chịu thuế từ TIỀN LƯƠNG, TIỀN CÔNG của người lao động (mục 2.2)?",
    "options": [
      "Cổ tức chia từ cổ phần nắm giữ tại công ty đại chúng, lợi tức chia từ phần vốn góp trong công ty TNHH và lãi nhận được từ hợp đồng cho doanh nghiệp khác vay vốn",
      "Tiền trúng thưởng xổ số kiến thiết, trúng thưởng từ các chương trình khuyến mại thương mại, giải thưởng trò chơi có thưởng và các giải thưởng cuộc thi có giá trị",
      "Tiền hoa hồng đại lý/môi giới, tiền nhuận bút, tiền giảng dạy, thù lao tham gia HĐQT/Ban kiểm soát, tiền nhà ở/điện nước do người sử dụng lao động trả hộ",
      "Lợi nhuận từ việc chuyển nhượng mảnh đất, nhà ở gắn liền với đất, chuyển nhượng quyền thuê mặt bằng hoặc tài sản bất động sản thuộc quyền sử dụng hợp pháp của cá nhân"
    ],
    "answer": 2,
    "explain": "Trang 9–13 Chương 6: Thu nhập từ tiền lương, tiền công bao gồm tiền lương, thưởng, hoa hồng đại lý/môi giới, nhuận bút, giảng dạy, tham gia đề tài/dự án, thù lao HĐQT/BKS, và các lợi ích bằng tiền/không bằng tiền như nhà ở, điện nước, phí hội viên đích danh."
  },
  {
    "id": "C6_37",
    "chapter": 6,
    "level": 1,
    "topic": "Miễn thuế nhà ở duy nhất, lương hưu, học bổng, làm thêm giờ ban đêm",
    "q": "Nhóm thu nhập nào sau đây thuộc diện ĐƯỢC MIỄN thuế thu nhập cá nhân (mục 4 Chương 6)?",
    "options": [
      "Tiền lương chính thức hàng tháng vượt trên mức giảm trừ bản thân 15,5 triệu đồng, tiền phụ cấp chức vụ, phụ cấp trách nhiệm và khoản tiền thưởng năng suất hàng quý do doanh nghiệp chi trả",
      "Chuyển nhượng nhà ở/đất ở duy nhất tại Việt Nam; tiền lương hưu do Quỹ BHXH chi trả; học bổng; phần tiền lương làm việc ban đêm, làm thêm giờ và trả cho những ngày không nghỉ phép",
      "Tiền trúng thưởng chương trình khuyến mại trị giá 100 triệu đồng, tiền nhận quà tặng là xe ô tô trị giá trên 20 triệu đồng và thu nhập từ chuyển nhượng phần vốn góp có phát sinh lãi thực tế",
      "Tiền hoa hồng môi giới bất động sản, tiền thù lao giảng dạy hợp đồng vãng lai, tiền nhuận bút sáng tác và thu nhập từ hoạt động cung cấp dịch vụ tư vấn chuyên môn cho các tổ chức trong nước"
    ],
    "answer": 1,
    "explain": "Trang 30–35 Chương 6 liệt kê các khoản miễn thuế TNCN: nhà ở/đất ở duy nhất tại VN; lương hưu BHXH/hưu trí bổ sung; học bổng; bồi thường bảo hiểm/TNLĐ; tiền lương làm đêm, làm thêm giờ, những ngày không nghỉ phép."
  },
  {
    "id": "C6_38",
    "chapter": 6,
    "level": 1,
    "topic": "Thủ tục miễn/giảm thuế TNCN khi gặp thiên tai, hỏa hoạn, bệnh hiểm nghèo",
    "q": "Cá nhân gặp khó khăn do thiên tai, hỏa hoạn, tai nạn, bệnh hiểm nghèo ảnh hưởng đến khả năng nộp thuế được xét giảm thuế TNCN ở mức nào (mục 5)?",
    "options": [
      "Không được xét giảm đối với thuế thu nhập cá nhân mà chỉ được hỗ trợ giãn nộp thuế đối với thu nhập tiền lương theo quyết định cơ quan thuế",
      "Được miễn 100% thuế TNCN đối với mọi khoản thu nhập chịu thuế trong vòng 05 năm tài chính liên tiếp kể từ khi xảy ra thiên tai hoặc bệnh hiểm nghèo",
      "Chỉ được xét giảm cố định tối đa 5.000.000 đồng/năm bất kể mức độ thiệt hại thực tế lớn hay nhỏ và không xét tổng thu nhập chịu thuế năm",
      "Tương ứng với mức độ thiệt hại (căn cứ số thuế phải nộp và tỷ lệ giữa mức thiệt hại trên tổng thu nhập trong năm), nhưng không vượt quá số thuế phải nộp"
    ],
    "answer": 3,
    "explain": "Trang 37 Chương 6: Mức giảm tương ứng mức độ thiệt hại trên tổng thu nhập năm, tối đa không vượt quá số thuế phải nộp (thực hiện sau khi kết thúc năm quyết toán thuế)."
  },
  {
    "id": "C6_39",
    "chapter": 6,
    "level": 1,
    "topic": "Nhóm người phụ thuộc khác không nơi nương tựa",
    "q": "Ngoài con, vợ/chồng và cha mẹ, đối tượng nào sau đây có thể được tính là người phụ thuộc nếu không nơi nương tựa và người nộp thuế đang phải trực tiếp nuôi dưỡng?",
    "options": [
      "Anh/chị/em ruột; ông/bà nội ngoại; cô/dì/cậu/chú/bác ruột; cháu ruột (con của anh/chị/em ruột) của người nộp thuế",
      "Con ruột đã tốt nghiệp đại học, đi làm chính thức và hưởng lương cố định từ 10 triệu đồng/tháng trở lên tại công ty",
      "Bạn bè, đồng nghiệp cũ cùng độ tuổi lao động nhưng đang nghỉ việc tạm thời và sống cùng nhà thuê với người nộp thuế",
      "Người quen sống cùng khu dân cư, không có quan hệ huyết thống, hôn nhân hay nghĩa vụ nuôi dưỡng theo pháp luật"
    ],
    "answer": 0,
    "explain": "Trang 45 Chương 6 quy định nhóm cá nhân khác không nơi nương tựa mà NNT trực tiếp nuôi dưỡng gồm: anh chị em ruột; ông bà nội/ngoại; cô dì cậu chú bác ruột; cháu ruột (con của anh chị em ruột) và người nuôi dưỡng khác theo PL."
  },
  {
    "id": "C6_40",
    "chapter": 6,
    "level": 1,
    "topic": "Thời điểm tính thuế TNCN đối với BĐS, trúng thưởng, bản quyền, thừa kế",
    "q": "Thời điểm xác định thu nhập tính thuế TNCN đối với thu nhập từ trúng thưởng và thu nhập từ thừa kế/quà tặng lần lượt là:",
    "options": [
      "Trúng thưởng: thời điểm cá nhân bỏ tiền mua vé dự thưởng; Thừa kế/quà tặng: ngày sinh nhật hoặc ngày người để lại di sản mất theo giấy chứng tử",
      "Cả trúng thưởng và thừa kế, quà tặng đều xác định vào ngày 31/12 cuối năm dương lịch để quyết toán chung một lần",
      "Trúng thưởng: thời điểm tổ chức/cá nhân trả thưởng; Thừa kế/quà tặng: thời điểm làm thủ tục đăng ký quyền sở hữu, quyền sử dụng tài sản",
      "Trúng thưởng: sau 01 năm kể từ khi công bố giải; Thừa kế/quà tặng: thời điểm người để lại di sản lập di chúc"
    ],
    "answer": 2,
    "explain": "Trang 65 & 68 Chương 6: Trúng thưởng tính tại thời điểm trả thưởng; bản quyền tính khi trả tiền bản quyền; nhượng quyền tính khi thanh toán; thừa kế/quà tặng tính tại thời điểm đăng ký quyền sở hữu/quyền sử dụng tài sản."
  }
]);
})(window);
