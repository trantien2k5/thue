(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C5_01",
    "chapter": 5,
    "level": 1,
    "topic": "Khái niệm & tính chất thuế TNDN",
    "q": "Thuế Thu nhập doanh nghiệp (TNDN) là loại thuế như thế nào?",
    "options": [
      "Thuế tiêu dùng chỉ đánh một lần vào hàng hóa xa xỉ nhập khẩu và do người mua cuối cùng trực tiếp chịu",
      "Thuế trực thu đánh trực tiếp vào thu nhập chịu thuế của doanh nghiệp và phụ thuộc vào kết quả kinh doanh",
      "Khoản lệ phí cố định thu hàng năm theo vốn điều lệ và không phụ thuộc vào doanh thu hay chi phí được trừ",
      "Thuế gián thu tính trên doanh thu gộp phát sinh trong kỳ bất kể doanh nghiệp có lãi hay bị lỗ"
    ],
    "answer": 1,
    "explain": "Mục 1.1–1.2 Chương 5: Thuế TNDN là thuế trực thu đánh vào thu nhập chịu thuế (doanh thu trừ chi phí hợp lý cộng thu nhập khác) và phụ thuộc vào kết quả kinh doanh của người nộp thuế."
  },
  {
    "id": "C5_02",
    "chapter": 5,
    "level": 1,
    "topic": "Luật Thuế TNDN 2025 mới nhất",
    "q": "Luật Thuế thu nhập doanh nghiệp mới nhất số 67/2025/QH15 có hiệu lực thi hành từ ngày nào?",
    "options": [
      "Ngày 01/07/2026 (áp dụng cho kỳ tính thuế từ năm 2026)",
      "Ngày 01/01/2024 (áp dụng cho kỳ tính thuế từ năm 2024)",
      "Ngày 01/10/2025 (áp dụng cho kỳ tính thuế từ năm 2025)",
      "Ngày 01/01/2027 (áp dụng cho kỳ tính thuế từ năm 2027)"
    ],
    "answer": 2,
    "explain": "Trang 2 và 48 Chương 5: Luật Thuế TNDN số 67/2025/QH15 (hướng dẫn bởi Nghị định 320/2025/NĐ-CP) có hiệu lực từ ngày 01/10/2025 và áp dụng cho kỳ tính thuế 2025."
  },
  {
    "id": "C5_03",
    "chapter": 5,
    "level": 1,
    "topic": "Công thức xác định thu nhập tính thuế TNDN",
    "q": "Công thức đúng để xác định Thu nhập tính thuế (TNTT) TNDN qua 2 bước là gì?",
    "options": [
      "TNCT = Doanh thu - Chi phí được trừ + Thu nhập khác; sau đó TNTT = TNCT - Thu nhập được miễn thuế - Các khoản lỗ được kết chuyển",
      "TNCT = Doanh thu + Thu nhập khác - Toàn bộ chi phí kế toán; sau đó TNTT = TNCT + Thu nhập được miễn thuế - Các khoản lỗ kết chuyển",
      "TNCT = Doanh thu - Chi phí được trừ - Thu nhập khác; sau đó TNTT = TNCT - Thu nhập chịu thuế khác - Các khoản lỗ được kết chuyển",
      "TNCT = Doanh thu chưa GTGT - Giá vốn hàng bán; sau đó TNTT = TNCT - Thu nhập được miễn thuế + Các khoản lỗ của năm trước chuyển sang"
    ],
    "answer": 0,
    "explain": "Mục 4 (trang 21): Bước 1 tính TNCT = Doanh thu - Chi phí được trừ + Thu nhập khác; Bước 2 tính TNTT = TNCT - Thu nhập miễn thuế - Lỗ kết chuyển theo quy định."
  },
  {
    "id": "C5_04",
    "chapter": 5,
    "level": 1,
    "topic": "3 mức thuế suất TNDN theo quy mô doanh thu (Luật 67/2025)",
    "q": "Theo Luật Thuế TNDN 67/2025/QH15, ba mức thuế suất áp dụng theo quy mô tổng doanh thu năm của doanh nghiệp (không thuộc diện dầu khí/tài nguyên quý hiếm/ưu đãi riêng) là:",
    "options": [
      "20% đồng loạt cho mọi quy mô doanh nghiệp thông thường, không phân biệt tổng doanh thu năm đạt được",
      "15% (doanh thu không quá 3 tỷ), 17% (trên 3 tỷ đến không quá 50 tỷ) và 20% (phổ thông / trên 50 tỷ)",
      "10% (doanh thu không quá 5 tỷ), 15% (trên 5 tỷ đến không quá 50 tỷ) và 25% (phổ thông / trên 50 tỷ)",
      "12% (doanh thu không quá 3 tỷ), 17% (trên 3 tỷ đến không quá 100 tỷ) và 20% (phổ thông / trên 100 tỷ)"
    ],
    "answer": 1,
    "explain": "Trang 48-49 Chương 5: Luật 67/2025/QH15 quy định 15% cho DN siêu nhỏ DT <= 3 tỷ; 17% cho DN có DT năm trước liền kề > 3 tỷ đến <= 50 tỷ; 20% phổ thông / DT > 50 tỷ."
  },
  {
    "id": "C5_05",
    "chapter": 5,
    "level": 1,
    "topic": "Thời hạn chuyển lỗ TNDN",
    "q": "Doanh nghiệp phát sinh lỗ sau quyết toán thuế TNDN được chuyển lỗ liên tục vào thu nhập chịu thuế của các năm tiếp theo tối đa bao lâu?",
    "options": [
      "Không quá 03 năm, kể từ năm phát sinh lỗ đầu tiên",
      "Không quá 05 năm, kể từ năm tiếp theo năm phát sinh lỗ",
      "Được chuyển lỗ vĩnh viễn cho đến khi bù đắp hết số lỗ",
      "Không quá 10 năm, không bắt buộc liên tục giữa các năm"
    ],
    "answer": 1,
    "explain": "Trang 45 Chương 5: Thời gian chuyển lỗ tính liên tục không quá 05 năm, kể từ năm tiếp theo năm phát sinh lỗ."
  },
  {
    "id": "C5_06",
    "chapter": 5,
    "level": 1,
    "topic": "Thời điểm ghi nhận doanh thu tính thuế TNDN",
    "q": "Theo quy định, doanh thu để tính thu nhập chịu thuế TNDN được xác định khi nào?",
    "options": [
      "Chỉ ghi nhận khi khách hàng xác nhận đã bán hết hàng",
      "Chỉ khi doanh nghiệp đã nhận đủ tiền mặt hoặc tiền chuyển khoản về tài khoản",
      "Chỉ tính trên phần tiền hàng thu được trước ngày 31/12",
      "Không phân biệt đã thu được tiền hay chưa thu được tiền"
    ],
    "answer": 3,
    "explain": "Trang 22 Chương 5: Doanh thu tính TNCT là toàn bộ tiền bán hàng, gia công, cung ứng dịch vụ (kể cả trợ giá, phụ thu, phụ trội) không phân biệt đã thu tiền hay chưa."
  },
  {
    "id": "C5_07",
    "chapter": 5,
    "level": 1,
    "topic": "Quỹ phát triển khoa học và công nghệ",
    "q": "Doanh nghiệp được trích lập Quỹ phát triển khoa học và công nghệ tối đa bao nhiêu phần trăm thu nhập tính thuế hàng năm?",
    "options": [
      "Tối đa 50% thu nhập tính thuế hàng năm",
      "Tối đa 20% thu nhập tính thuế hàng năm",
      "Không giới hạn tỷ lệ trích lập tối đa",
      "Tối đa 5% thu nhập tính thuế hàng năm"
    ],
    "answer": 1,
    "explain": "Trang 47 Chương 5: Doanh nghiệp được trích tối đa 20% thu nhập tính thuế hàng năm để lập Quỹ phát triển KH&CN."
  },
  {
    "id": "C5_08",
    "chapter": 5,
    "level": 1,
    "topic": "Thu nhập miễn thuế từ góp vốn trong nước",
    "q": "Thu nhập được chia từ hoạt động góp vốn, mua cổ phần, liên doanh, liên kết với doanh nghiệp trong nước (sau khi bên nhận góp vốn đã nộp thuế TNDN) được xử lý thế nào?",
    "options": [
      "Được miễn thuế TNDN (kể cả khi bên nhận góp vốn được hưởng ưu đãi thuế TNDN)",
      "Phải khấu trừ tại nguồn 5% thuế thu nhập đầu tư vốn như đối với cá nhân",
      "Phải cộng vào thu nhập khác để nộp thêm 20% thuế TNDN trong kỳ tính thuế",
      "Chỉ được miễn 50% số thu nhập được chia, phần còn lại phải kê khai nộp thuế"
    ],
    "answer": 0,
    "explain": "Khoản 7 mục 3 (trang 14): Thu nhập được chia từ góp vốn, mua cổ phần, liên doanh, liên kết với DN trong nước sau khi đã nộp thuế TNDN được miễn thuế TNDN."
  },
  {
    "id": "C5_09",
    "chapter": 5,
    "level": 2,
    "topic": "Phạm vi thu nhập chịu thuế của DN Việt Nam vs DN nước ngoài",
    "q": "Theo Luật Thuế TNDN 67/2025/QH15, doanh nghiệp thành lập theo pháp luật Việt Nam và doanh nghiệp nước ngoài không có cơ sở thường trú tại Việt Nam (như kinh doanh TMĐT, nền tảng số) phải nộp thuế TNDN đối với phạm vi thu nhập nào?",
    "options": [
      "DN Việt Nam nộp đối với thu nhập phát sinh tại VN; DN nước ngoài không có CSTT được miễn hoàn toàn thuế TNDN tại Việt Nam",
      "DN Việt Nam chỉ nộp thuế cho thu nhập ngoài VN nếu chuyển tiền về nước; DN nước ngoài không có CSTT nộp trên thu nhập toàn cầu",
      "DN Việt Nam nộp đối với thu nhập phát sinh tại VN và ngoài VN; DN nước ngoài không có CSTT nộp đối với thu nhập phát sinh tại VN",
      "Cả DN Việt Nam và DN nước ngoài không có CSTT đều chỉ nộp thuế TNDN đối với phần thu nhập phát sinh trong phạm vi lãnh thổ Việt Nam"
    ],
    "answer": 2,
    "explain": "Mục 2 (trang 7-8): DN thành lập tại VN nộp thuế đối với TNCT phát sinh tại VN và ngoài VN; DN nước ngoài không có CSTT (gồm cả TMĐT, nền tảng số) nộp đối với TNCT phát sinh tại VN."
  },
  {
    "id": "C5_10",
    "chapter": 5,
    "level": 2,
    "topic": "Doanh thu tính TNDN theo phương pháp GTGT khấu trừ vs trực tiếp",
    "q": "Doanh nghiệp A nộp GTGT theo phương pháp khấu trừ bán hàng ghi giá bán 500.000đ, thuế GTGT 50.000đ, tổng thanh toán 550.000đ. Doanh nghiệp B nộp GTGT theo phương pháp trực tiếp xuất hóa đơn bán hàng ghi giá bán 550.000đ. Doanh thu để tính TNCT TNDN của A và B lần lượt là:",
    "options": [
      "A: 500.000 đồng; B: 550.000 đồng",
      "Cả A và B đều là 500.000 đồng",
      "Cả A và B đều là 550.000 đồng",
      "A: 550.000 đồng; B: 500.000 đồng"
    ],
    "answer": 0,
    "explain": "Trang 23-24 Chương 5: DN nộp GTGT khấu trừ ghi nhận doanh thu tính TNDN chưa gồm thuế GTGT (500.000đ); DN nộp GTGT trực tiếp ghi nhận doanh thu bao gồm cả thuế GTGT (550.000đ)."
  },
  {
    "id": "C5_11",
    "chapter": 5,
    "level": 2,
    "topic": "Điều kiện thanh toán không dùng tiền mặt chi phí TNDN (Luật 67/2025 & NĐ 320/2025)",
    "q": "Theo Luật Thuế TNDN 67/2025/QH15 và Nghị định 320/2025/NĐ-CP, các khoản chi mua hàng hóa, dịch vụ từng lần có hóa đơn từ bao nhiêu trở lên bắt buộc phải có chứng từ thanh toán không dùng tiền mặt mới được tính vào chi phí được trừ?",
    "options": [
      "Từ 5 triệu đồng trở lên",
      "Từ 10 triệu đồng trở lên",
      "Từ 20 triệu đồng trở lên",
      "Từ 50 triệu đồng trở lên"
    ],
    "answer": 0,
    "explain": "Mục 4c (trang 32 Chương 5): Các khoản chi có đủ hóa đơn, chứng từ thanh toán không dùng tiền mặt cho hóa đơn từ 5 triệu đồng trở lên mới được tính vào chi phí được trừ."
  },
  {
    "id": "C5_12",
    "chapter": 5,
    "level": 2,
    "topic": "Các khoản miễn thuế mới về xanh & R&D (Luật 67/2025)",
    "q": "Điểm mới về thu nhập được miễn thuế trong Luật Thuế TNDN 67/2025/QH15 bao gồm khoản thu nhập nào sau đây?",
    "options": [
      "Thu nhập từ kinh doanh casino và trò chơi điện tử có thưởng; kinh doanh xổ số kiến thiết; phí bảo hiểm nhân thọ thương mại trong nước",
      "Thu nhập từ chuyển nhượng bất động sản thương mại tại đô thị loại đặc biệt; lãi cho vay ngoại tệ ngắn hạn; dịch vụ tư vấn quản lý doanh nghiệp",
      "Chuyển nhượng tín chỉ các-bon lần đầu; tiền lãi & chuyển nhượng lần đầu trái phiếu xanh; thu nhập R&D/sản phẩm công nghệ mới lần đầu (tối đa 03 năm)",
      "Lãi tiền gửi ngân hàng thương mại thông thường; thu nhập từ bán ngoại tệ; khoản thu thanh lý tài sản cố định đã hết khấu hao và bán phế liệu"
    ],
    "answer": 2,
    "explain": "Khoản 4 và khoản 10 mục 3 (trang 12, 16): Luật 67/2025 miễn thuế tối đa 03 năm cho hợp đồng R&D/công nghệ mới/SX thử nghiệm, và miễn thuế cho chuyển nhượng tín chỉ các-bon/chứng chỉ giảm phát thải lần đầu, lãi và chuyển nhượng lần đầu trái phiếu xanh."
  },
  {
    "id": "C5_13",
    "chapter": 5,
    "level": 2,
    "topic": "Thu nhập miễn thuế của DN sử dụng lao động đặc thù",
    "q": "Doanh nghiệp hoạt động sản xuất kinh doanh hàng hóa, dịch vụ (không thuộc lĩnh vực tài chính, kinh doanh BĐS) được miễn thuế TNDN khi sử dụng lao động là người khuyết tật, người sau cai nghiện ma túy, người nhiễm HIV/AIDS với điều kiện nào?",
    "options": [
      "Chiếm từ 30% tổng số lao động bình quân trong năm trở lên và doanh nghiệp có số lao động bình quân năm từ 20 người trở lên",
      "Chiếm từ 20% tổng số lao động bình quân trở lên và áp dụng cho mọi doanh nghiệp, kể cả lĩnh vực tài chính và bất động sản",
      "Chiếm từ 50% tổng số lao động bình quân trong năm trở lên và không giới hạn quy mô tổng số lao động bình quân trong năm",
      "Chiếm từ 10% tổng số lao động bình quân trong năm trở lên và doanh nghiệp có từ 05 lao động ký hợp đồng trở lên trong năm"
    ],
    "answer": 0,
    "explain": "Khoản 5 mục 3 (trang 13): Từ 30% số lao động bình quân năm trở lên và tổng số lao động bình quân trong năm từ 20 người trở lên (không áp dụng cho tài chính, kinh doanh bất động sản)."
  },
  {
    "id": "C5_14",
    "chapter": 5,
    "level": 2,
    "topic": "Các khoản chi liên quan tiền lương không được trừ",
    "q": "Khoản tiền lương, thù lao nào sau đây KHÔNG được tính vào chi phí được trừ khi xác định thu nhập chịu thuế TNDN?",
    "options": [
      "Tiền lương, tiền công của chủ doanh nghiệp tư nhân, chủ công ty TNHH MTV do cá nhân làm chủ; thù lao trả cho sáng lập viên không trực tiếp điều hành",
      "Tiền lương, tiền công thực tế trả cho nhân viên kế toán và bộ phận quản lý có hợp đồng lao động, bảng lương và chứng từ chi trả hợp pháp theo quy định",
      "Chi phí đào tạo nâng cao tay nghề, bồi dưỡng chuyên môn nghiệp vụ cho người lao động phục vụ trực tiếp cho hoạt động sản xuất kinh doanh của đơn vị",
      "Tiền thưởng năng suất, thưởng sáng kiến cho công nhân trực tiếp sản xuất được quy định cụ thể điều kiện hưởng và mức hưởng trong hợp đồng lao động"
    ],
    "answer": 0,
    "explain": "Khoản h mục 4 (trang 37): Không được trừ tiền lương của chủ DNTN, chủ TNHH MTV do cá nhân làm chủ; thù lao sáng lập viên không trực tiếp tham gia điều hành; hoặc khoản lương hạch toán nhưng thực tế không chi trả."
  },
  {
    "id": "C5_15",
    "chapter": 5,
    "level": 2,
    "topic": "Chi phí tài trợ ĐƯỢC trừ vs KHÔNG được trừ",
    "q": "Khoản tài trợ nào sau đây ĐƯỢC tính vào chi phí được trừ khi tính thuế TNDN theo Luật 67/2025/QH15?",
    "options": [
      "Khoản tiền nộp phạt vi phạm hành chính về thuế, môi trường, giao thông và tiền chậm nộp tiền thuế vào ngân sách nhà nước theo quyết định xử phạt",
      "Khoản tài trợ đúng quy định cho giáo dục, y tế, văn hóa, khắc phục thiên tai, làm nhà đại đoàn kết, hoặc tài trợ nghiên cứu khoa học/đổi mới sáng tạo",
      "Khoản chi đóng góp ủng hộ tự phát cho cá nhân, tổ chức bên ngoài doanh nghiệp nhưng không có đầy đủ hồ sơ, biên bản xác nhận tài trợ theo quy định",
      "Khoản tài trợ trực tiếp cho giải bóng đá phong trào và sự kiện giao lưu nội bộ của công ty đối tác không thuộc các đối tượng được pháp luật quy định"
    ],
    "answer": 1,
    "explain": "Điểm b5 (trang 28) cho phép trừ các khoản tài trợ cho giáo dục, y tế, văn hóa, khắc phục thiên tai/dịch bệnh, làm nhà đại đoàn kết/chính sách, địa bàn ĐBKK và tài trợ R&D/đổi mới sáng tạo/chuyển đổi số; các khoản tài trợ ngoài quy định (điểm n) không được trừ."
  },
  {
    "id": "C5_16",
    "chapter": 5,
    "level": 2,
    "topic": "Các khoản thu nhập khác chịu thuế TNDN",
    "q": "Khoản thu nào sau đây phải hạch toán vào 'Thu nhập khác' để tính thu nhập chịu thuế TNDN?",
    "options": [
      "Vốn góp điều lệ ban đầu của các cổ đông sáng lập; khoản vốn chủ sở hữu góp bổ sung trong năm; tiền thặng dư vốn cổ phần phát hành thêm",
      "Thu nhập từ cổ tức được chia sau khi doanh nghiệp trong nước đã nộp đủ thuế TNDN; tiền thuế GTGT đầu ra thu hộ Nhà nước theo khấu trừ",
      "Tiền vay ngân hàng thương mại giải ngân theo hợp đồng tín dụng; khoản nhận ký quỹ, đặt cọc tạm thời sẽ hoàn trả khi kết thúc hợp đồng",
      "Nợ khó đòi đã xóa nay đòi được; khoản nợ phải trả không xác định được chủ nợ; tiền phạt bồi thường do đối tác vi phạm hợp đồng; bán phế liệu"
    ],
    "answer": 3,
    "explain": "Trang 42-44 Chương 5 liệt kê thu nhập khác gồm: chuyển nhượng vốn/BĐS/TS, cho thuê TS, lãi tiền gửi/cho vay, bán ngoại tệ, nợ khó đòi đã xóa nay đòi được, nợ không rõ chủ nợ, tiền phạt hợp đồng thu được, quà biếu tặng, phế liệu phế phẩm."
  },
  {
    "id": "C5_17",
    "chapter": 5,
    "level": 2,
    "topic": "Thuế suất dầu khí và tài nguyên quý hiếm",
    "q": "Theo Luật Thuế TNDN 67/2025/QH15, thuế suất đối với hoạt động thăm dò, khai thác tài nguyên quý hiếm (vàng, bạc, đá quý, đất hiếm...) là bao nhiêu?",
    "options": [
      "20% như các doanh nghiệp sản xuất kinh doanh thông thường (hoặc 17% nếu doanh thu năm trước liền kề dưới 50 tỷ đồng)",
      "70% áp dụng thống nhất trong mọi trường hợp, không phân biệt vị trí địa lý hay điều kiện của mỏ khai thác",
      "25% đến 50% do Thủ tướng Chính phủ quyết định cụ thể cho từng mỏ, tương tự hoạt động tìm kiếm, thăm dò dầu khí",
      "50% (hoặc 40% nếu mỏ có từ 70% diện tích được giao trở lên ở địa bàn kinh tế - xã hội đặc biệt khó khăn)"
    ],
    "answer": 3,
    "explain": "Trang 48 Chương 5: Khai thác tài nguyên quý hiếm chịu 50% (40% nếu >=70% diện tích tại địa bàn ĐBKK). Còn tìm kiếm, thăm dò, khai thác dầu khí chịu từ 25% đến 50% do Thủ tướng quyết định."
  },
  {
    "id": "C5_18",
    "chapter": 5,
    "level": 2,
    "topic": "Nghĩa vụ khi không sử dụng hết Quỹ KH&CN",
    "q": "Trong thời hạn 05 năm kể từ khi trích lập Quỹ phát triển khoa học và công nghệ, nếu doanh nghiệp sử dụng không hết bao nhiêu phần trăm số quỹ đã trích (hoặc sử dụng sai mục đích) thì phải nộp lại thuế TNDN và tiền lãi phát sinh?",
    "options": [
      "Sử dụng không hết 90% (hoặc chuyển số dư quỹ sang năm tài chính kế tiếp)",
      "Sử dụng không hết 50% (hoặc tạm dừng giải ngân trên 12 tháng liên tục)",
      "Sử dụng không hết 70% (hoặc không sử dụng / sử dụng không đúng mục đích)",
      "Sử dụng không hết 30% (hoặc chưa giải ngân hết trước cuối năm đầu tiên)"
    ],
    "answer": 2,
    "explain": "Trang 47 Chương 5: Trong thời hạn 05 năm kể từ khi trích lập, nếu không sử dụng, sử dụng không hết 70% hoặc sử dụng không đúng mục đích thì phải nộp NSNN phần thuế TNDN tính trên khoản chưa dùng/sai mục đích và phần lãi phát sinh."
  },
  {
    "id": "C5_19",
    "chapter": 5,
    "level": 3,
    "topic": "Xác định chi phí được trừ (tài trợ nguồn cấp trên + phạt thuế)",
    "q": "Để sản xuất 5.000 sản phẩm tiêu thụ trong năm, doanh nghiệp J phát sinh: NVL 3 tỷ đồng; tiền lương 1 tỷ đồng; khấu hao TSCĐ đúng quy định 1 tỷ đồng; chi phí QLDN 1 tỷ đồng; chi nghiên cứu chống ô nhiễm môi trường bằng nguồn vốn do cơ quan chủ quản cấp trên cấp 0,5 tỷ đồng; nộp phạt vi phạm hành chính về thuế 0,5 tỷ đồng. Tổng chi phí được trừ của doanh nghiệp J là:",
    "options": [
      "6,0 tỷ đồng",
      "6,5 tỷ đồng",
      "5,5 tỷ đồng",
      "7,0 tỷ đồng"
    ],
    "answer": 0,
    "explain": "Chi phí được trừ gồm: NVL (3) + Lương (1) + Khấu hao (1) + QLDN (1) = 6 tỷ. Khoản 0,5 tỷ nghiên cứu bằng nguồn kinh phí cấp trên cấp (bù đắp bằng nguồn kinh phí khác - điểm c) và 0,5 tỷ phạt vi phạm hành chính (điểm b) KHÔNG được trừ (BT trang 50)."
  },
  {
    "id": "C5_20",
    "chapter": 5,
    "level": 3,
    "topic": "Lãi vay tương ứng phần vốn điều lệ còn thiếu & vượt trần BLDS",
    "q": "Công ty TNHH ABC có vốn điều lệ đăng ký 10 tỷ đồng nhưng các thành viên mới góp thực tế 8 tỷ đồng (còn thiếu 2 tỷ đồng). Trong năm, công ty đi vay ngân hàng 5 tỷ đồng với lãi suất 10%/năm (tiền lãi phát sinh 500 triệu đồng) để phục vụ sản xuất kinh doanh. Phần chi phí lãi vay KHÔNG được trừ tương ứng với phần vốn điều lệ còn thiếu là:",
    "options": [
      "100 triệu đồng",
      "200 triệu đồng",
      "500 triệu đồng",
      "0 đồng"
    ],
    "answer": 1,
    "explain": "Theo điểm i (trang 38): Phần chi trả lãi tiền vay tương ứng với phần vốn điều lệ còn thiếu không được tính vào chi phí được trừ = 2 tỷ x 10% = 200 triệu đồng (chi phí lãi vay được trừ chỉ còn 300 triệu)."
  },
  {
    "id": "C5_21",
    "chapter": 5,
    "level": 3,
    "topic": "Trích lập dự phòng nợ phải thu khó đòi (NĐ 320/2025)",
    "q": "Doanh nghiệp có một khoản nợ phải thu quá hạn thanh toán 15 tháng trị giá 1 tỷ đồng. Kế toán đã trích lập dự phòng nợ phải thu khó đòi 700 triệu đồng vào chi phí trong năm. Theo quy định tại Nghị định 320/2025/NĐ-CP, mức trích lập đúng và phần chi phí bị loại (không được trừ) lần lượt là:",
    "options": [
      "Mức trích đúng 300 triệu đồng (30%); phần chi phí vượt mức bị loại là 400 triệu đồng",
      "Mức trích đúng 700 triệu đồng (70%); phần chi phí vượt mức bị loại là 0 đồng",
      "Mức trích đúng 500 triệu đồng (50%); phần vượt mức bị loại là 200 triệu đồng",
      "Mức trích đúng 1.000 triệu đồng (100%); không phát sinh phần chi phí bị loại"
    ],
    "answer": 2,
    "explain": "Bảng trích lập dự phòng nợ phải thu khó đòi (trang 35): Quá hạn 6 tháng–1 năm: 30%; từ 1 đến dưới 2 năm: 50%; từ 2 đến dưới 3 năm: 70%; từ 3 năm trở lên: 100%. Nợ quá hạn 15 tháng (1–2 năm) chỉ được trích tối đa 50% = 500 triệu đồng; phần trích dư 200 triệu đồng không được trừ."
  },
  {
    "id": "C5_22",
    "chapter": 5,
    "level": 3,
    "topic": "Khung thời gian trích khấu hao TSCĐ (Phụ lục 1 TT45)",
    "q": "Một công ty trích khấu hao nhanh cho dàn máy vi tính và thiết bị điện tử với thời gian sử dụng ước tính là 2 năm (nguyên giá 120 triệu, trích 60 triệu/năm). Theo khung thời gian khấu hao quy định cho thiết bị điện tử, máy vi tính (3–8 năm), mức khấu hao tối đa được tính vào chi phí được trừ mỗi năm (theo đường thẳng với khung tối thiểu 3 năm) là:",
    "options": [
      "30 triệu đồng/năm (30 triệu đồng trích vượt mỗi năm không được trừ)",
      "60 triệu đồng/năm (được tính trừ toàn bộ chi phí khấu hao đã trích)",
      "40 triệu đồng/năm (20 triệu đồng trích vượt mỗi năm không được trừ)",
      "15 triệu đồng/năm (45 triệu đồng trích vượt mỗi năm không được trừ)"
    ],
    "answer": 2,
    "explain": "Trang 36 Chương 5: Khung thời gian khấu hao của thiết bị điện tử, máy vi tính là 3–8 năm. Thời gian tối thiểu được phép là 3 năm → mức khấu hao tối đa được trừ = 120 / 3 = 40 triệu/năm; phần vượt 20 triệu/năm bị loại khỏi chi phí được trừ."
  },
  {
    "id": "C5_23",
    "chapter": 5,
    "level": 3,
    "topic": "Chuyển lỗ liên tục tối đa 5 năm (ví dụ thực hành)",
    "q": "Năm 2020 doanh nghiệp X lỗ 20 tỷ đồng. Năm 2021 lãi 6 tỷ, năm 2022 lỗ 2 tỷ, năm 2023 lãi 5 tỷ, năm 2024 lãi 4 tỷ, năm 2025 lãi 10 tỷ. Hỏi đến cuối năm 2025, số lỗ của năm 2020 được chuyển hết vào năm 2025 là bao nhiêu và thu nhập tính thuế năm 2025 (giả sử chỉ xét chuyển lỗ) là bao nhiêu?",
    "options": [
      "Số lỗ năm 2020 đã hết hạn vào năm 2024 nên không được chuyển vào năm 2025; TNTT năm 2025 là 8 tỷ đồng",
      "Chỉ được chuyển 2 tỷ lỗ của năm 2022 do năm 2020 đã bị gián đoạn; TNTT năm 2025 còn 8 tỷ đồng",
      "Được chuyển toàn bộ 20 tỷ lỗ của năm 2020 vào năm 2025; TNTT năm 2025 được xác định là 0 đồng",
      "Chuyển hết 5 tỷ lỗ còn lại của năm 2020 (và 2 tỷ của năm 2022); TNTT năm 2025 còn 3 tỷ đồng"
    ],
    "answer": 3,
    "explain": "Năm phát sinh lỗ là 2020 → 5 năm tiếp theo được chuyển lỗ là 2021, 2022, 2023, 2024 và 2025! Số lỗ 2020 = 20 tỷ đã chuyển vào 2021 (6 tỷ), 2023 (5 tỷ), 2024 (4 tỷ) → còn 5 tỷ chuyển tiếp vào 2025 (vẫn trong hạn 5 năm). Ngoài ra năm 2022 lỗ 2 tỷ (hạn đến 2027) cũng chuyển vào 2025 → TNTT năm 2025 = 10 - 5 - 2 = 3 tỷ đồng."
  },
  {
    "id": "C5_24",
    "chapter": 5,
    "level": 3,
    "topic": "Dự phòng bảo hành sản phẩm và công trình xây dựng",
    "q": "Theo Nghị định 320/2025/NĐ-CP, mức trích lập dự phòng bảo hành sản phẩm, hàng hóa, dịch vụ và dự phòng bảo hành công trình xây dựng tối đa không vượt quá:",
    "options": [
      "10% doanh thu tiêu thụ trong năm (đối với SP/HH/DV) và 5% giá trị hợp đồng (đối với công trình xây dựng)",
      "3% giá vốn hàng bán trong năm (đối với SP/HH/DV) và 3% chi phí nhân công (đối với công trình xây dựng)",
      "5% doanh thu tiêu thụ trong năm (đối với SP/HH/DV) và 5% giá trị hợp đồng (đối với công trình xây dựng)",
      "Không giới hạn tỷ lệ phần trăm trích lập miễn là doanh nghiệp có hợp đồng bảo hành với khách hàng"
    ],
    "answer": 2,
    "explain": "Bảng trang 35 Chương 5: Dự phòng bảo hành sản phẩm, hàng hóa, dịch vụ tối đa 5% doanh thu tiêu thụ trong năm; Dự phòng bảo hành công trình xây dựng tối đa 5% giá trị hợp đồng."
  },
  {
    "id": "C5_25",
    "chapter": 5,
    "level": 3,
    "topic": "Chi phí bổ sung cho R&D & giảm phát thải Net Zero (điểm mới Luật 67/2025)",
    "q": "Theo điểm a và b11 khoản 4 Chương 5 (Luật Thuế TNDN 67/2025/QH15), khoản chi mới nào được ghi nhận vào chi phí được trừ để khuyến khích chuyển đổi xanh và đổi mới sáng tạo?",
    "options": [
      "Khoản tiền phạt vi phạm hành chính do xả thải vượt ngưỡng môi trường cho phép và toàn bộ chi phí khắc phục hậu quả ô nhiễm môi trường không gắn với hoạt động SXKD",
      "Chi phí đầu tư xây dựng khu nghỉ dưỡng, biệt thự riêng cho gia đình giám đốc và chi phí giải trí nội bộ phát sinh không có đầy đủ hóa đơn chứng từ hợp pháp",
      "Chi phí mua sắm, bảo dưỡng xe ô tô điện phục vụ mục đích di chuyển cá nhân của cổ đông sáng lập không trực tiếp tham gia điều hành hoạt động của doanh nghiệp",
      "Khoản chi bổ sung được trừ theo tỷ lệ % tính trên chi phí R&D thực tế phát sinh và chi phí giảm phát thải khí nhà kính nhằm trung hòa các-bon/net zero gắn với SXKD"
    ],
    "answer": 3,
    "explain": "Trang 25 & 31 Chương 5: Luật 67/2025 bổ sung chi phí được trừ theo tỷ lệ % bổ sung đối với chi phí R&D thực tế và chi phí liên quan giảm phát thải khí nhà kính nhằm trung hòa các-bon, net zero gắn với SXKD."
  },
  {
    "id": "C5_26",
    "chapter": 5,
    "level": 3,
    "topic": "Thuế TNDN khi mua ô tô dưới 9 chỗ vượt 1,6 tỷ đồng (khấu hao)",
    "q": "Doanh nghiệp thương mại mua 1 xe ô tô chở người 7 chỗ phục vụ đi lại của lãnh đạo có nguyên giá chưa GTGT 2,0 tỷ đồng (không kinh doanh vận tải, du lịch, khách sạn), trích khấu hao trong 10 năm. Chi phí khấu hao xe ô tô được trừ và không được trừ mỗi năm lần lượt là:",
    "options": [
      "Được trừ = 160 triệu đồng/năm; Không được trừ = 40 triệu đồng/năm",
      "Được trừ = 0 đồng/năm; Không được trừ = 200 triệu đồng/năm",
      "Được trừ = 200 triệu đồng/năm; Không được trừ = 0 đồng/năm",
      "Được trừ = 100 triệu đồng/năm; Không được trừ = 100 triệu đồng/năm"
    ],
    "answer": 0,
    "explain": "Đối với ô tô chở người <= 9 chỗ (không thuộc DN kinh doanh vận tải, du lịch, khách sạn), phần trích khấu hao tương ứng với phần nguyên giá vượt trên 1,6 tỷ đồng không được tính vào chi phí được trừ. Mức được trừ = 1,6 tỷ / 10 = 160 tr/năm; phần vượt = (2,0 - 1,6) tỷ / 10 = 40 tr/năm."
  },
  {
    "id": "C5_27",
    "chapter": 5,
    "level": 4,
    "topic": "Tính thuế TNDN Doanh nghiệp C (bẫy thanh toán tiền mặt 400tr + phạt + tiếp khách không HĐ)",
    "q": "Doanh nghiệp C (thuế suất 17% theo quy mô doanh thu) có doanh thu chịu thuế 12.000.000.000 đồng. Tổng chi phí kế toán ghi nhận là 9.200.000.000 đồng, gồm: Giá vốn 8.000.000.000đ; Chi phí bán hàng & QLDN 600.000.000đ; Tiền phạt chậm nộp thuế 150.000.000đ; Tiếp khách không hóa đơn chứng từ hợp lệ 50.000.000đ; Tiền mặt thanh toán 1 hóa đơn mua NVL trị giá 400.000.000đ. Số thuế TNDN Doanh nghiệp C phải nộp là:",
    "options": [
      "680.000.000 đồng",
      "476.000.000 đồng",
      "510.000.000 đồng",
      "578.000.000 đồng"
    ],
    "answer": 3,
    "explain": "Các khoản chi KHÔNG được trừ gồm: phạt chậm nộp thuế (150 tr) + tiếp khách không hóa đơn (50 tr) + hóa đơn mua NVL 400 tr (>= 5 tr) thanh toán bằng tiền mặt (400 tr) = 600 tr. Chi phí được trừ = 9.200 - 600 = 8.600 tr. TNTT = 12.000 - 8.600 = 3.400 tr. Thuế TNDN = 3.400 tr x 17% = 578.000.000 đồng (BT trang 51 Chương 5)."
  },
  {
    "id": "C5_28",
    "chapter": 5,
    "level": 4,
    "topic": "Tính thuế TNDN năm 2025 có lỗ từ 2019 hết hạn chuyển lỗ (Bài 1 trang 2 Ch6)",
    "q": "Trong năm 2025, Công ty A (doanh thu bán hàng 3.000.000.000 đồng, thuộc diện thuế suất 15%) có các số liệu: Giá vốn hàng bán 1.800.000.000đ; Chi phí bán hàng 200.000.000đ (trong đó 5.000.000đ không có hóa đơn); Chi phí QLDN 300.000.000đ; Chi phí lãi vay 50.000.000đ (trong đó 10.000.000đ không hợp lý); ngoài ra có khoản lỗ lũy kế từ năm 2019 là 200.000.000đ chưa kết chuyển. Số thuế TNDN Công ty A phải nộp năm 2025 là:",
    "options": [
      "100.500.000 đồng",
      "69.750.000 đồng",
      "99.750.000 đồng",
      "107.250.000 đồng"
    ],
    "answer": 2,
    "explain": "1) Chi phí được trừ = 1.800 + (200 - 5) + 300 + (50 - 10) = 2.335 triệu đồng. 2) Khoản lỗ từ năm 2019 chỉ được chuyển tối đa 5 năm liên tục (2020–2024) nên đến năm 2025 đã hết thời hạn chuyển lỗ, KHÔNG được kết chuyển. 3) TNTT = 3.000 - 2.335 = 665 triệu đồng. 4) Thuế TNDN năm 2025 = 665 x 15% = 99.750.000 đồng (Bài 1 trang 2 Chương 6)."
  },
  {
    "id": "C5_29",
    "chapter": 5,
    "level": 4,
    "topic": "Xác định thuế suất ưu đãi theo doanh thu năm trước liền kề (Luật 67/2025)",
    "q": "Công ty M có tổng doanh thu năm 2025 là 42 tỷ đồng và tổng doanh thu năm 2026 là 55 tỷ đồng (thuộc ngành nghề kinh doanh thông thường). Theo nguyên tắc áp dụng thuế suất theo Luật Thuế TNDN 67/2025/QH15 đối với nhóm doanh nghiệp vừa và nhỏ, yếu tố nào quyết định mức thuế suất 17% hay 20%?",
    "options": [
      "Luôn căn cứ vào số lượng lao động tham gia bảo hiểm xã hội bình quân của năm hiện tại và tổng tài sản cố định trên bảng cân đối kế toán cuối năm tài chính",
      "Căn cứ tổng doanh thu của năm trước liền kề (nếu tổng doanh thu năm trước liền kề từ trên 3 tỷ đến không quá 50 tỷ đồng thì năm hiện tại áp dụng thuế suất 17%)",
      "Áp dụng cố định mức thuế suất 20% cho mọi doanh nghiệp có lợi nhuận kế toán trước thuế trên 1 tỷ đồng, bất kể tổng doanh thu năm trước liền kề đạt bao nhiêu",
      "Chỉ căn cứ vào vốn điều lệ ghi trên giấy phép đăng ký kinh doanh của năm hiện tại mà không xét đến tổng doanh thu phát sinh của các kỳ tính thuế trước đó"
    ],
    "answer": 1,
    "explain": "Trang 49 Chương 5 nêu rõ: Thuế suất 17% áp dụng cho doanh nghiệp có tổng doanh thu năm trước liền kề từ trên 3 tỷ đồng đến không quá 50 tỷ đồng; 15% cho DN siêu nhỏ doanh thu năm <= 3 tỷ đồng; 20% cho DN trên 50 tỷ đồng."
  },
  {
    "id": "C5_30",
    "chapter": 5,
    "level": 4,
    "topic": "Tính thuế TNDN có thu nhập miễn thuế & thu nhập khác",
    "q": "Trong năm, Công ty K (thuế suất 20%) có: Doanh thu bán hàng hóa chịu thuế 10 tỷ đồng; Chi phí được trừ 7 tỷ đồng; Lãi tiền gửi ngân hàng 200 triệu đồng; Thu nhập được chia từ liên doanh trong nước đã nộp thuế TNDN tại nơi chia 500 triệu đồng; Tiền thu thanh lý tài sản (sau khi trừ giá trị còn lại và chi phí thanh lý) lãi 300 triệu đồng. Thuế TNDN Công ty K phải nộp trong năm là:",
    "options": [
      "800 triệu đồng",
      "660 triệu đồng",
      "600 triệu đồng",
      "700 triệu đồng"
    ],
    "answer": 3,
    "explain": "Thu nhập khác chịu thuế = 200 tr (lãi tiền gửi) + 500 tr (liên doanh, tạm cộng vào TNCT để tách miễn thuế ở bước 2) + 300 tr (lãi thanh lý TS) = 1.000 tr. TNCT = 10.000 - 7.000 + 1.000 = 4.000 tr. Trừ thu nhập miễn thuế từ liên doanh trong nước 500 tr → TNTT = 3.500 tr. Thuế TNDN = 3.500 tr x 20% = 700 triệu đồng."
  },
  {
    "id": "C5_31",
    "chapter": 5,
    "level": 4,
    "topic": "Trích lập Quỹ KH&CN và xử lý hoàn thuế khi dùng sai/thiếu 70%",
    "q": "Năm 2026, Công ty Z có thu nhập tính thuế trước khi trích lập Quỹ KH&CN là 10 tỷ đồng (thuế suất 20%) và trích tối đa 20% vào Quỹ phát triển KH&CN. Sau 5 năm, Công ty Z chỉ sử dụng đúng mục đích được 1,2 tỷ đồng, phần còn lại chưa sử dụng hết (tức tỷ lệ sử dụng mới đạt 60% < 70%). Nghĩa vụ hoàn thuế TNDN (chưa tính tiền lãi chậm nộp) đối với phần quỹ chưa sử dụng hết là bao nhiêu?",
    "options": [
      "400 triệu đồng (thuế TNDN 20% tính trên toàn bộ 2 tỷ đồng đã trích lập)",
      "0 đồng (không phải hoàn thuế vì đã sử dụng trên 50% tổng số quỹ đã trích)",
      "160 triệu đồng (thuế TNDN 20% tính trên 800 triệu đồng chưa sử dụng hết)",
      "80 triệu đồng (thuế TNDN 10% tính trên 800 triệu đồng chưa sử dụng hết)"
    ],
    "answer": 2,
    "explain": "Số quỹ đã trích = 20% x 10 tỷ = 2 tỷ đồng. Đã dùng 1,2 tỷ (60% < 70% quy định). Phần chưa sử dụng = 2 - 1,2 = 0,8 tỷ (800 triệu). Doanh nghiệp phải nộp lại NSNN phần thuế TNDN tính trên khoản không sử dụng = 800 tr x 20% = 160 triệu đồng (cộng tiền lãi phát sinh)."
  },
  {
    "id": "C5_32",
    "chapter": 5,
    "level": 4,
    "topic": "Tính thuế TNDN khi có giao dịch trích lập dự phòng tồn kho & nợ phải trả mất chủ",
    "q": "Công ty P (thuế suất 20%) có doanh thu 20 tỷ, chi phí hợp lệ ban đầu 15 tỷ. Cuối năm kế toán hạch toán thêm vào chi phí 400 triệu trích lập dự phòng giảm giá hàng tồn kho (giá gốc lô hàng 2 tỷ, giá trị thuần có thể thực hiện được là 1,75 tỷ) và bỏ qua không ghi nhận khoản nợ phải trả 150 triệu đã quá hạn nhiều năm không xác định được chủ nợ. Thuế TNDN Công ty P phải nộp là:",
    "options": [
      "980 triệu đồng",
      "920 triệu đồng",
      "950 triệu đồng",
      "1.000 triệu đồng"
    ],
    "answer": 0,
    "explain": "1) Mức dự phòng giảm giá HTK đúng = Giá gốc - Giá trị thuần có thể thực hiện được = 2.000 - 1.750 = 250 triệu (kế toán trích 400 triệu → loại 150 triệu vượt mức). Chi phí được trừ = 15.000 + 250 = 15.250 triệu. 2) Khoản nợ phải trả không xác định được chủ nợ 150 triệu phải tính vào Thu nhập khác. 3) TNTT = 20.000 - 15.250 + 150 = 4.900 triệu. Thuế TNDN = 4.900 x 20% = 980 triệu đồng."
  },
  {
    "id": "C5_33",
    "chapter": 5,
    "level": 1,
    "topic": "3 đặc điểm cơ bản của thuế TNDN",
    "q": "Theo mục 1.2 Chương 5, đâu là 3 đặc điểm cơ bản của thuế Thu nhập doanh nghiệp?",
    "options": [
      "Thu theo tỷ lệ % cố định trên tổng doanh thu bất kể doanh nghiệp lãi hay lỗ; Chỉ áp dụng đối với hộ kinh doanh cá thể; Không có bất kỳ chính sách ưu đãi thuế nào hiện hành",
      "Đánh vào thu nhập của tổ chức/pháp nhân kinh doanh (thường coi như thuế đánh vào vốn); Phụ thuộc kết quả kinh doanh; Có nhiều chính sách ưu đãi vì mục tiêu kinh tế - xã hội",
      "Áp dụng biểu thuế lũy tiến từng phần gồm 5 bậc như thuế thu nhập cá nhân; Tính trên lợi nhuận chưa trừ chi phí hợp lý; Không phân biệt đối tượng cư trú hay không cư trú",
      "Là loại thuế gián thu người tiêu dùng cuối cùng trực tiếp chịu; Chỉ thu duy nhất một lần ở khâu nhập khẩu hàng hóa; Tuyệt đối không cho phép doanh nghiệp kết chuyển lỗ"
    ],
    "answer": 1,
    "explain": "Trang 5 Chương 5 nêu 3 đặc điểm của thuế TNDN: (1) Đánh vào thu nhập của tổ chức/pháp nhân; (2) Phụ thuộc kết quả kinh doanh; (3) Gắn với chính sách ưu đãi vì mục tiêu KT-XH."
  },
  {
    "id": "C5_34",
    "chapter": 5,
    "level": 1,
    "topic": "Khái niệm Cơ sở thường trú (CSTT) của doanh nghiệp nước ngoài",
    "q": "Theo mục 2.3 (trang 9 Chương 5), 'Cơ sở thường trú của doanh nghiệp nước ngoài' là gì?",
    "options": [
      "Trang thông tin điện tử hoặc ứng dụng bán hàng có máy chủ đặt hoàn toàn ở nước ngoài và không có địa điểm kinh doanh hay người đại diện nào tại Việt Nam",
      "Cơ quan hải quan hoặc kho ngoại quan tại cửa khẩu biên giới nơi hàng hóa nhập khẩu của doanh nghiệp nước ngoài thực hiện thủ tục thông quan vào Việt Nam",
      "Cơ sở sản xuất, kinh doanh mà thông qua cơ sở này, doanh nghiệp nước ngoài tiến hành một phần hoặc toàn bộ hoạt động sản xuất, kinh doanh tại Việt Nam",
      "Bất kỳ cá nhân hoặc hộ gia đình nào cư trú tại Việt Nam có phát sinh giao dịch mua hàng hóa trực tuyến từ nước ngoài phục vụ cho nhu cầu tiêu dùng riêng"
    ],
    "answer": 2,
    "explain": "Trang 9 Chương 5: Cơ sở thường trú của DN nước ngoài là cơ sở SXKD mà thông qua đó DN nước ngoài tiến hành một phần hoặc toàn bộ hoạt động SXKD tại Việt Nam."
  },
  {
    "id": "C5_35",
    "chapter": 5,
    "level": 1,
    "topic": "Thu nhập miễn thuế TNDN lĩnh vực nông nghiệp & xã hội hóa",
    "q": "Khoản thu nhập nào sau đây được MIỄN thuế TNDN theo mục 3 Chương 5 (Luật 67/2025/QH15)?",
    "options": [
      "Thu nhập từ kinh doanh bất động sản cao cấp tại thành phố trực thuộc Trung ương; chuyển nhượng quyền sử dụng đất thương mại; dịch vụ môi giới căn hộ nghỉ dưỡng",
      "Thu nhập từ đánh bắt hải sản, làm muối; dịch vụ kỹ thuật trực tiếp phục vụ nông nghiệp; phần thu nhập không chia của cơ sở xã hội hóa giáo dục, y tế để lại đầu tư phát triển",
      "Thu nhập từ cho thuê văn phòng thương mại của doanh nghiệp tư nhân; dịch vụ lưu trú khách sạn 5 sao; hoạt động kinh doanh nhà hàng ăn uống và vui chơi giải trí",
      "Tiền phạt vi phạm hợp đồng thu được từ đối tác thương mại; lãi tiền gửi ngân hàng không kỳ hạn; thu nhập từ thanh lý máy móc thiết bị đã khấu hao và bán phế liệu"
    ],
    "answer": 1,
    "explain": "Khoản 1, 2, 3, 12 mục 3 Chương 5: Miễn thuế cho đánh bắt hải sản, muối, nông lâm thủy sản ở địa bàn ĐBKK, HTX nông nghiệp địa bàn khó khăn/ĐBKK, dịch vụ kỹ thuật trực tiếp phục vụ nông nghiệp, và phần thu nhập không chia của cơ sở xã hội hóa giáo dục-y tế."
  },
  {
    "id": "C5_36",
    "chapter": 5,
    "level": 1,
    "topic": "Thu nhập miễn thuế của đơn vị sự nghiệp công lập & nhiệm vụ Nhà nước giao",
    "q": "Theo khoản 11 và 14 mục 3 Chương 5 (Luật 67/2025/QH15), tổ chức nào được miễn thuế TNDN đối với phần thu nhập thực hiện nhiệm vụ Nhà nước giao hoặc dịch vụ công thiết yếu?",
    "options": [
      "Mọi công ty chứng khoán niêm yết, quỹ đầu tư mạo hiểm tư nhân, công ty quản lý quỹ mở và doanh nghiệp kinh doanh dịch vụ bảo hiểm thương mại trong lĩnh vực tài chính - ngân hàng",
      "Tất cả các ngân hàng thương mại cổ phần tư nhân trên toàn quốc, tổ chức tín dụng nước ngoài có chi nhánh tại Việt Nam và các công ty tài chính tiêu dùng hoạt động vì lợi nhuận thương mại",
      "Các doanh nghiệp có vốn đầu tư nước ngoài kinh doanh thương mại điện tử xuyên biên giới, nền tảng cung cấp dịch vụ số và tập đoàn đa quốc gia sản xuất hàng tiêu dùng nhanh xuất khẩu",
      "Ngân hàng Phát triển VN, Ngân hàng Chính sách xã hội, VAMC (quản lý tài sản TCTD), quỹ tài chính NN không vì lợi nhuận và đơn vị sự nghiệp công lập cung cấp dịch vụ sự nghiệp công cơ bản, thiết yếu"
    ],
    "answer": 3,
    "explain": "Trang 17–20 Chương 5 quy định miễn thuế TNDN cho NHPT, NHCSXH, VAMC, các quỹ tài chính NN hoạt động không vì lợi nhuận và ĐVSN công lập cung cấp DV sự nghiệp công cơ bản thiết yếu hoặc ở địa bàn ĐBKK."
  },
  {
    "id": "C5_37",
    "chapter": 5,
    "level": 1,
    "topic": "Các khoản chi được trừ đặc thù cho quốc phòng, đoàn thể, đào tạo nghề, HIV",
    "q": "Khoản chi thực tế phát sinh nào sau đây ĐƯỢC tính vào chi phí được trừ theo mục 4b Chương 5?",
    "options": [
      "Chi đầu tư xây dựng cơ bản hình thành tài sản cố định đưa thẳng toàn bộ vào chi phí trong kỳ; chi mua sắm cổ phần vốn góp tại doanh nghiệp khác; chi trả nợ gốc vay",
      "Chi phí mua quà biếu tặng cho cá nhân bên ngoài không phục vụ SXKD; chi ủng hộ giải trí tự phát không có chứng từ hợp lệ; chi phí cá nhân của chủ sở hữu doanh nghiệp",
      "Tiền nộp phạt vi phạm hành chính về thuế và giao thông đường bộ; tiền chậm nộp thuế GTGT; khoản bồi thường thiệt hại do lỗi cố ý cá nhân ngoài phạm vi sản xuất",
      "Chi giáo dục quốc phòng an ninh/dân quân tự vệ; hỗ trợ hoạt động tổ chức Đảng/đoàn thể trong DN; đào tạo nghề cho người lao động; phòng chống HIV/AIDS nơi làm việc"
    ],
    "answer": 3,
    "explain": "Điểm b1–b4 (trang 26–27 Chương 5): Các khoản chi cho nhiệm vụ QP-AN/dân quân tự vệ, hỗ trợ tổ chức Đảng/chính trị-xã hội trong DN, đào tạo nghề cho NLĐ và phòng chống HIV/AIDS nơi làm việc đều được tính vào chi phí được trừ."
  },
  {
    "id": "C5_38",
    "chapter": 5,
    "level": 1,
    "topic": "Xử lý tổn thất do thiên tai, dịch bệnh không được bồi thường",
    "q": "Phần giá trị tổn thất do thiên tai, dịch bệnh và trường hợp bất khả kháng khác KHÔNG được cơ quan bảo hiểm hoặc tổ chức bồi thường được xử lý thế nào khi tính thuế TNDN?",
    "options": [
      "Phải hạch toán trừ trực tiếp vào vốn điều lệ đăng ký của doanh nghiệp",
      "Được tính vào chi phí được trừ khi xác định thu nhập chịu thuế TNDN",
      "Chỉ được tính tối đa 30% giá trị tổn thất thực tế vào chi phí được trừ",
      "Bị loại hoàn toàn khỏi chi phí được trừ và phải kê khai nộp phạt thêm"
    ],
    "answer": 1,
    "explain": "Điểm b7 (trang 29 Chương 5): Phần giá trị tổn thất do thiên tai, dịch bệnh và trường hợp bất khả kháng khác không được bồi thường là khoản chi phí được trừ."
  },
  {
    "id": "C5_39",
    "chapter": 5,
    "level": 1,
    "topic": "Khung thời gian trích khấu hao các loại TSCĐ (TT45/2013/TT-BTC)",
    "q": "Theo bảng khung thời gian trích khấu hao TSCĐ mới (trang 36 Chương 5), khung thời gian trích khấu hao của 'Nhà cửa loại kiên cố' và 'Phương tiện vận tải đường bộ' lần lượt là:",
    "options": [
      "Nhà cửa kiên cố: 15 năm cố định; Phương tiện vận tải đường bộ: 15 năm cố định",
      "Nhà cửa kiên cố: 3 – 8 năm; Phương tiện vận tải đường bộ: 1 – 3 năm",
      "Nhà cửa kiên cố: 5 – 10 năm; Phương tiện vận tải đường bộ: 25 – 50 năm",
      "Nhà cửa kiên cố: 25 – 50 năm; Phương tiện vận tải đường bộ: 6 – 10 năm"
    ],
    "answer": 3,
    "explain": "Bảng trang 36 Chương 5 (Phụ lục 1 TT45/2013/TT-BTC): Nhà cửa kiên cố 25–50 năm; Máy móc động lực 6–15 năm; Máy móc công tác 5–12 năm; Thiết bị điện tử/máy vi tính 3–8 năm; Phương tiện vận tải đường bộ 6–10 năm; Dụng cụ quản lý 3–10 năm."
  },
  {
    "id": "C5_40",
    "chapter": 5,
    "level": 1,
    "topic": "Các khoản thu nhập khác phổ biến (tiền gửi, ngoại tệ, bỏ sót năm trước)",
    "q": "Khoản thu nào sau đây phải kê khai vào 'Thu nhập khác' để tính thuế TNDN (trang 42–44 Chương 5)?",
    "options": [
      "Lãi tiền gửi ngân hàng, lãi cho vay vốn; thu nhập từ bán ngoại tệ; thu nhập SXKD của những năm trước bị bỏ sót phát hiện ra",
      "Thuế GTGT đầu ra thu hộ Nhà nước của doanh nghiệp nộp theo phương pháp khấu trừ; khoản tiền thu hộ, chi hộ đúng theo thỏa thuận ủy quyền",
      "Tiền ký quỹ, đặt cọc ngắn hạn nhận lại nguyên vẹn khi kết thúc hợp đồng thương mại; khoản tiền tạm giữ không phát sinh lợi ích riêng",
      "Khoản vốn chủ sở hữu do cổ đông góp thêm trong năm tài chính; khoản tiền vay ngân hàng giải ngân theo hợp đồng tín dụng trung hạn"
    ],
    "answer": 0,
    "explain": "Trang 42–44 Chương 5: Thu nhập khác bao gồm lãi tiền gửi/cho vay, bán ngoại tệ, cho thuê tài sản, thanh lý/chuyển nhượng tài sản/vốn/BĐS, nợ khó đòi đã xóa nay đòi được, thu nhập năm trước bỏ sót, tiền phạt/bồi thường thu được, phế liệu."
  }
]);
})(window);
