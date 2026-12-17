(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C3_01",
    "chapter": 3,
    "level": 1,
    "topic": "Khái niệm & đặc điểm thuế TTĐB",
    "q": "Đặc điểm nào sau đây là ĐÚNG về thuế Tiêu thụ đặc biệt (TTĐB)?",
    "options": [
      "Thuế gián thu, chỉ thu một lần ở khâu sản xuất hoặc nhập khẩu, phạm vi hẹp và thuế suất cao",
      "Thuế trực thu, đánh ở mọi khâu lưu thông từ sản xuất đến bán lẻ",
      "Thuế gián thu đánh vào tất cả hàng hóa tiêu dùng thiết yếu hàng ngày",
      "Thuế có mức thuế suất thấp (1%–2%) để khuyến khích tiêu dùng đại trà"
    ],
    "answer": 0,
    "explain": "Theo mục 1.1–1.2 Chương 3, thuế TTĐB là thuế gián thu chỉ thu 1 lần, phạm vi hẹp (chỉ đánh vào hàng hóa/dịch vụ cần điều tiết), mức thuế suất cao nhằm thay đổi hành vi tiêu dùng."
  },
  {
    "id": "C3_02",
    "chapter": 3,
    "level": 1,
    "topic": "Luật Thuế TTĐB mới nhất",
    "q": "Luật Thuế tiêu thụ đặc biệt mới nhất được Quốc hội thông qua năm 2025 và có hiệu lực từ ngày 01/01/2026 là luật nào?",
    "options": [
      "Luật số 66/2025/QH15",
      "Luật số 48/2024/QH15",
      "Luật số 67/2025/QH15",
      "Luật số 108/2025/QH15"
    ],
    "answer": 0,
    "explain": "Luật Thuế tiêu thụ đặc biệt số 66/2025/QH15 được Quốc hội thông qua ngày 14/06/2025 và có hiệu lực từ 01/01/2026."
  },
  {
    "id": "C3_03",
    "chapter": 3,
    "level": 1,
    "topic": "Người nộp thuế TTĐB",
    "q": "Ai là người nộp thuế Tiêu thụ đặc biệt theo quy định của Luật Thuế TTĐB?",
    "options": [
      "Tổ chức, cá nhân sản xuất, nhập khẩu hàng hóa hoặc kinh doanh dịch vụ thuộc đối tượng chịu thuế TTĐB",
      "Chỉ riêng người tiêu dùng cuối cùng trực tiếp ra kho bạc nộp thuế",
      "Mọi cửa hàng tạp hóa bán lẻ bia, rượu mua lại từ nhà phân phối trong nước",
      "Doanh nghiệp vận tải thuê ngoài chở thuốc lá"
    ],
    "answer": 0,
    "explain": "Vì thuế TTĐB chỉ thu 1 lần nên người nộp thuế là cơ sở sản xuất, cơ sở nhập khẩu hàng hóa hoặc cơ sở kinh doanh dịch vụ chịu thuế TTĐB."
  },
  {
    "id": "C3_04",
    "chapter": 3,
    "level": 1,
    "topic": "Dịch vụ chịu thuế TTĐB",
    "q": "Nhóm dịch vụ nào sau đây thuộc đối tượng chịu thuế Tiêu thụ đặc biệt?",
    "options": [
      "Kinh doanh vũ trường, mát-xa, karaoke, casino, trò chơi điện tử có thưởng, đặt cược, golf, xổ số",
      "Kinh doanh dịch vụ lưu trú khách sạn, ăn uống và cắt tóc",
      "Kinh doanh vận tải hành khách công cộng và khám chữa bệnh",
      "Kinh doanh rạp chiếu phim, bảo tàng và công viên nước"
    ],
    "answer": 0,
    "explain": "Điều 2 / Mục 1.5 liệt kê 6 nhóm dịch vụ chịu thuế TTĐB: vũ trường; mát-xa & karaoke; casino & trò chơi điện tử có thưởng; đặt cược; golf (gồm thẻ hội viên, vé chơi); xổ số."
  },
  {
    "id": "C3_05",
    "chapter": 3,
    "level": 1,
    "topic": "Xe mô tô chịu thuế TTĐB",
    "q": "Xe mô tô hai bánh, xe mô tô ba bánh thuộc diện chịu thuế TTĐB khi có dung tích xi-lanh ở mức nào?",
    "options": [
      "Trên 125 cm³",
      "Từ 50 cm³ trở lên",
      "Từ 100 cm³ trở lên",
      "Trên 175 cm³"
    ],
    "answer": 0,
    "explain": "Chỉ xe mô tô hai bánh, ba bánh có dung tích xi-lanh trên 125 cm³ mới chịu thuế TTĐB (thuế suất 20%); xe từ 125 cm³ trở xuống không chịu thuế TTĐB."
  },
  {
    "id": "C3_06",
    "chapter": 3,
    "level": 1,
    "topic": "Vàng mã, hàng mã không chịu thuế",
    "q": "Khi sản xuất vàng mã, hàng mã, mặt hàng nào được loại trừ khỏi đối tượng chịu thuế TTĐB?",
    "options": [
      "Hàng mã là đồ chơi trẻ em, đồ dùng dạy học và dùng để trang trí",
      "Vàng mã dùng để cúng lễ truyền thống",
      "Tiền âm phủ, nhà lầu xe hơi bằng giấy dùng đốt cúng",
      "Hàng mã nhập khẩu có giá trị trên 1 triệu đồng"
    ],
    "answer": 0,
    "explain": "Mục 1.5 (trang 14): Vàng mã, hàng mã chịu thuế TTĐB (70%), KHÔNG bao gồm hàng mã là đồ chơi trẻ em, đồ dùng dạy học và dùng để trang trí."
  },
  {
    "id": "C3_07",
    "chapter": 3,
    "level": 1,
    "topic": "Giá tính thuế TTĐB hàng nhập khẩu",
    "q": "Công thức xác định giá tính thuế TTĐB (áp dụng thuế suất tỷ lệ %) đối với hàng hóa nhập khẩu là gì?",
    "options": [
      "Giá tính thuế nhập khẩu + Thuế nhập khẩu",
      "Giá tính thuế nhập khẩu - Thuế nhập khẩu",
      "Giá tính thuế nhập khẩu + Thuế nhập khẩu + Thuế GTGT",
      "Chỉ bằng giá FOB tại cảng xuất nước ngoài"
    ],
    "answer": 0,
    "explain": "Mục 3 (trang 29): Giá tính thuế TTĐB đối với hàng nhập khẩu = Giá tính thuế nhập khẩu + Thuế nhập khẩu."
  },
  {
    "id": "C3_08",
    "chapter": 3,
    "level": 1,
    "topic": "Thuế suất dịch vụ xổ số, golf",
    "q": "Theo Luật Thuế TTĐB 66/2025/QH15, mức thuế suất áp dụng cho kinh doanh xổ số và kinh doanh golf lần lượt là:",
    "options": [
      "Xổ số 15%; Golf 20%",
      "Xổ số 30%; Golf 40%",
      "Xổ số 10%; Golf 15%",
      "Xổ số 35%; Golf 30%"
    ],
    "answer": 0,
    "explain": "Thuế suất dịch vụ theo Luật 66/2025/QH15: Xổ số 15%, Golf 20%, Karaoke/Mát-xa/Đặt cược 30%, Casino/Trò chơi điện tử có thưởng 35%, Vũ trường 40%."
  },
  {
    "id": "C3_09",
    "chapter": 3,
    "level": 2,
    "topic": "Điểm mới về Điều hòa nhiệt độ (Luật 66/2025/QH15)",
    "q": "Điểm thay đổi quan trọng của Luật Thuế TTĐB 66/2025/QH15 đối với điều hòa nhiệt độ là gì?",
    "options": [
      "Chỉ đánh thuế điều hòa có công suất trên 24.000 BTU đến 90.000 BTU (miễn điều hòa dân dụng từ 24.000 BTU trở xuống)",
      "Đánh thuế toàn bộ mọi loại điều hòa từ 9.000 BTU đến 120.000 BTU",
      "Bỏ hoàn toàn thuế TTĐB đối với mọi loại điều hòa nhiệt độ",
      "Nếu tách rời cục nóng và cục lạnh để bán thì không phải chịu thuế TTĐB"
    ],
    "answer": 0,
    "explain": "Luật 66/2025/QH15 thu hẹp phạm vi: chỉ đánh thuế điều hòa trên 24.000 BTU đến 90.000 BTU (thuế suất 10%). Tuy nhiên, nếu bán/nhập tách riêng cục nóng hoặc cục lạnh vẫn chịu thuế như bộ hoàn chỉnh."
  },
  {
    "id": "C3_10",
    "chapter": 3,
    "level": 2,
    "topic": "Điểm mới về Nước giải khát có đường (Luật 66/2025/QH15)",
    "q": "Theo Luật Thuế TTĐB 66/2025/QH15, mặt hàng nước giải khát mới được bổ sung vào diện chịu thuế TTĐB có tiêu chí và lộ trình thuế suất như thế nào?",
    "options": [
      "Nước giải khát theo TCVN có hàm lượng đường trên 5g/100mL; áp dụng 8% từ 01/01/2027 và 10% từ 01/01/2028",
      "Tất cả nước giải khát đóng chai không phân biệt hàm lượng đường; áp dụng 20% ngay từ 01/01/2026",
      "Nước giải khát có đường trên 10g/100mL; áp dụng 5% từ 01/01/2026",
      "Chỉ áp dụng cho nước giải khát nhập khẩu với thuế suất 15%"
    ],
    "answer": 0,
    "explain": "Mục 1.5 (trang 12) nêu rõ: Nước giải khát theo Tiêu chuẩn quốc gia (TCVN) có hàm lượng đường trên 5g/100mL chịu thuế TTĐB 8% từ 01/01/2027 và tăng lên 10% từ đầu năm 2028."
  },
  {
    "id": "C3_11",
    "chapter": 3,
    "level": 2,
    "topic": "Lộ trình tăng thuế rượu, bia, thuốc lá (Luật 66/2025/QH15)",
    "q": "Theo Luật Thuế TTĐB số 66/2025/QH15, lộ trình cải cách thuế đối với thuốc lá điếu từ năm 2027 đến 2031 có đặc điểm gì mới?",
    "options": [
      "Áp dụng thuế hỗn hợp: giữ nguyên thuế suất tỷ lệ 75% và cộng thêm mức thuế tuyệt đối tăng dần từ 2.000đ/bao (2027) lên 10.000đ/bao (2031)",
      "Bỏ hoàn toàn thuế suất tỷ lệ 75%, chỉ thu thuế tuyệt đối 5.000đ/bao",
      "Giảm thuế suất tỷ lệ từ 75% xuống 50% để hỗ trợ nông dân trồng thuốc lá",
      "Chỉ áp dụng thuế tuyệt đối đối với xì gà, không áp dụng cho thuốc lá điếu"
    ],
    "answer": 0,
    "explain": "Luật 66/2025/QH15 chuyển thuốc lá sang cơ chế thuế hỗn hợp: duy trì 75% và cộng thuế tuyệt đối tăng từng năm giai đoạn 2027–2031 (thuốc lá điếu tăng 2.000đ/bao/năm, đạt 10.000đ/bao vào 2031)."
  },
  {
    "id": "C3_12",
    "chapter": 3,
    "level": 2,
    "topic": "Các loại xe chịu thuế vs không chịu thuế TTĐB",
    "q": "Loại xe nào sau đây KHÔNG thuộc đối tượng chịu thuế Tiêu thụ đặc biệt?",
    "options": [
      "Xe thiết kế vừa có chỗ ngồi vừa có chỗ đứng chở được từ 24 người trở lên; xe cứu thương; xe chạy trong khu vui chơi không đăng ký lưu hành",
      "Xe ô tô pick-up chở hàng cabin kép",
      "Xe ô tô tải VAN có 2 hàng ghế trở lên và vách ngăn cố định",
      "Xe chở người 4 bánh có gắn động cơ dưới 24 chỗ"
    ],
    "answer": 0,
    "explain": "Pick-up cabin kép, tải VAN >=2 hàng ghế có vách ngăn cố định, xe chở người 4 bánh <24 chỗ đều CHỊU thuế TTĐB. Xe cứu thương, chở phạm nhân, tang lễ, xe vừa ngồi vừa đứng >=24 người, xe chạy trong khu vui chơi không lưu hành KHÔNG chịu thuế TTĐB."
  },
  {
    "id": "C3_13",
    "chapter": 3,
    "level": 2,
    "topic": "Tàu bay, du thuyền không chịu thuế TTĐB",
    "q": "Khi nào tàu bay và du thuyền KHÔNG thuộc diện chịu thuế Tiêu thụ đặc biệt?",
    "options": [
      "Khi sử dụng cho mục đích kinh doanh vận chuyển hàng hóa, hành khách, kinh doanh du lịch (và tàu bay dùng cho an ninh, quốc phòng)",
      "Khi được cá nhân mua về sử dụng cho mục đích giải trí gia đình",
      "Khi có giá trị nhập khẩu dưới 10 tỷ đồng",
      "Tàu bay và du thuyền luôn chịu thuế TTĐB trong mọi trường hợp"
    ],
    "answer": 0,
    "explain": "Mục 1.5 chỉ đánh thuế tàu bay, du thuyền sử dụng cho mục đích dân dụng cá nhân; mục 1.6 miễn/không chịu thuế nếu dùng kinh doanh vận chuyển hàng hóa, hành khách, du lịch hoặc an ninh quốc phòng."
  },
  {
    "id": "C3_14",
    "chapter": 3,
    "level": 2,
    "topic": "Giá tính thuế TTĐB hàng bán trả góp, trả chậm",
    "q": "Giá tính thuế TTĐB đối với hàng hóa bán theo phương thức trả góp, trả chậm được xác định như thế nào?",
    "options": [
      "Là giá bán chưa có thuế GTGT và chưa có thuế TTĐB theo phương thức trả tiền một lần, không bao gồm lãi trả góp/trả chậm",
      "Là tổng số tiền khách hàng thanh toán qua các kỳ bao gồm cả tiền lãi trả góp",
      "Là số tiền thu được ở kỳ thanh toán đầu tiên",
      "Bằng giá thành sản xuất cộng thêm 10% lãi trả chậm"
    ],
    "answer": 0,
    "explain": "Mục 3 (trang 46): Giá tính thuế TTĐB hàng bán trả góp, trả chậm là giá bán trả tiền 1 lần chưa có GTGT và chưa có TTĐB, không bao gồm lãi trả góp, lãi trả chậm."
  },
  {
    "id": "C3_15",
    "chapter": 3,
    "level": 2,
    "topic": "Thời điểm xác định thuế TTĐB",
    "q": "Thời điểm xác định thuế TTĐB đối với hàng hóa sản xuất trong nước bán ra là thời điểm nào?",
    "options": [
      "Thời điểm chuyển giao quyền sở hữu hoặc quyền sử dụng hàng hóa cho người mua, không phân biệt đã thu tiền hay chưa",
      "Thời điểm người mua thanh toán đủ 100% tiền hàng qua ngân hàng",
      "Thời điểm bắt đầu đưa nguyên liệu vào dây chuyền sản xuất",
      "Ngày 31/12 cuối năm tài chính khi quyết toán thuế"
    ],
    "answer": 0,
    "explain": "Mục 3 (trang 48): Với hàng hóa là thời điểm chuyển giao quyền sở hữu hoặc sử dụng cho người mua; với dịch vụ là hoàn thành cung ứng hoặc lập hóa đơn; với hàng NK là đăng ký tờ khai hải quan."
  },
  {
    "id": "C3_16",
    "chapter": 3,
    "level": 2,
    "topic": "Mức giảm thuế TTĐB khi gặp thiên tai",
    "q": "Cơ sở sản xuất hàng chịu thuế TTĐB gặp thiên tai, tai nạn bất ngờ được xét giảm thuế tối đa không quá bao nhiêu phần trăm số thuế phải nộp của năm xảy ra thiệt hại?",
    "options": [
      "Không quá 30% số thuế phải nộp của năm xảy ra thiệt hại (và không vượt quá giá trị tài sản thiệt hại sau bồi thường)",
      "Không quá 50% số thuế phải nộp của năm xảy ra thiệt hại",
      "Được miễn giảm 100% số thuế trong năm xảy ra thiên tai",
      "Không quá 10% doanh thu bán hàng trong năm"
    ],
    "answer": 0,
    "explain": "Mục 4 (trang 51): Mức giảm căn cứ tổn thất thực tế nhưng không quá 30% số thuế phải nộp của năm xảy ra thiệt hại và không quá giá trị tài sản thiệt hại sau khi được bồi thường."
  },
  {
    "id": "C3_17",
    "chapter": 3,
    "level": 2,
    "topic": "Bán nhiều mặt hàng có thuế suất khác nhau",
    "q": "Nếu cơ sở sản xuất nhiều hàng hóa/dịch vụ chịu thuế TTĐB có mức thuế suất khác nhau nhưng KHÔNG hạch toán xác định riêng được theo từng mức thuế suất thì phải xử lý thế nào?",
    "options": [
      "Tính và nộp thuế theo mức thuế suất cao nhất của hàng hóa, dịch vụ mà cơ sở có sản xuất, kinh doanh",
      "Tính theo mức thuế suất bình quân cộng của các mặt hàng",
      "Áp dụng mức thuế suất thấp nhất để khuyến khích kê khai",
      "Được miễn nộp thuế TTĐB cho đến khi hoàn thiện sổ kế toán"
    ],
    "answer": 0,
    "explain": "Mục 3 (trang 47): Nếu không xác định được theo từng mức thuế suất thì phải tính và nộp thuế TTĐB theo mức thuế suất cao nhất của hàng hóa, dịch vụ mà cơ sở sản xuất, kinh doanh."
  },
  {
    "id": "C3_18",
    "chapter": 3,
    "level": 2,
    "topic": "Khấu trừ thuế TTĐB hàng nhập khẩu bán nội địa",
    "q": "Đối với hàng hóa nhập khẩu (trừ xăng) đã nộp thuế TTĐB ở khâu nhập khẩu, khi bán ra trong nước, số thuế TTĐB đã nộp ở khâu nhập khẩu không được khấu trừ hết (do bán lỗ hoặc chưa bán hết) được xử lý thế nào?",
    "options": [
      "Phần thuế TTĐB không được khấu trừ được hạch toán vào chi phí để tính thuế thu nhập doanh nghiệp",
      "Được hoàn trả bằng tiền mặt ngay tại chi cục hải quan",
      "Bị loại khỏi cả khấu trừ lẫn chi phí được trừ TNDN",
      "Được chuyển sang khấu trừ vào thuế GTGT đầu ra"
    ],
    "answer": 0,
    "explain": "Mục 5 (trang 53): Chỉ được khấu trừ phần ứng với số lượng hàng nhập khẩu chịu thuế bán ra; đối với số thuế TTĐB không được khấu trừ thì được hạch toán vào chi phí để tính thuế TNDN."
  },
  {
    "id": "C3_19",
    "chapter": 3,
    "level": 3,
    "topic": "Giá tính thuế TTĐB sản xuất trong nước (có quy đổi)",
    "q": "Công ty Nam Hải sản xuất 1.500 sản phẩm chịu thuế TTĐB bán ra trong nước với giá bán chưa có thuế GTGT là 580.000 đồng/sp. Biết thuế suất TTĐB là 45% (không chịu thuế BVMT). Số thuế TTĐB Công ty Nam Hải phải nộp là:",
    "options": [
      "270.000.000 đồng",
      "391.500.000 đồng",
      "600.000.000 đồng",
      "180.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá tính thuế TTĐB 1 sp = 580.000 / (1 + 45%) = 400.000 đồng. Thuế TTĐB phải nộp = 1.500 x 400.000 x 45% = 270.000.000 đồng (Ví dụ 2 trang 33)."
  },
  {
    "id": "C3_20",
    "chapter": 3,
    "level": 3,
    "topic": "Tính thuế TTĐB dịch vụ (xổ số)",
    "q": "Doanh nghiệp kinh doanh dịch vụ xổ số trong kỳ có doanh thu chưa thuế GTGT là 575.000.000 đồng. Biết thuế suất thuế TTĐB đối với dịch vụ xổ số là 15%. Số thuế TTĐB phải nộp là:",
    "options": [
      "75.000.000 đồng",
      "86.250.000 đồng",
      "500.000.000 đồng",
      "65.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá tính thuế TTĐB dịch vụ = 575.000.000 / (1 + 15%) = 500.000.000 đồng. Thuế TTĐB = 500.000.000 x 15% = 75.000.000 đồng (Bài tập 9 trang 43)."
  },
  {
    "id": "C3_21",
    "chapter": 3,
    "level": 3,
    "topic": "Tính thuế TTĐB hàng nhập khẩu qua 2 bước",
    "q": "Công ty X nhập khẩu 1.000 chai rượu mạnh với giá CIF 1.000.000 đồng/chai. Thuế suất thuế NK là 60%, thuế suất thuế TTĐB là 65%. Số thuế TTĐB công ty X phải nộp ở khâu nhập khẩu là:",
    "options": [
      "1.040.000.000 đồng",
      "650.000.000 đồng",
      "1.600.000.000 đồng",
      "600.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Thuế NK = 1.000 x 1.000.000 x 60% = 600.000.000đ. Giá tính thuế TTĐB = 1.000.000.000 + 600.000.000 = 1.600.000.000đ. Thuế TTĐB = 1.600.000.000 x 65% = 1.040.000.000 đồng (BT2 trang 35)."
  },
  {
    "id": "C3_22",
    "chapter": 3,
    "level": 3,
    "topic": "Ngoại lệ KHÔNG miễn thuế TTĐB với khu phi thuế quan",
    "q": "Hàng hóa nào sau đây bán từ nội địa vào khu phi thuế quan hoặc nhập khẩu cho doanh nghiệp chế xuất VẪN PHẢI chịu thuế Tiêu thụ đặc biệt?",
    "options": [
      "Xe ô tô chở người dưới 24 chỗ ngồi",
      "Điều hòa nhiệt độ 48.000 BTU lắp cho nhà xưởng của doanh nghiệp chế xuất",
      "Xăng các loại nhập từ nước ngoài vào khu phi thuế quan dùng trong khu phi thuế quan",
      "Rượu, bia từ nước ngoài nhập thẳng vào khu phi thuế quan chỉ tiêu thụ trong khu phi thuế quan"
    ],
    "answer": 0,
    "explain": "Mục 1.6 (trang 20) quy định rõ: hàng hóa vào khu PTQ không chịu thuế TTĐB TRỪ hai trường hợp: khu PTQ có dân cư sinh sống không hàng rào cứng và xe ô tô chở người dưới 24 chỗ."
  },
  {
    "id": "C3_23",
    "chapter": 3,
    "level": 3,
    "topic": "Giá tính thuế TTĐB hàng gia công & hợp tác kinh doanh",
    "q": "Công ty A nhận gia công thuốc lá điếu cho Công ty B. Giá tính thuế TTĐB đối với sản phẩm gia công này được xác định theo giá nào?",
    "options": [
      "Giá bán ra chưa có thuế GTGT, BVMT và TTĐB của cơ sở giao gia công (Công ty B) hoặc sản phẩm cùng loại tại cùng thời điểm",
      "Chỉ tính trên tiền công gia công mà Công ty A nhận được từ Công ty B",
      "Tổng tiền công gia công cộng chi phí bao bì, không bao gồm giá nguyên liệu chính",
      "Giá vốn thành phẩm tại kho của Công ty A"
    ],
    "answer": 0,
    "explain": "Mục 3 (trang 44): Với hàng gia công chịu thuế TTĐB, giá tính thuế TTĐB là giá bán ra của cơ sở giao gia công (hoặc sản phẩm cùng loại/tương đương) chưa GTGT, BVMT, TTĐB — khác với GTGT tính trên tiền công."
  },
  {
    "id": "C3_24",
    "chapter": 3,
    "level": 3,
    "topic": "Khấu trừ thuế TTĐB đối với xăng sinh học",
    "q": "Đối với xăng sinh học, số thuế TTĐB được khấu trừ của kỳ khai thuế được xác định trên cơ sở nào?",
    "options": [
      "Căn cứ vào số thuế TTĐB đã nộp hoặc đã trả trên một đơn vị nguyên liệu mua vào của kỳ khai thuế trước liền kề của xăng khoáng để sản xuất xăng sinh học",
      "Không được khấu trừ thuế TTĐB của xăng khoáng đầu vào",
      "Khấu trừ toàn bộ 100% số thuế TTĐB ghi trên hóa đơn mua xăng khoáng trong kỳ bất kể lượng sản xuất",
      "Chỉ được khấu trừ khi xuất khẩu xăng sinh học ra nước ngoài"
    ],
    "answer": 0,
    "explain": "Mục 5b (trang 52): Với xăng sinh học, số thuế TTĐB được khấu trừ dựa trên số thuế TTĐB đã nộp/đã trả trên 1 đơn vị nguyên liệu xăng khoáng mua vào của kỳ khai thuế trước liền kề."
  },
  {
    "id": "C3_25",
    "chapter": 3,
    "level": 3,
    "topic": "Tính thuế TTĐB hàng sản xuất có trừ Thuế BVMT (xăng/mặt hàng vừa chịu BVMT)",
    "q": "Một cơ sở sản xuất trong nước bán mặt hàng X vừa chịu thuế TTĐB (thuế suất 10%) vừa chịu thuế bảo vệ môi trường (mức 4.000 đồng/đơn vị). Nếu giá bán chưa có thuế GTGT là 26.000 đồng/đơn vị, giá tính thuế TTĐB của 1 đơn vị sản phẩm X là:",
    "options": [
      "20.000 đồng",
      "23.636 đồng",
      "22.000 đồng",
      "26.000 đồng"
    ],
    "answer": 0,
    "explain": "Theo công thức mục 3 (trang 32): Giá tính thuế TTĐB = (Giá bán chưa GTGT - Thuế BVMT) / (1 + Thuế suất TTĐB) = (26.000 - 4.000) / (1 + 10%) = 22.000 / 1,1 = 20.000 đồng."
  },
  {
    "id": "C3_26",
    "chapter": 3,
    "level": 3,
    "topic": "Xuất khẩu trực tiếp & ủy thác xuất khẩu",
    "q": "Doanh nghiệp Bình An sản xuất rượu và trực tiếp xuất khẩu 200 chai rượu ra nước ngoài với giá CIF 100.000 đ/chai (I+F = 20.000 đ/chai), thuế suất XK 5%, thuế suất TTĐB 35%. Thuế XK và thuế TTĐB phải nộp cho lô hàng này lần lượt là:",
    "options": [
      "Thuế XK = 800.000 đồng; Thuế TTĐB = 0 đồng",
      "Thuế XK = 1.000.000 đồng; Thuế TTĐB = 5.600.000 đồng",
      "Thuế XK = 800.000 đồng; Thuế TTĐB = 5.600.000 đồng",
      "Thuế XK = 0 đồng; Thuế TTĐB = 5.600.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá FOB = 100.000 - 20.000 = 80.000 đ/chai. Thuế XK = 200 x 80.000 x 5% = 800.000đ. Hàng do cơ sở sản xuất trực tiếp xuất khẩu ra nước ngoài KHÔNG chịu thuế TTĐB nên thuế TTĐB = 0 (BT7 trang 40)."
  },
  {
    "id": "C3_27",
    "chapter": 3,
    "level": 4,
    "topic": "Bẫy DNCX nhập khẩu ô tô dưới 24 chỗ",
    "q": "Một doanh nghiệp chế xuất (DNCX) nhập khẩu 10 chiếc xe ô tô 7 chỗ từ Nhật Bản với giá CIF 20.000 USD/chiếc (trong đó I+F = 700 USD/chiếc). Tỷ giá 25.000 đ/USD, thuế suất NK 45%, thuế suất TTĐB 50%. Số thuế NK và thuế TTĐB doanh nghiệp chế xuất này phải nộp lần lượt là:",
    "options": [
      "Thuế NK = 2.250.000.000 đồng; Thuế TTĐB = 3.625.000.000 đồng",
      "Thuế NK = 0 đồng; Thuế TTĐB = 0 đồng (do là DNCX)",
      "Thuế NK = 2.171.250.000 đồng; Thuế TTĐB = 3.498.125.000 đồng",
      "Thuế NK = 2.250.000.000 đồng; Thuế TTĐB = 2.500.000.000 đồng"
    ],
    "answer": 0,
    "explain": "DNCX nhập khẩu ô tô chở người dưới 24 chỗ KHÔNG được miễn/không chịu thuế (BT6 trang 39). Trị giá tính thuế NK = 10 x 20.000 x 25.000 = 5.000.000.000đ (dùng giá CIF, không trừ I+F). Thuế NK = 5 tỷ x 45% = 2.250.000.000đ. Giá tính thuế TTĐB = 5 tỷ + 2,25 tỷ = 7,25 tỷ. Thuế TTĐB = 7,25 tỷ x 50% = 3.625.000.000đ."
  },
  {
    "id": "C3_28",
    "chapter": 3,
    "level": 4,
    "topic": "Bẫy nhập khẩu rượu vào khu phi thuế quan",
    "q": "Doanh nghiệp Bình An nhập khẩu 100 chai rượu từ Hàn Quốc thẳng vào khu phi thuế quan (chỉ sử dụng trong khu phi thuế quan có hàng rào cứng), giá FOB 500 USD/chai, I+F cả lô 2.000 USD, tỷ giá 25.000 đ/USD, thuế suất NK 45%, TTĐB 50%. Tổng thuế NK và TTĐB phải nộp là:",
    "options": [
      "Thuế NK = 0 đồng; Thuế TTĐB = 0 đồng",
      "Thuế NK = 585.000.000 đồng; Thuế TTĐB = 942.500.000 đồng",
      "Thuế NK = 0 đồng; Thuế TTĐB = 650.000.000 đồng",
      "Thuế NK = 562.500.000 đồng; Thuế TTĐB = 906.250.000 đồng"
    ],
    "answer": 0,
    "explain": "Bẫy cực hay của BT8 (trang 42)! Hàng hóa (không phải ô tô <24 chỗ) nhập khẩu từ nước ngoài vào khu phi thuế quan có hàng rào cứng và chỉ sử dụng trong khu PTQ thuộc đối tượng KHÔNG chịu cả thuế NK lẫn thuế TTĐB!"
  },
  {
    "id": "C3_29",
    "chapter": 3,
    "level": 4,
    "topic": "Khấu trừ thuế TTĐB theo tỷ lệ nguyên liệu xuất dùng & bán ra (BT9)",
    "q": "Cơ sở A nhập khẩu 2.000 lít rượu nước, giá tính thuế NK 250.000 đ/lít, đã nộp thuế NK (20%) và thuế TTĐB (30%). Sau đó xuất kho 1.000 lít để sản xuất 20.000 chai rượu trái cây; xuất bán trong nước 18.000 chai với giá chưa thuế GTGT 486.000 đ/chai (thuế suất TTĐB rượu trái cây 35%). Số thuế TTĐB Cơ sở A còn phải nộp trong kỳ là:",
    "options": [
      "2.187.000.000 đồng",
      "2.268.000.000 đồng",
      "2.088.000.000 đồng",
      "2.160.000.000 đồng"
    ],
    "answer": 0,
    "explain": "1) Đầu vào 2.000L: Giá tính thuế TTĐB = 2.000 x 250.000 x (1 + 20%) = 600.000.000đ. Thuế TTĐB đã nộp cho 2.000L = 600 tr x 30% = 180.000.000đ (tức 90.000đ/lít). 2) Dùng 1.000L (= 90.000.000đ thuế TTĐB) SX ra 20.000 chai, nhưng chỉ xuất bán 18.000 chai (90% số SX) -> Thuế TTĐB đầu vào được khấu trừ = 90.000.000 x (18.000 / 20.000) = 81.000.000đ. 3) Đầu ra 18.000 chai: Giá tính thuế TTĐB 1 chai = 486.000 / 1,35 = 360.000đ. Thuế TTĐB đầu ra = 18.000 x 360.000 x 35% = 2.268.000.000đ. 4) Phải nộp = 2.268.000.000 - 81.000.000 = 2.187.000.000 đồng (BT9 trang 58)."
  },
  {
    "id": "C3_30",
    "chapter": 3,
    "level": 4,
    "topic": "Tính thuế TTĐB nhập khẩu gián tiếp qua FOB + I&F và tỷ giá",
    "q": "Công ty A nhập khẩu 1.000 chai rượu theo giá FOB 95 USD/chai, chi phí vận tải và bảo hiểm quốc tế 5 USD/chai, tỷ giá 24.500 đ/USD, thuế suất NK 10%, thuế suất TTĐB 45%. Số thuế TTĐB phải nộp là:",
    "options": [
      "1.212.750.000 đồng",
      "1.152.112.500 đồng",
      "1.102.500.000 đồng",
      "1.047.375.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá CIF 1 chai = 95 + 5 = 100 USD. Trị giá tính thuế NK = 1.000 x 100 x 24.500 = 2.450.000.000đ. Thuế NK = 2,45 tỷ x 10% = 245.000.000đ. Giá tính thuế TTĐB = 2.450 tr + 245 tr = 2.695.000.000đ. Thuế TTĐB = 2.695.000.000 x 45% = 1.212.750.000 đồng (BT1 trang 31)."
  },
  {
    "id": "C3_31",
    "chapter": 3,
    "level": 4,
    "topic": "Điều kiện hoàn thuế TTĐB khi tạm xuất tái nhập rồi bán nội địa",
    "q": "Một nhà máy sản xuất hàng chịu thuế TTĐB tạm xuất khẩu 500 sản phẩm ra nước ngoài dự triển lãm (chưa hết hạn miễn thuế XK/NK), sau đó tái nhập khẩu về Việt Nam và bán toàn bộ số hàng này tại thị trường nội địa. Nghĩa vụ thuế TTĐB phát sinh ở từng khâu ra sao?",
    "options": [
      "Khi tạm xuất và khi tái nhập đúng hạn không phải nộp thuế TTĐB; nhưng khi bán ra tại thị trường nội địa phải kê khai nộp thuế TTĐB",
      "Phải nộp thuế TTĐB ngay khi tái nhập khẩu vào Việt Nam",
      "Được miễn thuế TTĐB vĩnh viễn kể cả khi bán trong nước vì đã từng xuất khẩu",
      "Phải nộp thuế TTĐB cả lúc tạm xuất khẩu và lúc bán trong nước"
    ],
    "answer": 0,
    "explain": "Mục 1.6 (trang 16): Hàng tạm xuất - tái nhập trong thời hạn chưa phải nộp thuế XK, NK thì khi tái nhập không phải nộp thuế TTĐB, nhưng khi cơ sở sản xuất bán hàng hóa này trong nước thì phải nộp thuế TTĐB."
  },
  {
    "id": "C3_32",
    "chapter": 3,
    "level": 4,
    "topic": "Phân tích trường hợp điều hòa & linh kiện tách rời theo Luật 66/2025",
    "q": "Một doanh nghiệp nhập khẩu tách riêng 100 cục nóng của máy điều hòa nhiệt độ có công suất 36.000 BTU để bán lẻ trong nước (không phải loại lắp trên phương tiện vận tải). Theo Luật Thuế TTĐB 66/2025/QH15, nhận định nào đúng?",
    "options": [
      "100 cục nóng này VẪN thuộc đối tượng chịu thuế TTĐB (thuế suất 10%) như máy điều hòa hoàn chỉnh",
      "Không chịu thuế TTĐB vì chỉ nhập linh kiện rời chưa lắp thành máy hoàn chỉnh",
      "Không chịu thuế TTĐB vì công suất 36.000 BTU dưới ngưỡng 90.000 BTU",
      "Chỉ chịu thuế TTĐB nếu nhập đồng thời cả cục nóng và cục lạnh trong cùng một tờ khai"
    ],
    "answer": 0,
    "explain": "Luật 66/2025/QH15 quy định điều hòa công suất >24.000 đến 90.000 BTU chịu thuế TTĐB 10%, và nêu rõ: trường hợp bán hoặc nhập tách riêng từng bộ phận là cục nóng hoặc cục lạnh thì vẫn chịu thuế TTĐB như sản phẩm hoàn chỉnh."
  },
  {
    "id": "C3_33",
    "chapter": 3,
    "level": 1,
    "topic": "4 vai trò của thuế Tiêu thụ đặc biệt",
    "q": "Vai trò nào sau đây thuộc 4 vai trò chính của thuế Tiêu thụ đặc biệt (mục 1.3 Chương 3)?",
    "options": [
      "Định hướng sản xuất-nhập khẩu-tiêu dùng; Huy động nguồn thu cho NSNN; Huy động thuận lợi do thu một lần; Điều tiết thu nhập",
      "Hoàn thuế đầu vào cho mọi hàng hóa thiết yếu hàng ngày",
      "Đánh thuế trùng nhiều lần ở tất cả các khâu bán buôn và bán lẻ",
      "Cố định giá bán lẻ xăng dầu và điện sinh hoạt"
    ],
    "answer": 0,
    "explain": "Trang 8 Chương 3 nêu 4 vai trò của thuế TTĐB: (1) Định hướng SX, NK và tiêu dùng xã hội; (2) Huy động nguồn thu cho NSNN; (3) Huy động thuận lợi do thu 1 lần; (4) Điều tiết thu nhập."
  },
  {
    "id": "C3_34",
    "chapter": 3,
    "level": 1,
    "topic": "Thuế suất TTĐB cơ bản của Rượu và Bia năm 2026 (Luật 66/2025)",
    "q": "Theo Luật Thuế TTĐB số 66/2025/QH15 (năm 2026 — năm đầu có hiệu lực), mức thuế suất TTĐB đối với rượu từ 20 độ trở lên, rượu dưới 20 độ và bia lần lượt là:",
    "options": [
      "Rượu >= 20 độ: 65%; Rượu < 20 độ: 35%; Bia: 65%",
      "Rượu >= 20 độ: 35%; Rượu < 20 độ: 15%; Bia: 50%",
      "Đồng loạt 75% cho tất cả các loại rượu và bia",
      "Rượu >= 20 độ: 90%; Rượu < 20 độ: 60%; Bia: 90%"
    ],
    "answer": 0,
    "explain": "Theo Luật 66/2025/QH15: Năm 2026 áp dụng mức khởi đầu lộ trình là 65% (rượu >= 20 độ và bia) và 35% (rượu < 20 độ), sau đó tăng mỗi năm 5% đến 2031 (đạt 90% và 60%)."
  },
  {
    "id": "C3_35",
    "chapter": 3,
    "level": 1,
    "topic": "Thuế suất TTĐB của Xăng, Bài lá, Vàng mã, Điều hòa",
    "q": "Theo Luật Thuế TTĐB 66/2025/QH15, mức thuế suất áp dụng đối với xăng các loại, điều hòa chịu thuế (>24.000–90.000 BTU), bài lá và vàng mã lần lượt là:",
    "options": [
      "Xăng 10%; Điều hòa 10%; Bài lá 40%; Vàng mã 70%",
      "Xăng 20%; Điều hòa 25%; Bài lá 50%; Vàng mã 30%",
      "Xăng 5%; Điều hòa 15%; Bài lá 30%; Vàng mã 50%",
      "Đồng loạt 40% cho cả 4 mặt hàng"
    ],
    "answer": 0,
    "explain": "Biểu thuế Luật 66/2025/QH15: Xăng các loại 10%, Điều hòa (>24.000 đến 90.000 BTU) 10%, Bài lá 40%, Vàng mã/hàng mã 70%."
  },
  {
    "id": "C3_36",
    "chapter": 3,
    "level": 1,
    "topic": "Thuế suất TTĐB nhóm dịch vụ giải trí (Vũ trường, Karaoke, Casino, Đặt cược)",
    "q": "Theo Luật Thuế TTĐB 66/2025/QH15, mức thuế suất đối với kinh doanh vũ trường, casino và karaoke/mát-xa/đặt cược lần lượt là:",
    "options": [
      "Vũ trường 40%; Casino 35%; Karaoke, mát-xa, đặt cược 30%",
      "Vũ trường 30%; Casino 40%; Karaoke 20%",
      "Vũ trường 50%; Casino 50%; Karaoke 35%",
      "Đồng loạt 20% cho tất cả các dịch vụ"
    ],
    "answer": 0,
    "explain": "Điều 8 Luật 66/2025/QH15: Vũ trường 40%; Casino & trò chơi điện tử có thưởng 35%; Karaoke, mát-xa, đặt cược 30%; Golf 20%; Xổ số 15%."
  },
  {
    "id": "C3_37",
    "chapter": 3,
    "level": 1,
    "topic": "Công thức tính thuế TTĐB áp dụng thuế tuyệt đối",
    "q": "Công ty A sản xuất và bán 2.000 điếu thuốc lá thuộc diện áp dụng mức thuế tuyệt đối 2.000 đồng/điếu (bán giá 1.500 đồng/điếu). Số thuế TTĐB theo phương pháp tuyệt đối Công ty A phải nộp là:",
    "options": [
      "4.000.000 đồng",
      "3.000.000 đồng",
      "2.000.000 đồng",
      "1.500.000 đồng"
    ],
    "answer": 0,
    "explain": "Trang 27 Chương 3: Thuế TTĐB tuyệt đối = Mức thuế tuyệt đối × Lượng hàng hóa chịu thuế = 2.000 × 2.000 = 4.000.000 đồng (không phụ thuộc giá bán 1.500đ)."
  },
  {
    "id": "C3_38",
    "chapter": 3,
    "level": 1,
    "topic": "Thời điểm xác định thuế TTĐB đối với dịch vụ và hàng nhập khẩu",
    "q": "Thời điểm xác định thuế TTĐB đối với kinh doanh dịch vụ và đối với hàng hóa nhập khẩu lần lượt là:",
    "options": [
      "Dịch vụ: thời điểm hoàn thành việc cung ứng dịch vụ hoặc lập hóa đơn; Hàng nhập khẩu: thời điểm đăng ký tờ khai hải quan",
      "Dịch vụ: khi khách hàng đặt cọc 10%; Hàng nhập khẩu: khi bán ra thị trường nội địa",
      "Cả hai đều tính vào ngày cuối cùng của năm tài chính",
      "Dịch vụ: khi kết thúc hợp đồng thuê mặt bằng; Hàng nhập khẩu: khi tàu cập cảng"
    ],
    "answer": 0,
    "explain": "Trang 48 Chương 3: Đối với dịch vụ là thời điểm hoàn thành việc cung ứng dịch vụ hoặc thời điểm lập hóa đơn; đối với hàng nhập khẩu là thời điểm đăng ký tờ khai hải quan."
  },
  {
    "id": "C3_39",
    "chapter": 3,
    "level": 1,
    "topic": "Các trường hợp hoàn thuế TTĐB cơ bản",
    "q": "Người nộp thuế TTĐB được hoàn lại số tiền thuế TTĐB đã nộp trong trường hợp nào sau đây (mục 4 Chương 3)?",
    "options": [
      "Hàng tạm nhập khẩu-tái xuất khẩu; nguyên liệu nhập khẩu để sản xuất/gia công hàng đã thực tế xuất khẩu; số thuế đã nộp lớn hơn số thuế phải nộp khi quyết toán",
      "Hàng hóa bán chậm bị tồn kho quá 6 tháng trong nước",
      "Doanh nghiệp kinh doanh bị lỗ do chi phí quản lý tăng cao",
      "Hàng hóa đã nộp thuế TTĐB sau đó bán giảm giá khuyến mại trong nước"
    ],
    "answer": 0,
    "explain": "Trang 49–50 Chương 3: Được hoàn thuế TTĐB đối với hàng TNTX; nguyên liệu NK dùng SX/gia công hàng thực tế XK; nộp thừa khi quyết toán; theo quyết định cơ quan thẩm quyền hoặc điều ước quốc tế."
  },
  {
    "id": "C3_40",
    "chapter": 3,
    "level": 1,
    "topic": "Điều kiện được khấu trừ thuế TTĐB",
    "q": "Để được khấu trừ thuế TTĐB đã nộp ở khâu nguyên liệu hoặc khâu nhập khẩu, người nộp thuế cần đáp ứng điều kiện cơ bản nào (mục 5)?",
    "options": [
      "Có đầy đủ chứng từ hợp pháp và thuộc 1 trong 2 trường hợp: dùng NVL đã nộp TTĐB để SX hàng hóa cũng chịu TTĐB, hoặc hàng NK (trừ xăng) đã nộp TTĐB khi bán nội địa",
      "Chỉ cần có bản kê tự lập bằng tay, không cần hóa đơn chứng từ",
      "Áp dụng cho mọi hàng hóa kể cả dùng NVL chịu TTĐB để sản xuất hàng không chịu TTĐB",
      "Chỉ áp dụng khi doanh nghiệp xuất khẩu toàn bộ 100% sản phẩm"
    ],
    "answer": 0,
    "explain": "Trang 54 Chương 3: Điều kiện khấu trừ gồm có đầy đủ chứng từ hợp pháp và sử dụng NVL (đã nộp TTĐB) để SX hàng hóa cũng chịu TTĐB, hoặc hàng hóa nhập khẩu (trừ xăng) đã nộp TTĐB khi bán nội địa."
  }
]);
})(window);
