(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C4_01",
    "chapter": 4,
    "level": 1,
    "topic": "Khái niệm & bản chất thuế GTGT",
    "q": "Đặc điểm cơ bản phân biệt thuế Giá trị gia tăng (GTGT) với thuế doanh thu truyền thống là gì?",
    "options": [
      "Chỉ tính trên phần giá trị tăng thêm của hàng hóa, dịch vụ ở mỗi khâu nên không bị đánh thuế trùng lặp",
      "Chỉ thu duy nhất một lần ở khâu bán lẻ cuối cùng cho người tiêu dùng mà không phát sinh ở khâu sản xuất, lưu thông",
      "Đánh toàn bộ thuế suất phổ thông trên tổng doanh thu lũy kế ở khâu sau chồng lên giá trị đã chịu thuế ở khâu trước",
      "Là sắc thuế trực thu đánh trực tiếp vào phần lợi nhuận ròng sau chi phí của doanh nghiệp sản xuất và thương mại"
    ],
    "answer": 0,
    "explain": "Thuế GTGT xuất hiện ở mỗi khâu sản xuất, lưu thông nhưng cơ sở khấu trừ đầu ra trừ đầu vào giúp chỉ điều tiết phần giá trị tăng thêm tại mỗi khâu, khắc phục nhược điểm đánh trùng của thuế doanh thu."
  },
  {
    "id": "C4_02",
    "chapter": 4,
    "level": 1,
    "topic": "Văn bản pháp luật thuế GTGT mới nhất",
    "q": "Luật Thuế giá trị gia tăng mới nhất (có hiệu lực từ ngày 01/07/2025) thay thế Luật Thuế GTGT 2008 là văn bản nào?",
    "options": [
      "Luật Thuế giá trị gia tăng số 48/2024/QH15 và Nghị định 181/2025/NĐ-CP",
      "Luật số 66/2025/QH15 và các nghị định hướng dẫn thi hành liên quan",
      "Luật số 67/2025/QH15 và các thông tư hướng dẫn thi hành liên quan",
      "Luật Thuế giá trị gia tăng số 13/2008/QH12 và các văn bản sửa đổi trước đó"
    ],
    "answer": 0,
    "explain": "Luật Thuế GTGT số 48/2024/QH15 (hiệu lực từ 01/07/2025) cùng Nghị định 181/2025/NĐ-CP và các sửa đổi bổ sung năm 2025 (ngưỡng 1 tỷ đồng từ 2026) là khung pháp lý GTGT mới nhất."
  },
  {
    "id": "C4_03",
    "chapter": 4,
    "level": 1,
    "topic": "Ba mức thuế suất GTGT",
    "q": "Theo Luật Thuế GTGT số 48/2024/QH15, hệ thống thuế suất thuế GTGT hiện hành gồm các mức cơ bản nào?",
    "options": [
      "0%, 5% và 10%",
      "5%, 15% và 35%",
      "1%, 3% và 5%",
      "0%, 10% và 20%"
    ],
    "answer": 0,
    "explain": "Điều 9 Luật Thuế GTGT 48/2024/QH15 quy định 3 mức thuế suất: 0% (xuất khẩu), 5% (hàng hóa/dịch vụ thiết yếu ưu đãi), và 10% (phổ thông)."
  },
  {
    "id": "C4_04",
    "chapter": 4,
    "level": 1,
    "topic": "Đối tượng áp dụng thuế suất 0%",
    "q": "Mức thuế suất GTGT 0% được áp dụng chủ yếu nhằm mục đích gì?",
    "options": [
      "Áp dụng cho toàn bộ dịch vụ y tế, giáo dục và dạy nghề trong nước để giảm gánh nặng chi phí cho người dân",
      "Khuyến khích xuất khẩu hàng hóa, dịch vụ (doanh nghiệp xuất khẩu được khấu trừ và hoàn thuế đầu vào)",
      "Thay thế hoàn toàn cho nhóm đối tượng không chịu thuế GTGT nhằm đơn giản hóa công tác kê khai của doanh nghiệp",
      "Miễn giảm thuế cho hộ, cá nhân kinh doanh nhỏ lẻ không có hóa đơn và chưa thực hiện đầy đủ chế độ kế toán"
    ],
    "answer": 1,
    "explain": "Áp dụng thuế suất 0% cho hàng hóa, dịch vụ xuất khẩu giúp hàng xuất khẩu không cõng thuế GTGT đầu vào vì doanh nghiệp vẫn được khấu trừ/hoàn thuế GTGT đầu vào."
  },
  {
    "id": "C4_05",
    "chapter": 4,
    "level": 1,
    "topic": "Đối tượng không chịu thuế GTGT cơ bản",
    "q": "Nhóm dịch vụ nào sau đây thuộc đối tượng KHÔNG chịu thuế GTGT?",
    "options": [
      "Dịch vụ lưu trú khách sạn, nhà hàng ăn uống, vui chơi giải trí có thu vé và du lịch nội địa",
      "Dịch vụ tư vấn pháp lý, kế toán, kiểm toán, môi giới thương mại và tư vấn quản lý doanh nghiệp",
      "Dịch vụ quảng cáo trực tuyến, truyền thông thương mại, tổ chức sự kiện và cho thuê hội nghị",
      "Dịch vụ y tế, thú y, dạy học, dạy nghề, dịch vụ tang lễ, vận chuyển hành khách công cộng bằng xe buýt/tàu điện"
    ],
    "answer": 3,
    "explain": "Theo Điều 5 Luật 48/2024/QH15 (mục 1.5 Chương 4), dịch vụ y tế, thú y, dạy học/dạy nghề, tang lễ, vận tải công cộng bằng xe buýt/tàu điện/thủy nội địa thuộc diện không chịu thuế GTGT."
  },
  {
    "id": "C4_06",
    "chapter": 4,
    "level": 1,
    "topic": "Chuyển quyền sử dụng đất & bảo hiểm nhân thọ",
    "q": "Hoạt động nào sau đây thuộc đối tượng KHÔNG chịu thuế GTGT?",
    "options": [
      "Chuyển nhượng nhà xưởng, kho bãi gắn liền với hệ thống máy móc sản xuất",
      "Chuyển quyền sử dụng đất; bảo hiểm nhân thọ, bảo hiểm sức khỏe, bảo hiểm học sinh",
      "Bảo hiểm vật chất xe ô tô du lịch, cháy nổ bắt buộc và bảo hiểm hàng hóa",
      "Kinh doanh bất động sản xây dựng nhà để bán đối với phần giá trị xây lắp"
    ],
    "answer": 1,
    "explain": "Chuyển quyền sử dụng đất (khoản 7) và bảo hiểm nhân thọ, sức khỏe, người học, nông nghiệp, tàu cá (khoản 8) thuộc đối tượng không chịu thuế GTGT."
  },
  {
    "id": "C4_07",
    "chapter": 4,
    "level": 1,
    "topic": "Công thức phương pháp khấu trừ",
    "q": "Số thuế GTGT phải nộp theo phương pháp khấu trừ thuế được xác định theo công thức nào?",
    "options": [
      "Tổng doanh thu bán hàng nhân (x) Tỷ lệ phần trăm trên doanh thu",
      "Giá bán chưa có thuế GTGT nhân (x) Thuế suất thuế thu nhập doanh nghiệp",
      "Số thuế GTGT đầu vào được khấu trừ cộng (+) Số thuế GTGT đầu ra",
      "Số thuế GTGT đầu ra trừ (-) Số thuế GTGT đầu vào được khấu trừ"
    ],
    "answer": 3,
    "explain": "Theo mục 4 Chương 4, theo phương pháp khấu trừ: Thuế GTGT phải nộp = Thuế GTGT đầu ra - Thuế GTGT đầu vào được khấu trừ."
  },
  {
    "id": "C4_08",
    "chapter": 4,
    "level": 1,
    "topic": "Sản phẩm phần mềm & chuyển giao công nghệ",
    "q": "Chuyển giao công nghệ, chuyển nhượng quyền sở hữu trí tuệ, sản phẩm phần mềm và dịch vụ phần mềm tiêu thụ tại Việt Nam thuộc diện nào?",
    "options": [
      "Chịu thuế suất GTGT 0% trong nước",
      "Chịu thuế suất GTGT 10% phổ thông",
      "Chịu thuế suất GTGT 5% ưu đãi",
      "Đối tượng không chịu thuế GTGT"
    ],
    "answer": 3,
    "explain": "Khoản 21 mục 1.5 Chương 4: Chuyển giao công nghệ, chuyển nhượng quyền SHTT, sản phẩm phần mềm và dịch vụ phần mềm theo quy định pháp luật thuộc diện không chịu thuế GTGT (khi xuất khẩu phần mềm áp dụng 0%, trừ chuyển giao CN/SHTT ra nước ngoài không được áp dụng 0%)."
  },
  {
    "id": "C4_09",
    "chapter": 4,
    "level": 1,
    "topic": "Khuyến mại hợp pháp",
    "q": "Đối với hàng hóa, dịch vụ dùng để khuyến mại theo đúng quy định của pháp luật về thương mại, giá tính thuế GTGT được xác định là bao nhiêu?",
    "options": [
      "Bằng giá thành sản xuất",
      "Bằng không (0 đồng)",
      "Bằng 50% giá bán niêm yết",
      "Bằng giá bán hàng cùng loại"
    ],
    "answer": 1,
    "explain": "Mục 2 (trang 41): Đối với hàng hóa, dịch vụ dùng để khuyến mại theo quy định của pháp luật về thương mại, giá tính thuế GTGT được xác định bằng 0."
  },
  {
    "id": "C4_10",
    "chapter": 4,
    "level": 2,
    "topic": "Ngưỡng doanh thu 1 tỷ đồng không chịu thuế (từ 2026)",
    "q": "Theo quy định pháp luật thuế GTGT mới áp dụng từ năm 2026, hộ, cá nhân sản xuất kinh doanh có mức doanh thu hằng năm ở ngưỡng nào thì thuộc đối tượng KHÔNG chịu thuế GTGT?",
    "options": [
      "Từ 500 triệu đồng/năm trở xuống",
      "Từ 100 triệu đồng/năm trở xuống",
      "Từ 3 tỷ đồng/năm trở xuống",
      "Từ 1 tỷ đồng/năm trở xuống"
    ],
    "answer": 3,
    "explain": "Mục 1.5 khoản 25 (trang 53) cập nhật rõ: Hàng hóa, dịch vụ của hộ, cá nhân sản xuất kinh doanh có doanh thu hằng năm từ 1 tỷ đồng trở xuống không chịu thuế GTGT (trước 2026 là 100 triệu đồng)."
  },
  {
    "id": "C4_11",
    "chapter": 4,
    "level": 2,
    "topic": "Điều kiện thanh toán không dùng tiền mặt từ 01/07/2025",
    "q": "Kể từ ngày 01/07/2025 (theo Luật Thuế GTGT 48/2024/QH15 và Nghị định 181/2025/NĐ-CP), hàng hóa dịch vụ mua vào phải có chứng từ thanh toán không dùng tiền mặt mới được khấu trừ thuế GTGT đầu vào áp dụng từ ngưỡng giá trị hóa đơn nào?",
    "options": [
      "Từ 5 triệu đồng trở lên (trừ một số trường hợp đặc thù theo quy định)",
      "Từ trên 100 triệu đồng (chỉ áp dụng khi mua sắm tài sản cố định giá trị lớn)",
      "Từ 20 triệu đồng trở lên như quy định cũ áp dụng trước ngày 01/07/2025",
      "Từ 50 triệu đồng trở lên đối với mọi giao dịch mua bán hàng hóa, dịch vụ"
    ],
    "answer": 0,
    "explain": "Trang 64 Chương 4 & điểm b khoản 2 Điều 14 Luật 48/2024/QH15, khoản 2 Điều 26 NĐ 181/2025/NĐ-CP: Từ 01/07/2025, hóa đơn mua vào từ 5 triệu đồng trở lên bắt buộc thanh toán không dùng tiền mặt mới được khấu trừ GTGT đầu vào."
  },
  {
    "id": "C4_12",
    "chapter": 4,
    "level": 2,
    "topic": "Thay đổi thuế suất 5% đối với phân bón (Luật 48/2024)",
    "q": "Theo Luật Thuế GTGT 48/2024/QH15 (hiệu lực 01/07/2025), mặt hàng phân bón, quặng sản xuất phân bón và máy móc thiết bị chuyên dùng phục vụ sản xuất nông nghiệp được xếp vào nhóm thuế suất nào?",
    "options": [
      "Chịu thuế suất GTGT 10% (nhóm hàng hóa, dịch vụ phổ thông)",
      "Không chịu thuế GTGT (giữ nguyên như Luật cũ năm 2008)",
      "Áp dụng thuế suất GTGT 0% (kể cả khi tiêu thụ trong nước)",
      "Chịu thuế suất GTGT 5% (chuyển từ diện không chịu thuế)"
    ],
    "answer": 3,
    "explain": "Điều 9 Luật 48/2024/QH15 (trang 55-57) đưa phân bón, quặng SX phân bón, tàu khai thác thủy sản, máy móc chuyên dùng nông nghiệp vào nhóm chịu thuế suất 5%, giúp DN sản xuất phân bón được khấu trừ thuế đầu vào."
  },
  {
    "id": "C4_13",
    "chapter": 4,
    "level": 2,
    "topic": "Nước sạch 5% vs Nước giải khát 10% (Điều 9 Luật 48/2024)",
    "q": "Theo Điều 9 Luật Thuế GTGT 48/2024/QH15, mức thuế suất GTGT áp dụng cho 'nước sạch phục vụ sản xuất và sinh hoạt' và 'nước uống đóng chai, nước giải khát' lần lượt là:",
    "options": [
      "Nước sạch phục vụ SX và sinh hoạt: không chịu thuế; Nước giải khát: 5%",
      "Nước sạch dùng cho SX và sinh hoạt: 10%; Nước giải khát đóng chai: 10%",
      "Nước sạch phục vụ SX và sinh hoạt: 5%; Nước uống đóng chai, nước giải khát: 10%",
      "Nước sạch cho SX và sinh hoạt: 5%; Nước uống đóng chai, nước giải khát: 5%"
    ],
    "answer": 2,
    "explain": "Theo Điều 9 Luật 48/2024/QH15, nước sạch phục vụ sản xuất, sinh hoạt (không bao gồm nước uống đóng chai, đóng bình và các loại nước giải khát khác) áp dụng 5%; còn nước uống đóng chai, nước giải khát áp dụng 10%."
  },
  {
    "id": "C4_14",
    "chapter": 4,
    "level": 2,
    "topic": "Người nộp thuế GTGT trong thương mại điện tử (điểm mới)",
    "q": "Theo quy định mới của Luật Thuế GTGT 48/2024/QH15, đối với hộ kinh doanh, cá nhân kinh doanh bán hàng qua sàn thương mại điện tử có chức năng thanh toán, chủ thể nào thực hiện khấu trừ, nộp thuế thay?",
    "options": [
      "Tổ chức là nhà quản lý sàn giao dịch thương mại điện tử, nhà quản lý nền tảng số có chức năng thanh toán",
      "Hộ kinh doanh tự kê khai cuối năm; không tổ chức nào phải khấu trừ, nộp thuế thay trên sàn",
      "Người mua hàng cá nhân có trách nhiệm giữ lại tiền thuế khi thanh toán và nộp ngân sách",
      "Đơn vị vận chuyển, giao hàng thu hộ (COD) tự xác định doanh thu và nộp thuế thay người bán"
    ],
    "answer": 0,
    "explain": "Mục 1.4 khoản 5 (trang 11): Tổ chức quản lý sàn TMĐT, nền tảng số có chức năng thanh toán thực hiện khấu trừ, nộp thuế thay, kê khai số thuế đã khấu trừ cho hộ kinh doanh, cá nhân kinh doanh trên sàn."
  },
  {
    "id": "C4_15",
    "chapter": 4,
    "level": 2,
    "topic": "Khấu trừ đầu vào của hàng hóa không chịu thuế GTGT",
    "q": "Cơ sở kinh doanh hàng hóa, dịch vụ thuộc đối tượng KHÔNG chịu thuế GTGT thì được xử lý thuế GTGT đầu vào như thế nào?",
    "options": [
      "Không được khấu trừ vào thuế GTGT nhưng được chuyển sang bù trừ vào số thuế tiêu thụ đặc biệt",
      "Được khấu trừ tối đa 50% thuế GTGT đầu vào dùng chung; phần còn lại hạch toán vào giá vốn hàng bán",
      "Không được khấu trừ và không được hoàn thuế GTGT đầu vào (trừ trường hợp hàng hóa/dịch vụ xuất khẩu áp dụng 0%)",
      "Được khấu trừ toàn bộ và hoàn lại 100% số thuế GTGT đầu vào theo từng quý nếu có hóa đơn hợp pháp"
    ],
    "answer": 2,
    "explain": "Khoản 27 mục 1.5 (trang 26): Cơ sở kinh doanh hàng hóa, dịch vụ không chịu thuế GTGT không được khấu trừ, không được hoàn thuế GTGT đầu vào, trừ trường hợp áp dụng mức 0%."
  },
  {
    "id": "C4_16",
    "chapter": 4,
    "level": 2,
    "topic": "Xuất dùng tiêu dùng nội bộ & trao đổi biếu tặng",
    "q": "Doanh nghiệp A sản xuất quạt điện: (1) xuất 50 quạt lắp vào phân xưởng phục vụ hoạt động sản xuất kinh doanh của công ty; (2) xuất 50 quạt trao đổi lấy sắt thép với công ty B. Nghĩa vụ thuế GTGT đối với hai nghiệp vụ này là:",
    "options": [
      "Cả trường hợp (1) và (2) đều không phải tính nộp thuế GTGT vì doanh nghiệp không trực tiếp thu tiền thanh toán bằng tiền",
      "Trường hợp (1) phải tính thuế GTGT theo giá thành sản xuất; trường hợp (2) được xác định giá tính thuế GTGT bằng không (0)",
      "Trường hợp (1) không phải tính nộp thuế GTGT; trường hợp (2) phải tính thuế GTGT theo giá bán của quạt cùng loại/tương đương",
      "Cả trường hợp (1) và (2) đều phải xuất hóa đơn, kê khai và tính nộp thuế GTGT như hoạt động bán hàng hóa thông thường"
    ],
    "answer": 2,
    "explain": "Trang 38-40: Hàng dùng trao đổi, biếu tặng, cho, trả thay lương tính thuế GTGT theo giá hàng cùng loại/tương đương; còn hàng xuất tiêu dùng nội bộ phục vụ hoạt động SXKD thì không phải tính, nộp thuế GTGT."
  },
  {
    "id": "C4_17",
    "chapter": 4,
    "level": 2,
    "topic": "4 mức tỷ lệ % phương pháp trực tiếp trên doanh thu",
    "q": "Theo phương pháp tính trực tiếp trên doanh thu, tỷ lệ % để tính thuế GTGT đối với nhóm 'Phân phối, cung cấp hàng hóa' và 'Dịch vụ, xây dựng không bao thầu nguyên vật liệu' lần lượt là:",
    "options": [
      "0,5% và 2%",
      "2% và 3%",
      "1% và 5%",
      "3% và 5%"
    ],
    "answer": 2,
    "explain": "Trang 70 Chương 4: Tỷ lệ % GTGT trực tiếp gồm: Phân phối/cung cấp hàng hóa 1%; Dịch vụ, xây dựng không bao thầu NVL 5%; Sản xuất, vận tải, DV gắn hàng hóa, XD có bao thầu NVL 3%; Hoạt động khác 2%."
  },
  {
    "id": "C4_18",
    "chapter": 4,
    "level": 2,
    "topic": "Giá tính thuế GTGT hoạt động đặc thù (BĐS, đại lý, trả góp)",
    "q": "Đối với hoạt động kinh doanh bất động sản và bán hàng trả góp, giá tính thuế GTGT được xác định đúng như thế nào?",
    "options": [
      "BĐS: giá bán chưa GTGT trừ giá đất được trừ; Trả góp: giá bán trả 1 lần chưa GTGT không gồm lãi trả góp",
      "BĐS: giá bán đã gồm thuế GTGT nhân hệ số vùng; Trả góp: giá bán trả 1 lần cộng thêm 10% phí quản lý hồ sơ",
      "BĐS: toàn bộ giá bán gồm cả tiền sử dụng đất; Trả góp: tổng số tiền thu theo hợp đồng gồm cả lãi trả góp",
      "BĐS: chỉ tính trên tiền sử dụng đất nộp ngân sách; Trả góp: chỉ tính trên số tiền khách trả ở kỳ đầu tiên"
    ],
    "answer": 0,
    "explain": "Trang 43 & 48: Bán trả góp tính theo giá trả 1 lần chưa GTGT (không tính lãi trả góp); kinh doanh BĐS trừ tiền sử dụng đất/tiền thuê đất nộp NSNN (giá đất được trừ)."
  },
  {
    "id": "C4_19",
    "chapter": 4,
    "level": 2,
    "topic": "Điều kiện hoàn thuế đối với cơ sở chỉ SXKD hàng 5% (Luật 48/2024)",
    "q": "Theo Luật Thuế GTGT 48/2024/QH15, cơ sở kinh doanh CHỈ sản xuất hàng hóa, cung cấp dịch vụ chịu thuế suất 5% được hoàn thuế GTGT khi đáp ứng điều kiện nào?",
    "options": [
      "Có tỷ trọng doanh thu xuất khẩu đạt tối thiểu 50% tổng doanh thu bán hàng và cung cấp dịch vụ trong kỳ tính thuế năm",
      "Có số thuế GTGT đầu vào chưa được khấu trừ hết từ 300 triệu đồng trở lên sau 12 tháng liên tục hoặc 04 quý liên tục",
      "Có số thuế GTGT đầu vào chưa được khấu trừ hết từ 100 triệu đồng trở lên phát sinh ngay trong tháng hoặc quý đầu tiên",
      "Không được hoàn thuế GTGT trong mọi trường hợp mà chỉ được kết chuyển số thuế chưa khấu trừ hết sang các kỳ tiếp theo"
    ],
    "answer": 1,
    "explain": "Trang 77 Chương 4 (điểm mới Luật 48/2024/QH15): Cơ sở chỉ SX hàng hóa, cung cấp dịch vụ chịu thuế 5% nếu có GTGT đầu vào chưa khấu trừ hết từ 300 triệu đồng trở lên sau 12 tháng liên tục hoặc 04 quý liên tục thì được hoàn thuế."
  },
  {
    "id": "C4_20",
    "chapter": 4,
    "level": 3,
    "topic": "Các trường hợp xuất khẩu KHÔNG được áp dụng 0%",
    "q": "Trường hợp nào sau đây mặc dù giao dịch với nước ngoài hoặc khu phi thuế quan nhưng KHÔNG được áp dụng thuế suất GTGT 0%?",
    "options": [
      "Hàng hóa tiêu dùng bán tại cửa hàng miễn thuế và khu vực cách ly phục vụ trực tiếp cho hành khách xuất cảnh ra nước ngoài",
      "Dịch vụ vận tải quốc tế hành khách, hàng hóa và dịch vụ hàng hải phục vụ trực tiếp cho phương tiện vận tải tuyến quốc tế",
      "Xăng dầu nội địa, xe ô tô bán cho tổ chức, cá nhân trong khu phi thuế quan; cấp tín dụng, chuyển giao công nghệ ra nước ngoài",
      "Hàng hóa dệt may, da giày từ nội địa bán cho doanh nghiệp chế xuất để phục vụ sản xuất và có đầy đủ hồ sơ xuất khẩu theo quy định"
    ],
    "answer": 2,
    "explain": "Mục 3d (trang 54): Không áp dụng 0% đối với chuyển giao CN/SHTT ra nước ngoài; tái bảo hiểm ra nước ngoài; cấp tín dụng; chuyển nhượng vốn; phái sinh; bưu chính viễn thông; rượu bia thuốc lá NK rồi XK; xăng dầu nội địa bán vào khu PTQ; xe ô tô bán vào khu PTQ."
  },
  {
    "id": "C4_21",
    "chapter": 4,
    "level": 3,
    "topic": "Tính thuế GTGT từ giá đã bao gồm thuế",
    "q": "Công ty A bán 100 sản phẩm với giá thanh toán đã bao gồm thuế GTGT 10% là 165.000 đồng/sản phẩm. Số thuế GTGT của lô hàng này là bao nhiêu?",
    "options": [
      "1.650.000 đồng",
      "1.815.000 đồng",
      "15.000.000 đồng",
      "1.500.000 đồng"
    ],
    "answer": 3,
    "explain": "Giá chưa có thuế GTGT = 165.000 / (1 + 10%) = 150.000 đồng/sp. Thuế GTGT = 100 x 150.000 x 10% = 1.500.000 đồng (Bài tập 1 trang 29)."
  },
  {
    "id": "C4_22",
    "chapter": 4,
    "level": 3,
    "topic": "Tính thuế GTGT hàng nhập khẩu chịu đồng thời NK, TTĐB, BVMT",
    "q": "Một công ty nhập khẩu lô hàng có giá tính thuế nhập khẩu là 100 triệu đồng, thuế suất NK 20%, thuế suất TTĐB 65%, thuế bảo vệ môi trường 5 triệu đồng và thuế suất GTGT 10%. Số thuế GTGT phải nộp ở khâu nhập khẩu là:",
    "options": [
      "12,5 triệu đồng",
      "20,3 triệu đồng",
      "19,8 triệu đồng",
      "18,3 triệu đồng"
    ],
    "answer": 1,
    "explain": "Thuế NK = 100 x 20% = 20 tr. Giá tính thuế TTĐB = 100 + 20 = 120 tr → Thuế TTĐB = 120 x 65% = 78 tr. Giá tính thuế GTGT = 100 + 20 + 78 + 5 = 203 tr. Thuế GTGT = 203 x 10% = 20,3 triệu đồng (VD1 trang 31)."
  },
  {
    "id": "C4_23",
    "chapter": 4,
    "level": 3,
    "topic": "Giá tính thuế GTGT hàng gia công",
    "q": "Doanh nghiệp A nhận gia công hàng may mặc cho doanh nghiệp B: tiền công gia công là 70 triệu đồng (chưa GTGT), vật liệu phụ & nhiên liệu do A mua phục vụ gia công là 20 triệu đồng (chưa GTGT), nguyên liệu vải chính do B giao trị giá 200 triệu đồng. Giá tính thuế GTGT và thuế GTGT đầu ra (10%) của hợp đồng gia công do A xuất hóa đơn là:",
    "options": [
      "Giá tính thuế = 70 triệu đồng; Thuế GTGT = 7 triệu đồng",
      "Giá tính thuế = 90 triệu đồng; Thuế GTGT = 9 triệu đồng",
      "Giá tính thuế = 290 triệu đồng; Thuế GTGT = 29 triệu đồng",
      "Giá tính thuế = 270 triệu đồng; Thuế GTGT = 27 triệu đồng"
    ],
    "answer": 1,
    "explain": "Trang 44-45: Giá tính thuế GTGT hàng gia công là giá gia công theo hợp đồng (gồm tiền công 70 tr + chi phí vật liệu phụ, nhiên liệu do bên nhận gia công A mua 20 tr) = 90 tr (không gồm 200 tr vải của B). Thuế GTGT 10% = 9 triệu đồng."
  },
  {
    "id": "C4_24",
    "chapter": 4,
    "level": 3,
    "topic": "Tính thuế GTGT theo phương pháp khấu trừ có bán cho DNCX và XK",
    "q": "Công ty A (nộp GTGT theo phương pháp khấu trừ, thuế suất 10%) trong tháng mua hàng từ Bình An giá chưa thuế 120 triệu đồng (thanh toán chuyển khoản, đủ hóa đơn hợp pháp). Trong tháng A bán cho doanh nghiệp nội địa Nguyên An 200 triệu đồng, xuất khẩu ra nước ngoài 20 triệu đồng, bán cho doanh nghiệp chế xuất F 50 triệu đồng (đều là giá chưa GTGT và đủ hồ sơ XK). Thuế GTGT A phải nộp là:",
    "options": [
      "8 triệu đồng",
      "15 triệu đồng",
      "20 triệu đồng",
      "13 triệu đồng"
    ],
    "answer": 0,
    "explain": "Đầu ra: bán nội địa 200 tr x 10% = 20 tr; xuất khẩu 20 tr x 0% = 0; bán cho DNCX 50 tr x 0% = 0 → Tổng đầu ra = 20 tr. Đầu vào được khấu trừ = 120 tr x 10% = 12 tr. Phải nộp = 20 - 12 = 8 triệu đồng (BT2 trang 66)."
  },
  {
    "id": "C4_25",
    "chapter": 4,
    "level": 3,
    "topic": "Tính thuế GTGT hàng sản xuất nội địa chịu TTĐB",
    "q": "Công ty B sản xuất hàng hóa chịu thuế TTĐB (thuế suất TTĐB 65%, GTGT 10%) và bán 1.000 sản phẩm với giá bán chưa thuế GTGT là 247.500 đồng/sp. Số thuế TTĐB và thuế GTGT đầu ra phải tính lần lượt là:",
    "options": [
      "Thuế TTĐB = 160.875.000 đồng; Thuế GTGT = 24.750.000 đồng",
      "Thuế TTĐB = 97.500.000 đồng; Thuế GTGT = 15.000.000 đồng",
      "Thuế TTĐB = 150.000.000 đồng; Thuế GTGT = 24.750.000 đồng",
      "Thuế TTĐB = 97.500.000 đồng; Thuế GTGT = 24.750.000 đồng"
    ],
    "answer": 3,
    "explain": "Giá tính thuế TTĐB 1 sp = 247.500 / 1,65 = 150.000đ → Thuế TTĐB = 1.000 x 150.000 x 65% = 97.500.000đ. Giá tính thuế GTGT chính là giá bán đã có TTĐB nhưng chưa có GTGT = 247.500 đ/sp → Thuế GTGT = 1.000 x 247.500 x 10% = 24.750.000đ (BT4 trang 35)."
  },
  {
    "id": "C4_26",
    "chapter": 4,
    "level": 3,
    "topic": "Tính thuế GTGT hàng nhập khẩu khi được miễn/giảm một phần thuế NK",
    "q": "Công ty nhập khẩu lô hàng trị giá CIF 200 triệu đồng, thuế suất NK theo biểu thuế là 15%, nhưng lô hàng được xét giảm 50% số thuế nhập khẩu phải nộp. Biết hàng không chịu TTĐB và thuế suất GTGT là 10%. Số thuế GTGT phải nộp ở khâu nhập khẩu là:",
    "options": [
      "23,0 triệu đồng",
      "11,5 triệu đồng",
      "21,5 triệu đồng",
      "20,0 triệu đồng"
    ],
    "answer": 2,
    "explain": "Trang 30: Trường hợp hàng NK được miễn, giảm thuế NK thì giá tính thuế GTGT = giá NK + thuế NK xác định theo mức thuế phải nộp SAU KHI đã miễn, giảm. Thuế NK sau giảm = 200 x 15% x 50% = 15 tr. Giá GTGT = 200 + 15 = 215 tr → Thuế GTGT = 21,5 triệu đồng."
  },
  {
    "id": "C4_27",
    "chapter": 4,
    "level": 3,
    "topic": "Giới hạn trần hoàn thuế GTGT đối với xuất khẩu",
    "q": "Trong kỳ hoàn thuế, một doanh nghiệp vừa bán nội địa vừa xuất khẩu có doanh thu xuất khẩu là 2 tỷ đồng (thuế suất GTGT áp dụng 10% nếu tiêu thụ nội địa). Sau khi bù trừ với thuế GTGT phải nộp nội địa, số thuế GTGT đầu vào của hàng xuất khẩu còn chưa khấu trừ hết là 350 triệu đồng. Mức tối đa doanh nghiệp được hoàn thuế cho hàng xuất khẩu trong kỳ này là bao nhiêu?",
    "options": [
      "150 triệu đồng",
      "300 triệu đồng",
      "200 triệu đồng",
      "350 triệu đồng"
    ],
    "answer": 2,
    "explain": "Trang 74 Chương 4: Số thuế GTGT được hoàn của hàng hóa, dịch vụ xuất khẩu phải >= 300 triệu nhưng KHÔNG vượt quá 10% doanh thu xuất khẩu của kỳ hoàn thuế (= 10% x 2 tỷ = 200 triệu). Phần còn lại được kết chuyển sang kỳ sau."
  },
  {
    "id": "C4_28",
    "chapter": 4,
    "level": 3,
    "topic": "Không hạch toán riêng thuế suất khi bán nhiều mặt hàng",
    "q": "Một cửa hàng nộp thuế theo phương pháp khấu trừ bán cả sách giáo khoa (không chịu thuế), đồ dùng dạy học (5%) và văn phòng phẩm thông thường (10%), nhưng không hạch toán riêng được doanh thu theo từng mức thuế suất. Toàn bộ doanh thu không tách riêng phải tính thuế GTGT theo mức nào?",
    "options": [
      "5% (mức thuế suất trung bình của các nhóm hàng hóa, dịch vụ mà cơ sở đang bán)",
      "10% (mức thuế suất cao nhất trong các hàng hóa, dịch vụ mà cơ sở kinh doanh)",
      "Không chịu thuế GTGT (áp dụng theo nhóm mặt hàng có tính chất ưu tiên thiết yếu)",
      "0% (tạm thời chưa thu thuế cho đến khi kế toán tách riêng được doanh thu từng loại)"
    ],
    "answer": 1,
    "explain": "Trang 59 Chương 4: Nếu cơ sở kinh doanh nhiều loại hàng hóa dịch vụ có mức thuế suất khác nhau (kể cả không chịu thuế) mà không xác định theo từng mức thì phải tính và nộp theo mức thuế suất cao nhất (10%)."
  },
  {
    "id": "C4_29",
    "chapter": 4,
    "level": 4,
    "topic": "Bài tập khấu trừ GTGT bẫy hóa đơn tiền mặt >5tr & thiếu hóa đơn (trang 67)",
    "q": "Trong kỳ (sau 01/07/2025), Công ty A (nộp GTGT khấu trừ, thuế suất 10%) có các nghiệp vụ: (1) Mua NVL từ công ty B giá chưa thuế 100 trđ, có HĐ GTGT hợp pháp, chưa thanh toán (chưa đến hạn theo hợp đồng); (2) Mua dịch vụ vận chuyển từ công ty C giá 20 trđ, C không xuất HĐ GTGT; (3) Mua thiết bị văn phòng từ công ty D giá chưa thuế 50 trđ, có HĐ GTGT nhưng thanh toán bằng TIỀN MẶT; (4) Bán hàng cho công ty M giá chưa thuế 300 trđ; (5) Xuất khẩu cho K giá 500 trđ. Thuế GTGT A phải nộp trong kỳ là:",
    "options": [
      "20 triệu đồng",
      "13 triệu đồng",
      "30 triệu đồng",
      "15 triệu đồng"
    ],
    "answer": 0,
    "explain": "Đầu ra: bán cho M = 300 x 10% = 30 tr; XK cho K = 500 x 0% = 0 → Tổng đầu ra = 30 tr. Đầu vào: (1) Mua B 100 tr có HĐ hợp pháp, chưa đến hạn thanh toán → được khấu trừ 10 tr; (2) Mua C không có HĐ GTGT → không được khấu trừ; (3) Mua D 50 tr (>5 tr) trả tiền mặt → không đủ ĐK thanh toán không dùng tiền mặt từ 01/07/2025 → không được khấu trừ! Vậy phải nộp = 30 - 10 = 20 triệu đồng (BT trang 67)."
  },
  {
    "id": "C4_30",
    "chapter": 4,
    "level": 4,
    "topic": "DNCX nhập khẩu ô tô 7 chỗ tính đủ 3 sắc thuế NK, TTĐB, GTGT (trang 36)",
    "q": "Một doanh nghiệp chế xuất nhập khẩu từ nước ngoài 1 chiếc ô tô 7 chỗ có giá tính thuế nhập khẩu là 500 triệu đồng, thuế suất NK 30%, thuế suất TTĐB 50%, thuế suất GTGT 10%. Tổng số thuế GTGT phải nộp ở khâu nhập khẩu của chiếc xe này là:",
    "options": [
      "97,5 triệu đồng",
      "65,0 triệu đồng",
      "0 đồng (do là doanh nghiệp chế xuất)",
      "50,0 triệu đồng"
    ],
    "answer": 0,
    "explain": "Xe ô tô chở người dưới 24 chỗ không được miễn thuế khi nhập vào DNCX/khu PTQ (BT5 trang 36). Thuế NK = 500 x 30% = 150 tr. Giá TTĐB = 500 + 150 = 650 tr → Thuế TTĐB = 650 x 50% = 325 tr. Giá tính thuế GTGT = 500 + 150 + 325 = 975 tr → Thuế GTGT = 975 x 10% = 97,5 triệu đồng."
  },
  {
    "id": "C4_31",
    "chapter": 4,
    "level": 4,
    "topic": "Tính thuế GTGT đầu vào ô tô <=9 chỗ vượt 1,6 tỷ đồng",
    "q": "Công ty thương mại X (không kinh doanh vận tải, du lịch, khách sạn) mua 1 xe ô tô chở người 5 chỗ phục vụ ban giám đốc với giá mua chưa thuế GTGT là 2,4 tỷ đồng (thuế suất GTGT 10%, hóa đơn hợp pháp, thanh toán chuyển khoản). Số thuế GTGT đầu vào Công ty X được khấu trừ là:",
    "options": [
      "80 triệu đồng",
      "0 đồng",
      "240 triệu đồng",
      "160 triệu đồng"
    ],
    "answer": 3,
    "explain": "Tổng thuế GTGT trên hóa đơn là 2,4 tỷ x 10% = 240 triệu. Tuy nhiên, phần thuế GTGT đầu vào tương ứng với phần giá trị vượt trên 1,6 tỷ đồng của ô tô <= 9 chỗ (trừ DN vận tải/du lịch/khách sạn) KHÔNG được khấu trừ. Do đó chỉ được khấu trừ tối đa = 1,6 tỷ x 10% = 160 triệu đồng (80 triệu không được khấu trừ)."
  },
  {
    "id": "C4_32",
    "chapter": 4,
    "level": 4,
    "topic": "Phân bổ thuế GTGT đầu vào dùng chung cho chịu thuế và không chịu thuế",
    "q": "Trong kỳ, doanh nghiệp Y vừa kinh doanh mặt hàng chịu thuế GTGT 10% (doanh thu chưa thuế 600 triệu) vừa kinh doanh phần mềm không chịu thuế GTGT (doanh thu 400 triệu). Tổng thuế GTGT đầu vào dùng chung cho cả hai hoạt động (không hạch toán riêng được, đủ chứng từ hợp pháp) là 50 triệu đồng. Số thuế GTGT đầu vào được khấu trừ và số thuế GTGT phải nộp trong kỳ lần lượt là:",
    "options": [
      "Đầu vào được khấu trừ = 50 triệu đồng; Phải nộp = 10 triệu đồng",
      "Đầu vào được khấu trừ = 30 triệu đồng; Phải nộp = 30 triệu đồng",
      "Đầu vào được khấu trừ = 0 đồng; Phải nộp = 60 triệu đồng",
      "Đầu vào được khấu trừ = 20 triệu đồng; Phải nộp = 40 triệu đồng"
    ],
    "answer": 1,
    "explain": "Khi không hạch toán riêng đầu vào dùng chung, phân bổ theo tỷ lệ doanh thu chịu thuế trên tổng doanh thu = 600 / (600 + 400) = 60%. Đầu vào được khấu trừ = 50 tr x 60% = 30 tr. Đầu ra = 600 x 10% = 60 tr. Phải nộp = 60 - 30 = 30 triệu đồng."
  },
  {
    "id": "C4_33",
    "chapter": 4,
    "level": 4,
    "topic": "Tính thuế GTGT theo phương pháp trực tiếp cho hộ kinh doanh >1 tỷ",
    "q": "Một hộ kinh doanh có doanh thu hằng năm vượt ngưỡng 1 tỷ đồng, nộp thuế GTGT theo phương pháp trực tiếp trên doanh thu. Trong quý, hộ phát sinh doanh thu bán lẻ hàng tạp hóa 800 triệu đồng và doanh thu dịch vụ giao nhận vận tải 200 triệu đồng. Tổng số thuế GTGT phải nộp trong quý là:",
    "options": [
      "0 đồng vì doanh thu quý mới đạt 1 tỷ đồng",
      "18 triệu đồng",
      "14 triệu đồng",
      "10 triệu đồng"
    ],
    "answer": 2,
    "explain": "Hộ đã thuộc diện doanh thu năm vượt 1 tỷ đồng nên phải nộp thuế theo tỷ lệ trực tiếp: Bán hàng hóa 800 tr x 1% = 8 tr; Dịch vụ vận tải 200 tr x 3% = 6 tr. Tổng GTGT phải nộp = 8 + 6 = 14 triệu đồng."
  },
  {
    "id": "C4_34",
    "chapter": 4,
    "level": 4,
    "topic": "Tính giá tính thuế GTGT trong kinh doanh casino/trò chơi điện tử có thưởng",
    "q": "Một doanh nghiệp kinh doanh trò chơi điện tử có thưởng trong kỳ thu tiền bán đồng xèng cho khách là 1,5 tỷ đồng, đồng thời đổi trả tiền mặt lại cho khách số xèng không chơi hết là 200 triệu đồng và chi trả thưởng cho khách trúng giải là 300 triệu đồng (giá đã có thuế TTĐB, chưa có thuế GTGT). Giá tính thuế GTGT của hoạt động này trong kỳ là:",
    "options": [
      "1.300 triệu đồng",
      "1.500 triệu đồng",
      "1.000 triệu đồng",
      "1.200 triệu đồng"
    ],
    "answer": 2,
    "explain": "Trang 49 Chương 4: Giá tính thuế GTGT đối với kinh doanh casino, trò chơi điện tử có thưởng, đặt cược = Số tiền thu được - Tiền đã đổi trả cho khách không dùng hết - Tiền trả thưởng cho khách = 1.500 - 200 - 300 = 1.000 triệu đồng."
  },
  {
    "id": "C4_35",
    "chapter": 4,
    "level": 1,
    "topic": "4 đặc điểm cơ bản của thuế GTGT",
    "q": "Theo mục 1.1 Chương 4, đặc điểm nào sau đây ĐÚNG về đối tượng và phạm vi của thuế GTGT?",
    "options": [
      "Chỉ đánh một lần duy nhất ở khâu sản xuất đầu tiên hoặc khâu nhập khẩu; các khâu thương mại, phân phối phía sau không còn phát sinh nghĩa vụ thuế",
      "Đánh vào toàn bộ hàng hóa sản xuất tại lãnh thổ Việt Nam, kể cả phần đã xuất khẩu hợp pháp và tiêu dùng hoàn toàn ở thị trường nước ngoài",
      "Là sắc thuế trực thu đánh vào thu nhập của người bán và không được ghi tách riêng trên hóa đơn giá trị gia tăng giao cho khách hàng mua hàng",
      "Đối tượng chịu thuế là hàng hóa được tiêu dùng, dịch vụ được sử dụng trên lãnh thổ Việt Nam; phạm vi tác động rộng và phát sinh ở mỗi khâu kinh doanh"
    ],
    "answer": 3,
    "explain": "Trang 5 Chương 4 nêu 4 đặc điểm của thuế GTGT: tiêu dùng trên lãnh thổ VN; căn cứ là giá trị tăng thêm; phạm vi rộng; phát sinh ở mỗi khâu từ SX, lưu thông đến tiêu dùng."
  },
  {
    "id": "C4_36",
    "chapter": 4,
    "level": 1,
    "topic": "Muối, nông sản sơ chế, tưới tiêu, nhà ở công thuộc diện không chịu thuế GTGT",
    "q": "Mặt hàng hoặc dịch vụ nào sau đây thuộc đối tượng KHÔNG chịu thuế GTGT (mục 1.5 Chương 4)?",
    "options": [
      "Nước giải khát có đường đóng chai, đóng bình và các loại đồ uống chế biến sẵn phục vụ tiêu dùng bán tại hệ thống siêu thị toàn quốc",
      "Dịch vụ bảo trì, sửa chữa định kỳ hệ thống máy lạnh trung tâm và trang thiết bị văn phòng tại các tòa nhà cao ốc cho thuê thương mại",
      "Sản phẩm muối (NaCl); nhà ở thuộc tài sản công do Nhà nước bán cho người đang thuê; dịch vụ tưới tiêu, cày bừa, thu hoạch nông nghiệp",
      "Quần áo may sẵn, giày dép thời trang và sản phẩm dệt may công nghiệp được sản xuất hoàn chỉnh để tiêu thụ rộng rãi ở thị trường nội địa"
    ],
    "answer": 2,
    "explain": "Trang 12–13 Chương 4 (khoản 1–6): Nông sản/thủy sản tự SX chưa chế biến hoặc sơ chế thông thường; giống; thức ăn chăn nuôi/thủy sản; muối NaCl; nhà ở công bán cho người đang thuê; tưới tiêu cày bừa thu hoạch thuộc diện KHÔNG chịu thuế GTGT."
  },
  {
    "id": "C4_37",
    "chapter": 4,
    "level": 1,
    "topic": "Báo chí, sách giáo khoa, tiền, phát sóng NSNN không chịu thuế GTGT",
    "q": "Hoạt động xuất bản, nhập khẩu, phát hành nào sau đây thuộc đối tượng KHÔNG chịu thuế GTGT?",
    "options": [
      "Dịch vụ quảng cáo thương mại, tài trợ chương trình và phát sóng các chuyên mục giới thiệu sản phẩm trên đài truyền hình tư nhân",
      "Báo, tạp chí, bản tin, sách giáo khoa, giáo trình, sách chính trị, văn bản pháp luật, sách khoa học-kỹ thuật; tiền và in tiền",
      "Hoạt động sản xuất giấy in bao bì carton công nghiệp, ấn phẩm lịch quảng cáo doanh nghiệp và catalogue giới thiệu hàng hóa xuất bán",
      "Sách tiểu thuyết giải trí, truyện tranh giải trí, ấn phẩm thương mại và các mặt hàng văn phòng phẩm thông thường bán tại nhà sách"
    ],
    "answer": 1,
    "explain": "Khoản 14–15 mục 1.5 (trang 17 Chương 4): Phát sóng bằng vốn NSNN; xuất bản/NK/phát hành báo, tạp chí, sách chính trị, SGK, giáo trình, sách văn bản pháp luật, KHKT, thông tin đối ngoại, chữ dân tộc thiểu số; tiền, in tiền đều KHÔNG chịu thuế GTGT."
  },
  {
    "id": "C4_38",
    "chapter": 4,
    "level": 1,
    "topic": "Nhóm hàng hóa dịch vụ áp dụng thuế suất GTGT 5%",
    "q": "Mặt hàng hoặc dịch vụ nào sau đây thuộc diện áp dụng thuế suất GTGT 5% theo Điều 9 Luật Thuế GTGT 48/2024/QH15?",
    "options": [
      "Xe ô tô con chở người dưới 9 chỗ ngồi, xe mô tô dung tích xi-lanh trên 125 cm³ và các linh kiện phụ tùng thay thế chính hãng",
      "Thiết bị y tế, thuốc chữa bệnh; đồ dùng giảng dạy và học tập (bảng, phấn, thước, com-pa); đồ chơi trẻ em; bán/cho thuê mua nhà ở xã hội",
      "Dịch vụ ăn uống nhà hàng, lưu trú khách sạn 5 sao, dịch vụ spa chăm sóc sắc đẹp và tổ chức sự kiện giải trí cho khách hàng cá nhân",
      "Dịch vụ chuyển quyền sử dụng đất ở, bảo hiểm nhân thọ, bảo hiểm sức khỏe và dịch vụ vận chuyển hành khách công cộng bằng xe buýt"
    ],
    "answer": 1,
    "explain": "Trang 55–58 Chương 4 liệt kê nhóm 5%: nước sạch SX/sinh hoạt; phân bón/thuốc BVTV; thiết bị y tế/thuốc; đồ dùng dạy học; đồ chơi trẻ em; sách chịu thuế; KHKT; nghệ thuật dân gian; nhà ở xã hội; tàu cá/máy nông nghiệp."
  },
  {
    "id": "C4_39",
    "chapter": 4,
    "level": 1,
    "topic": "Đối tượng áp dụng phương pháp khấu trừ vs phương pháp trực tiếp",
    "q": "Theo mục 4 Chương 4, đối tượng nào KHÔNG được áp dụng phương pháp khấu trừ thuế GTGT (mà phải áp dụng phương pháp tính trực tiếp trên doanh thu)?",
    "options": [
      "Hộ, cá nhân sản xuất, kinh doanh (kể cả khi doanh thu trên 1 tỷ đồng)",
      "Hợp tác xã có doanh thu dưới 1 tỷ đồng nhưng tự nguyện đăng ký áp dụng phương pháp khấu trừ",
      "Tổ chức nước ngoài thăm dò khai thác dầu khí do bên Việt Nam kê khai, nộp thay",
      "Doanh nghiệp có doanh thu hằng năm từ 1 tỷ đồng trở lên thực hiện đầy đủ chế độ kế toán, hóa đơn"
    ],
    "answer": 0,
    "explain": "Trang 60 & 68 Chương 4: Phương pháp khấu trừ áp dụng cho cơ sở KD >= 1 tỷ hoặc tự nguyện (TRỪ hộ, cá nhân sản xuất kinh doanh). Hộ, cá nhân kinh doanh áp dụng phương pháp trực tiếp trên doanh thu (nếu vượt ngưỡng 1 tỷ)."
  },
  {
    "id": "C4_40",
    "chapter": 4,
    "level": 1,
    "topic": "Các trường hợp hoàn thuế GTGT khác (đầu tư, người nước ngoài, ODA, ngoại giao)",
    "q": "Ngoài xuất khẩu và cơ sở chỉ sản xuất hàng 5%, trường hợp nào sau đây được hoàn thuế GTGT theo mục 5 Chương 4?",
    "options": [
      "Cá nhân mang quốc tịch Việt Nam đi du lịch nội địa có hóa đơn giá trị gia tăng mua sắm hàng hóa tiêu dùng tại các siêu thị, trung tâm thương mại lớn trong nước",
      "Mọi doanh nghiệp thương mại trong nước cứ phát sinh số thuế GTGT đầu vào lớn hơn đầu ra trong một kỳ kê khai tháng bất kỳ đều được cơ quan thuế giải quyết hoàn ngay",
      "Cơ sở kinh doanh chuyên sản xuất, cung cấp hàng hóa và dịch vụ thuộc đối tượng không chịu thuế GTGT có phát sinh hóa đơn mua vào hợp pháp thanh toán chuyển khoản",
      "Dự án đầu tư mới còn GTGT đầu vào chưa khấu trừ >= 300 triệu sau bù trừ; người nước ngoài mang hàng hóa mua tại VN khi xuất cảnh; dự án ODA không hoàn lại; đối tượng miễn trừ ngoại giao"
    ],
    "answer": 3,
    "explain": "Trang 75–80 Chương 4: Các trường hợp hoàn thuế GTGT gồm xuất khẩu (>=300 tr), dự án đầu tư (>=300 tr), cơ sở chỉ KD hàng 5% (>=300 tr sau 12 tháng/4 quý), người nước ngoài xuất cảnh, ODA không hoàn lại/viện trợ nhân đạo, miễn trừ ngoại giao và quyết định cơ quan thẩm quyền."
  }
]);
})(window);
