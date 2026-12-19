(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C1_01",
    "chapter": 1,
    "level": 1,
    "topic": "Khái niệm và đặc tính của thuế",
    "q": "Đặc tính cơ bản nhất của thuế là gì?",
    "options": [
      "Tính tự nguyện đóng góp của công dân",
      "Tính hoàn trả trực tiếp ngang giá cho người nộp",
      "Tính cưỡng chế (bắt buộc theo luật định)",
      "Tính thỏa thuận giữa cơ quan thuế và doanh nghiệp"
    ],
    "answer": 2,
    "explain": "Theo tài liệu Chương 1 (mục 1.2.1), thuế là khoản nộp ngân sách nhà nước bắt buộc; tính cưỡng chế là đặc tính cơ bản nhất để đảm bảo nguồn thu duy trì bộ máy nhà nước."
  },
  {
    "id": "C1_02",
    "chapter": 1,
    "level": 1,
    "topic": "Bản chất không tương thích của thuế",
    "q": "Tính 'không tương thích' (không hoàn trả trực tiếp) của thuế có nghĩa là gì?",
    "options": [
      "Người nộp thuế nhiều hơn không nhận lại dịch vụ công tương ứng riêng biệt",
      "Cơ quan thuế không cần giải thích cách tính thuế cho người nộp thuế",
      "Tiền thuế thu được không dùng chi trả cho hàng hóa dịch vụ công cộng",
      "Thuế suất luôn không tương thích với thu nhập thực tế của người nộp"
    ],
    "answer": 0,
    "explain": "Người có thu nhập cao nộp hàng trăm triệu tiền thuế vẫn sử dụng chung hạ tầng, an ninh quốc phòng như mọi công dân khác; không có sự tương ứng 1-1 giữa số thuế nộp và lợi ích công cộng nhận trực tiếp."
  },
  {
    "id": "C1_03",
    "chapter": 1,
    "level": 1,
    "topic": "Lịch sử thuế thế giới",
    "q": "Trong lịch sử phát triển thuế trên thế giới, phương pháp 'đấu giá quyền thu thuế' ở một số quốc gia châu Âu xuất hiện ở giai đoạn nào?",
    "options": [
      "Thời kỳ hậu công nghiệp đầu thế kỷ XX",
      "Giai đoạn thứ nhất (từ thời cổ đại đến thế kỷ XVI)",
      "Giai đoạn thứ ba (từ thế kỷ XIX đến nay)",
      "Giai đoạn thứ hai (từ thế kỷ XVI đến đầu thế kỷ XIX)"
    ],
    "answer": 3,
    "explain": "Tài liệu mục 1.1.1 nêu rõ: Giai đoạn thứ hai (thế kỷ XVI đến đầu thế kỷ XIX) hình thành hệ thống thuế và tổ chức thu tương đối hoàn chỉnh, trong đó một số nước châu Âu dùng phương pháp đấu giá quyền thu thuế."
  },
  {
    "id": "C1_04",
    "chapter": 1,
    "level": 1,
    "topic": "Lịch sử thuế Việt Nam",
    "q": "Ở Việt Nam thời phong kiến, việc đánh thuế bắt đầu được tổ chức quy củ và có hệ thống từ triều đại nào với hai loại thuế chính là thuế thân và thuế điền?",
    "options": [
      "Đời vua Lý Thái Tổ (nhà Lý, đầu thế kỷ XI)",
      "Đời vua Trần Thái Tông (nhà Trần, 1225–1237)",
      "Đời vua Lê Thánh Tông (nhà Lê sơ, thế kỷ XV)",
      "Đời vua Gia Long (triều Nguyễn, đầu thế kỷ XIX)"
    ],
    "answer": 1,
    "explain": "Theo mục 1.1.2, đến đời vua Trần Thái Tông (1225–1237), việc đánh thuế mới hình thành có tổ chức quy củ với 2 sắc thuế chính là thuế thân (tính theo mẫu ruộng bằng quan tiền) và thuế điền (đóng bằng thóc)."
  },
  {
    "id": "C1_05",
    "chapter": 1,
    "level": 1,
    "topic": "Phân loại thuế trực thu và gián thu",
    "q": "Nhóm sắc thuế nào sau đây đều là thuế trực thu?",
    "options": [
      "Thuế xuất nhập khẩu, thuế GTGT, thuế tài nguyên",
      "Thuế TNCN, thuế TTĐB, thuế bảo vệ môi trường",
      "Thuế TNDN, thuế TNCN, thuế sử dụng đất nông nghiệp",
      "Thuế giá trị gia tăng, thuế TNDN, thuế TTĐB"
    ],
    "answer": 2,
    "explain": "Thuế trực thu trực tiếp điều tiết vào thu nhập hoặc tài sản của người nộp thuế (người nộp đồng thời là người chịu thuế), gồm thuế TNDN, thuế TNCN, thuế sử dụng đất nông nghiệp."
  },
  {
    "id": "C1_06",
    "chapter": 1,
    "level": 1,
    "topic": "Các yếu tố của một luật thuế",
    "q": "Trong các yếu tố cấu thành một sắc thuế, yếu tố nào được coi là quan trọng nhất, trả lời cho câu hỏi 'thu bao nhiêu'?",
    "options": [
      "Thời hạn quyết toán thuế",
      "Tên gọi của sắc thuế",
      "Đối tượng không chịu thuế",
      "Mức thuế (thuế suất)"
    ],
    "answer": 3,
    "explain": "Theo mục 1.6g, mức thuế (thuế suất) là yếu tố quan trọng nhất của một sắc thuế, thể hiện mức độ điều tiết trên một đơn vị cơ sở thuế."
  },
  {
    "id": "C1_07",
    "chapter": 1,
    "level": 1,
    "topic": "Luật Quản lý thuế 108/2025/QH15",
    "q": "Luật Quản lý thuế mới số 108/2025/QH15 thay thế Luật Quản lý thuế số 38/2019/QH14 chính thức có hiệu lực thi hành từ ngày nào?",
    "options": [
      "Ngày 01/07/2026",
      "Ngày 01/01/2026",
      "Ngày 01/07/2025",
      "Ngày 01/10/2025"
    ],
    "answer": 0,
    "explain": "Luật Quản lý thuế số 108/2025/QH15 (gồm 9 chương, 53 điều) được Quốc hội khóa XV thông qua ngày 10/12/2025 và có hiệu lực thi hành từ ngày 01/07/2026."
  },
  {
    "id": "C1_08",
    "chapter": 1,
    "level": 1,
    "topic": "Phân loại mức thuế",
    "q": "Mức thuế bảo vệ môi trường đối với than đá là 30.000 đồng/tấn thuộc loại mức thuế nào?",
    "options": [
      "Mức thuế lũy tiến từng phần",
      "Mức thuế tuyệt đối",
      "Mức thuế hỗn hợp",
      "Mức thuế tỷ lệ phần trăm"
    ],
    "answer": 1,
    "explain": "Mức thuế tuyệt đối được ấn định bằng một số tiền cụ thể trên một đơn vị vật lý của cơ sở thuế (như 30.000 đồng/tấn than theo Điều 8 Luật Thuế BVMT)."
  },
  {
    "id": "C1_09",
    "chapter": 1,
    "level": 2,
    "topic": "Lịch sử thuế Việt Nam 1945-1990",
    "q": "Nhược điểm căn bản của chế độ 'thu quốc doanh' giai đoạn 1980–1990 ở Việt Nam là gì?",
    "options": [
      "Không quy định nghĩa vụ kê khai đối với xí nghiệp quốc doanh nên không thể lập dự toán ngân sách hàng năm",
      "Chỉ áp dụng một mức thuế suất thống nhất trên toàn quốc nên làm giảm nghiêm trọng nguồn thu ngân sách",
      "Miễn toàn bộ nghĩa vụ thuế cho doanh nghiệp tư nhân và hộ cá thể nên làm mất nguồn lực đầu tư công",
      "Phân biệt đối xử giữa thành phần kinh tế và có tới hàng trăm mức thuế suất gây khó khăn cho quản lý"
    ],
    "answer": 3,
    "explain": "Giai đoạn 1980–1990, xí nghiệp quốc doanh nộp thu quốc doanh (thực chất đa thuế suất lên tới hàng trăm mức) trong khi thành phần kinh tế khác chịu thuế riêng, gây phân biệt đối xử và khó khăn cho hành thu."
  },
  {
    "id": "C1_10",
    "chapter": 1,
    "level": 2,
    "topic": "Phân loại thuế theo thẩm quyền tại Việt Nam",
    "q": "Theo thẩm quyền đánh thuế, hệ thống thuế Việt Nam hiện nay có đặc điểm nào sau đây?",
    "options": [
      "Chính quyền cấp tỉnh được tự quyền ban hành các sắc thuế địa phương độc lập hoàn toàn với Quốc hội và Chính phủ",
      "Toàn bộ số thu thuế phát sinh đều nộp 100% vào ngân sách trung ương rồi sau đó mới phân bổ, cấp phát lại cho tỉnh",
      "Không tồn tại thuế trung ương và thuế địa phương riêng biệt mà chỉ phân chia tỷ lệ nguồn thu giữa NSTW và NSĐP",
      "Mỗi xã, phường đều có thẩm quyền tự quy định mức thuế suất thuế GTGT và thuế TNCN riêng phù hợp với địa bàn"
    ],
    "answer": 2,
    "explain": "Ở Việt Nam không phân quyền tự chủ ban hành sắc thuế cho địa phương nên không chia 'thuế trung ương / thuế địa phương', mà chỉ phân chia tỷ lệ điều tiết cho NSTW và NSĐP."
  },
  {
    "id": "C1_11",
    "chapter": 1,
    "level": 2,
    "topic": "So sánh thuế trực thu và thuế gián thu",
    "q": "Phát biểu nào sau đây phản ánh ĐÚNG nhược điểm của thuế trực thu so với thuế gián thu?",
    "options": [
      "Người nộp thuế và người chịu thuế là hai chủ thể hoàn toàn tách biệt nên cơ quan thuế rất khó xác định trách nhiệm",
      "Người chịu thuế cảm nhận rõ gánh nặng thuế nên dễ phát sinh phản ứng tâm lý và tốn kém chi phí quản lý hơn",
      "Thuế trực thu không thể điều tiết trực tiếp vào thu nhập hay tài sản của các doanh nghiệp hoạt động tại Việt Nam",
      "Thuế trực thu luôn mang tính lũy thoái so với thu nhập nên gây bất công cho nhóm người có mức thu nhập thấp"
    ],
    "answer": 1,
    "explain": "Thuế trực thu có người chịu thuế đồng thời là người nộp thuế nên cảm nhận rõ nét gánh nặng thuế và chi phí hành thu, kiểm tra tốn kém hơn thuế gián thu."
  },
  {
    "id": "C1_12",
    "chapter": 1,
    "level": 2,
    "topic": "Thuế lũy tiến và thuế lũy thoái",
    "q": "Vì sao thuế GTGT và thuế TTĐB được xếp vào nhóm 'thuế lũy thoái' theo mối quan hệ với thu nhập?",
    "options": [
      "Vì tỷ lệ số thuế phải gánh chịu so với tổng thu nhập giảm dần khi thu nhập của người tiêu dùng tăng lên",
      "Vì các doanh nghiệp có doanh thu lớn luôn được khấu trừ và hoàn lại toàn bộ số thuế TTĐB đã nộp ở khâu đầu vào",
      "Vì mức thuế suất GTGT và thuế TTĐB theo luật định sẽ tự động giảm dần khi giá trị hóa đơn mua hàng càng lớn",
      "Vì nhóm người có thu nhập cao được Nhà nước miễn hoàn toàn thuế GTGT khi mua sắm các mặt hàng thiết yếu"
    ],
    "answer": 0,
    "explain": "Cùng mua một món hàng chịu 100.000đ thuế GTGT, số thuế này chiếm tỷ trọng lớn trong thu nhập của người nghèo nhưng chiếm tỷ trọng rất nhỏ trong thu nhập của người giàu (tỷ lệ thuế/thu nhập giảm khi thu nhập tăng)."
  },
  {
    "id": "C1_13",
    "chapter": 1,
    "level": 2,
    "topic": "Chức năng điều tiết nền kinh tế",
    "q": "Khi Nhà nước tăng mức thuế thu nhập cá nhân và thuế hàng hóa, tác động kinh tế vĩ mô trực tiếp theo chức năng điều tiết của thuế là gì?",
    "options": [
      "Làm tăng ngay lập tức mức chi tiêu của hộ gia đình để bù đắp tác động của lạm phát",
      "Xóa bỏ hoàn toàn sự ảnh hưởng của chính sách thuế đến quá trình đàm phán tiền lương",
      "Làm giảm thu nhập khả dụng, thu hẹp tiêu dùng hộ gia đình và làm giảm tổng cầu",
      "Tự động chuyển đổi toàn bộ sắc thuế gián thu thành thuế trực thu trên toàn nền kinh tế"
    ],
    "answer": 2,
    "explain": "Theo mục 1.5, thuế cao làm nhỏ đi thu nhập có thể chi tiêu của hộ gia đình, hạn chế mua sắm hàng hóa dịch vụ và làm giảm tổng cầu."
  },
  {
    "id": "C1_14",
    "chapter": 1,
    "level": 2,
    "topic": "Tổ chức bộ máy Cục Thuế từ 01/07/2025",
    "q": "Từ ngày 01/07/2025, hệ thống cơ quan thuế Việt Nam được sắp xếp lại theo mô hình 3 cấp nào?",
    "options": [
      "Cục Thuế (TW) → 20 Chi cục Thuế khu vực → Đội thuế liên huyện",
      "Bộ Tài chính → 12 Ban chuyên môn → Ủy ban nhân dân cấp xã",
      "Tổng cục Thuế → 63 Cục Thuế tỉnh → Các Chi cục Thuế cấp huyện",
      "Cục Thuế (TW) → 34 Thuế tỉnh, thành phố → 350 Thuế cơ sở"
    ],
    "answer": 3,
    "explain": "Từ 01/07/2025, ngành Thuế chuyển sang mô hình 3 cấp tinh gọn: Cục Thuế ở Trung ương (12 đơn vị), 34 Thuế tỉnh/thành phố ở địa phương (thay thế 20 Chi cục Thuế khu vực) và 350 Thuế cơ sở."
  },
  {
    "id": "C1_15",
    "chapter": 1,
    "level": 2,
    "topic": "Đơn vị chuyên trách thuộc Cục Thuế",
    "q": "Trong cơ cấu 12 đơn vị của Cục Thuế ở cấp Trung ương từ 01/07/2025, hai đơn vị chuyên trách trực thuộc có tư cách pháp nhân riêng là:",
    "options": [
      "Chi cục Thuế doanh nghiệp lớn và Chi cục Thuế thương mại điện tử",
      "Chi cục Thuế hộ kinh doanh và Chi cục Thuế đầu tư nước ngoài",
      "Chi cục Thuế xuất nhập khẩu và Chi cục Thuế tài nguyên",
      "Ban Thanh tra kiểm tra thuế và Đội Thuế liên huyện"
    ],
    "answer": 0,
    "explain": "Cục Thuế TW gồm 10 ban/văn phòng tham mưu và 2 Chi cục chuyên trách trực thuộc là Chi cục Thuế doanh nghiệp lớn và Chi cục Thuế thương mại điện tử."
  },
  {
    "id": "C1_16",
    "chapter": 1,
    "level": 2,
    "topic": "Hóa đơn điện tử theo Luật 108/2025/QH15",
    "q": "Điều 26 Luật Quản lý thuế số 108/2025/QH15 phân chia hóa đơn điện tử thành 3 loại nào?",
    "options": [
      "HĐĐT in giấy truyền thống, HĐĐT dạng bản quét PDF, HĐĐT có gắn mã QR thanh toán của ngân hàng",
      "HĐĐT có mã của cơ quan thuế, HĐĐT không có mã của cơ quan thuế, HĐĐT khởi tạo từ máy tính tiền",
      "HĐĐT phục vụ giao dịch nội địa, HĐĐT dùng cho hàng xuất khẩu, HĐĐT cho đối tượng không chịu thuế",
      "HĐĐT do doanh nghiệp tự in, HĐĐT đặt in theo mẫu chuẩn, HĐĐT có chữ ký xác thực của ngân hàng"
    ],
    "answer": 1,
    "explain": "Theo Điều 26 Luật 108/2025/QH15, có 3 loại: (1) HĐĐT có mã xác thực của cơ quan thuế, (2) HĐĐT không có mã do người bán lập, (3) HĐĐT khởi tạo từ máy tính tiền kết nối dữ liệu trực tiếp với cơ quan thuế."
  },
  {
    "id": "C1_17",
    "chapter": 1,
    "level": 2,
    "topic": "Quyền của người nộp thuế (Điều 37)",
    "q": "Theo Điều 37 Luật Quản lý thuế 108/2025/QH15, người nộp thuế sẽ KHÔNG bị xử phạt vi phạm hành chính về thuế trong trường hợp nào?",
    "options": [
      "Nộp chậm hồ sơ khai thuế lần đầu trong năm do người nộp thuế quên thời hạn quy định",
      "Không sử dụng hóa đơn điện tử khi doanh thu bình quân năm dưới ngưỡng 1 tỷ đồng",
      "Khai thiếu số tiền thuế phải nộp nhưng số tiền thiếu không vượt quá 20 triệu đồng",
      "Thực hiện đúng theo văn bản hướng dẫn, quyết định của cơ quan quản lý thuế"
    ],
    "answer": 3,
    "explain": "Điều 37 Luật 108/2025/QH15 quy định quyền của NNT: không bị xử phạt nếu thực hiện đúng văn bản, quyết định của cơ quan quản lý thuế."
  },
  {
    "id": "C1_18",
    "chapter": 1,
    "level": 3,
    "topic": "Nguyên tắc quản lý thuế (Điều 6 Luật 108/2025)",
    "q": "Nguyên tắc 'Bản chất hoạt động, giao dịch quyết định nghĩa vụ thuế' tại Điều 6 Luật Quản lý thuế 108/2025/QH15 có ý nghĩa gì?",
    "options": [
      "Chỉ những giao dịch mua bán có kèm hóa đơn giấy gốc mới đủ điều kiện để cơ quan thuế xác định bản chất hoạt động",
      "Chỉ căn cứ duy nhất vào tên gọi và hình thức hợp đồng đã được công chứng để tính thuế, bỏ qua dòng tiền thực tế",
      "Xác định nghĩa vụ thuế dựa trên bản chất kinh tế thực tế của giao dịch, không phụ thuộc tên gọi hay hình thức hợp đồng",
      "Doanh nghiệp được quyền tự lựa chọn hình thức và tên gọi hợp đồng để được áp dụng mức thuế suất ưu đãi thấp nhất"
    ],
    "answer": 2,
    "explain": "Nguyên tắc 'substance over form' tại Điều 6 Luật 108/2025/QH15 yêu cầu xác định nghĩa vụ thuế theo bản chất kinh tế thực tế, không bị che lấp bởi hình thức pháp lý của hợp đồng."
  },
  {
    "id": "C1_19",
    "chapter": 1,
    "level": 3,
    "topic": "Quản lý thuế TMĐT & Mã số thuế mới",
    "q": "Theo điểm mới nổi bật của Luật Quản lý thuế 108/2025/QH15, quy định nào áp dụng cho cá nhân, hộ kinh doanh và hoạt động trên sàn thương mại điện tử?",
    "options": [
      "Mã số thuế của cá nhân, hộ kinh doanh là số định danh cá nhân; chủ sàn TMĐT có chức năng đặt hàng và thanh toán trực tuyến phải khấu trừ, khai thay, nộp thay thuế",
      "Mã số thuế của cá nhân, hộ kinh doanh do cơ quan thuế cấp ngẫu nhiên 10 số; chủ sàn TMĐT chỉ cung cấp thông tin người bán, không được khấu trừ hay nộp thuế thay",
      "Hộ kinh doanh trên sàn TMĐT được cấp một mã số thuế 13 số riêng biệt không gắn với căn cước; chủ sàn chỉ thu hộ lệ phí môn bài chứ không khai thay thuế GTGT",
      "Cá nhân bán hàng trên nền tảng số nước ngoài không thuộc phạm vi điều chỉnh của Luật 108/2025/QH15; mã số thuế chỉ áp dụng riêng cho các doanh nghiệp trong nước"
    ],
    "answer": 0,
    "explain": "Luật 108/2025/QH15 đồng bộ MST cá nhân/HKD bằng số định danh cá nhân theo pháp luật về căn cước và giao trách nhiệm khấu trừ, khai thay, nộp thay cho chủ sàn TMĐT, nền tảng số có chức năng đặt hàng và thanh toán trực tuyến."
  },
  {
    "id": "C1_20",
    "chapter": 1,
    "level": 3,
    "topic": "Nguyên tắc giao dịch độc lập & Thuế tối thiểu toàn cầu",
    "q": "Nguyên tắc nào tại Điều 6 Luật 108/2025/QH15 được áp dụng để xác định giá trong giao dịch giữa các bên có quan hệ liên kết?",
    "options": [
      "Nguyên tắc tự do thỏa thuận giá chuyển nhượng nội bộ tập đoàn",
      "Nguyên tắc giao dịch độc lập (arm's length principle)",
      "Nguyên tắc ấn định thuế theo mức doanh thu tối thiểu hàng năm",
      "Nguyên tắc giá vốn bình quân gia quyền liên kỳ kế toán"
    ],
    "answer": 1,
    "explain": "Điều 6 Luật 108/2025/QH15 quy định nguyên tắc giao dịch độc lập khi xác định giá giao dịch liên kết, đồng thời Luật bổ sung quy định về Thuế tối thiểu toàn cầu đối với doanh nghiệp đa quốc gia."
  },
  {
    "id": "C1_21",
    "chapter": 1,
    "level": 3,
    "topic": "Phân biệt đối tượng chịu thuế và không chịu thuế",
    "q": "Trong các yếu tố của luật thuế, sự khác biệt chính xác giữa 'đối tượng không thuộc diện chịu thuế' và 'miễn thuế' là gì?",
    "options": [
      "Miễn thuế chỉ áp dụng cho hàng tiêu dùng thiết yếu phục vụ đời sống; còn không chịu thuế chỉ áp dụng riêng cho hoạt động xuất khẩu hàng hóa và dịch vụ ra nước ngoài",
      "Đối tượng không chịu thuế phải kê khai, nộp thuế đầy đủ rồi mới được hoàn lại sau kỳ quyết toán; còn miễn thuế thì không cần lập hồ sơ hay theo dõi trên sổ sách kế toán",
      "Đối tượng không chịu thuế nằm ngoài mục tiêu tác động của sắc thuế từ đầu; miễn thuế là đối tượng thuộc diện chịu thuế nhưng được Nhà nước cho miễn vì chính sách ưu đãi",
      "Hai khái niệm này hoàn toàn đồng nhất về bản chất pháp lý, căn cứ áp dụng và thủ tục kê khai; chỉ khác nhau ở tên gọi dùng trong văn bản hướng dẫn của từng sắc thuế"
    ],
    "answer": 2,
    "explain": "Theo mục 1.6c, trường hợp không thuộc diện chịu thuế là hàng hóa/dịch vụ/thu nhập không phải mục tiêu tác động của sắc thuế đó; khác với miễn thuế (vốn thuộc diện chịu thuế nhưng được ưu đãi không phải nộp)."
  },
  {
    "id": "C1_22",
    "chapter": 1,
    "level": 3,
    "topic": "Xử phạt vi phạm hành chính về thuế (Điều 44-50)",
    "q": "Theo Luật Quản lý thuế 108/2025/QH15, mức phạt tiền đối với hành vi khai thiếu số tiền thuế phải nộp bị cơ quan thuế phát hiện (không thuộc trốn thuế) là bao nhiêu?",
    "options": [
      "10% số tiền thuế khai thiếu",
      "50% số tiền thuế khai thiếu",
      "1 đến 3 lần số tiền thuế khai thiếu",
      "20% số tiền thuế khai thiếu"
    ],
    "answer": 3,
    "explain": "Theo mục Xử lý vi phạm hành chính (Điều 44-50 Luật 108/2025/QH15): khai thiếu tự giác khai bổ sung trước thanh kiểm tra phạt 10%; khai thiếu bị cơ quan thuế phát hiện phạt 20%; hành vi trốn thuế phạt từ 1 đến 3 lần số thuế trốn."
  },
  {
    "id": "C1_23",
    "chapter": 1,
    "level": 3,
    "topic": "Biện pháp cưỡng chế thi hành quyết định hành chính thuế",
    "q": "Biện pháp nào sau đây KHÔNG nằm trong 6 biện pháp cưỡng chế thi hành quyết định hành chính về thuế theo Điều 44–50 Luật Quản lý thuế 108/2025/QH15?",
    "options": [
      "Ngừng sử dụng hóa đơn hoặc dừng làm thủ tục hải quan đối với hàng hóa xuất nhập khẩu",
      "Tịch thu toàn bộ tài sản cá nhân của cổ đông không tham gia điều hành",
      "Thu hồi giấy chứng nhận đăng ký kinh doanh hoặc giấy chứng nhận đăng ký doanh nghiệp",
      "Trích tiền từ tài khoản, yêu cầu phong tỏa tài khoản của đối tượng bị cưỡng chế"
    ],
    "answer": 1,
    "explain": "6 biện pháp cưỡng chế gồm: (1) Trích tiền/phong tỏa tài khoản; (2) Khấu trừ lương/thu nhập; (3) Dừng thủ tục hải quan XNK; (4) Ngừng sử dụng hóa đơn; (5) Kê biên bán đấu giá tài sản; (6) Thu hồi GCN ĐKKD."
  },
  {
    "id": "C1_24",
    "chapter": 1,
    "level": 3,
    "topic": "Lịch sử thuế Việt Nam sau CM tháng 8/1945",
    "q": "Ngay sau Cách mạng tháng 8/1945 đến năm 1954, Chính phủ ta đã thực hiện biện pháp thuế quan trọng nào để khoan thư sức dân?",
    "options": [
      "Bãi bỏ thuế thân, thuế thổ trạch ở thôn quê, tạp thuế vô lý và giảm thuế điền 20% trên toàn quốc",
      "Giữ nguyên toàn bộ hệ thống sắc thuế của chính quyền thực dân đến năm 1975",
      "Áp dụng đồng loạt thuế GTGT 10% trên toàn quốc để thay thế thuế thân và thuế điền",
      "Tăng gấp đôi mức thu thuế thân và mở rộng thu quốc doanh tại các tỉnh miền Bắc"
    ],
    "answer": 0,
    "explain": "Mục 1.1.2 nêu rõ: giai đoạn sau CM tháng 8 đến 1954, Chính phủ bãi bỏ thuế thân, thuế thổ trạch thôn quê, các tạp thuế vô lý; miễn thuế điền thổ vùng bị lụt và giảm 20% thuế điền toàn quốc."
  },
  {
    "id": "C1_25",
    "chapter": 1,
    "level": 3,
    "topic": "Chứng từ điện tử & Dữ liệu lớn",
    "q": "Theo Luật Quản lý thuế 108/2025/QH15, đối với hộ kinh doanh, cá nhân kinh doanh có doanh thu thuộc diện chịu thuế, phương thức kê khai mới nào được đẩy mạnh?",
    "options": [
      "Bắt buộc nộp thuế khoán cố định trong suốt 5 năm liên tiếp, không cần lưu trữ hóa đơn hay chứng từ mua bán hàng hóa dịch vụ",
      "Chỉ được phép sử dụng hóa đơn giấy do Thuế cơ sở phát hành và đóng dấu thủ công cho từng lần phát sinh giao dịch bán hàng lẻ",
      "Nộp tờ khai thuế trực tiếp bằng bản giấy định kỳ hàng tháng tại Cục Thuế Trung ương mà không sử dụng hệ thống giao dịch điện tử",
      "Tự xác định, tự kê khai; sử dụng HĐĐT khởi tạo từ máy tính tiền kết nối cơ quan thuế để hệ thống tự động hỗ trợ lập tờ khai"
    ],
    "answer": 3,
    "explain": "Luật 108/2025/QH15 đẩy mạnh chuyển đổi số: HKD tự xác định, tự kê khai qua HĐĐT từ máy tính tiền kết nối dữ liệu thuế, hệ thống thông tin tự động hỗ trợ lập tờ khai."
  },
  {
    "id": "C1_26",
    "chapter": 1,
    "level": 4,
    "topic": "Tính toán phạt khai thiếu vs trốn thuế (Luật 108/2025)",
    "q": "Công ty X kê khai thiếu 200 triệu đồng tiền thuế TNDN. Nếu Công ty X tự giác phát hiện, khai bổ sung và nộp đủ trước khi cơ quan thuế công bố quyết định thanh tra, kiểm tra (trường hợp bị xử phạt theo tỷ lệ khai thiếu) so với trường hợp bị cơ quan thuế thanh tra phát hiện ra sai phạm tương tự (không cấu thành trốn thuế), số tiền phạt hành chính chênh lệch giữa hai trường hợp là bao nhiêu?",
    "options": [
      "180 triệu đồng (tự giác phạt 20 triệu đồng vs bị phát hiện phạt 200 triệu đồng)",
      "10 triệu đồng (tự giác phạt 10 triệu đồng vs bị phát hiện phạt 20 triệu đồng)",
      "20 triệu đồng (tự giác phạt 20 triệu đồng vs bị phát hiện phạt 40 triệu đồng)",
      "40 triệu đồng (tự giác phạt 0 đồng vs bị phát hiện phạt 40 triệu đồng)"
    ],
    "answer": 2,
    "explain": "Theo Điều 44–50 Luật 108/2025/QH15 trong slide: Tự giác khai bổ sung trước thanh tra phạt 10% x 200 tr = 20 tr; bị cơ quan thuế phát hiện khai thiếu phạt 20% x 200 tr = 40 tr. Chênh lệch là 40 - 20 = 20 triệu đồng."
  },
  {
    "id": "C1_27",
    "chapter": 1,
    "level": 4,
    "topic": "Tính thuế lũy tiến từng phần minh họa theo Luật mới",
    "q": "Một người lao động (không có người phụ thuộc) có tổng lương tháng 50 triệu đồng, đóng bảo hiểm bắt buộc 10,5% trên toàn bộ 50 triệu đồng. Áp dụng mức giảm trừ bản thân 15,5 triệu đồng/tháng và biểu thuế lũy tiến 5 bậc mới (bậc 1 đến 10 tr: 5%; bậc 2 trên 10–30 tr: 10%), số thuế TNCN phải nộp trong tháng là bao nhiêu?",
    "options": [
      "2.425.000 đồng",
      "4.450.000 đồng",
      "2.925.000 đồng",
      "1.925.000 đồng"
    ],
    "answer": 0,
    "explain": "BH bắt buộc = 10,5% x 50.000.000 = 5.250.000đ. Thu nhập tính thuế = 50.000.000 - 15.500.000 - 5.250.000 = 29.250.000đ. Bậc 1: 10.000.000 x 5% = 500.000đ; Bậc 2: 19.250.000 x 10% = 1.925.000đ. Tổng = 2.425.000đ (trùng ví dụ trang 19 Chương 1)."
  },
  {
    "id": "C1_28",
    "chapter": 1,
    "level": 4,
    "topic": "Phân tích trường hợp xử phạt trốn thuế & cưỡng chế",
    "q": "Doanh nghiệp Y cố tình lập hai hệ thống sổ sách kế toán để giấu doanh thu, trốn 500 triệu đồng tiền thuế và không chấp hành quyết định xử phạt hành chính về thuế đã quá hạn. Mức phạt tiền đối với hành vi trốn thuế này và biện pháp cưỡng chế hợp pháp có thể áp dụng là gì?",
    "options": [
      "Phạt cố định 20% số thuế (100 triệu đồng) và cơ quan thuế chỉ được phép nhắc nhở, cảnh cáo bằng văn bản hành chính",
      "Phạt từ 500 triệu đến 1,5 tỷ đồng (1–3 lần số thuế trốn) và có thể phong tỏa tài khoản, ngừng sử dụng hóa đơn",
      "Phạt hành chính 10% (50 triệu đồng) vì hành vi lập hai hệ thống sổ sách chỉ là sai sót kế toán thông thường",
      "Phạt từ 1,5 tỷ đến 5 tỷ đồng (3–10 lần số thuế trốn) và cơ quan thuế được tước ngay quyền công dân của giám đốc"
    ],
    "answer": 1,
    "explain": "Hành vi trốn thuế bị phạt từ 1 đến 3 lần số tiền thuế trốn (500 tr → 500 tr đến 1,5 tỷ đồng). Khi không tự nguyện chấp hành, cơ quan thuế áp dụng các biện pháp cưỡng chế như trích/phong tỏa tài khoản, ngừng sử dụng hóa đơn, kê biên tài sản..."
  },
  {
    "id": "C1_29",
    "chapter": 1,
    "level": 4,
    "topic": "Tổng hợp bản chất & phân loại đa tiêu chí",
    "q": "Nhận định nào sau đây ĐÚNG khi phân loại cùng một sắc thuế (Thuế GTGT và Thuế TTĐB) theo cả 3 tiêu chí: phương thức thu, quan hệ với thu nhập và cách thiết kế mức thu (đối với thuế suất %)?",
    "options": [
      "Thuế gián thu – thuế lũy tiến so với thu nhập – thuế theo tỷ lệ phần trăm",
      "Thuế gián thu – thuế lũy thoái so với thu nhập – thuế theo tỷ lệ phần trăm",
      "Thuế trực thu – thuế lũy thoái so với thu nhập – thuế theo mức tuyệt đối",
      "Thuế trực thu – thuế lũy tiến so với thu nhập – thuế theo mức tuyệt đối"
    ],
    "answer": 1,
    "explain": "Cả thuế GTGT và thuế TTĐB (khi tính theo %) đều là thuế gián thu (cộng vào giá bán cho người tiêu dùng chịu), mang tính lũy thoái so với thu nhập (tỷ lệ thuế/thu nhập giảm khi thu nhập tăng) và thiết kế theo tỷ lệ % trên giá tính thuế."
  },
  {
    "id": "C1_30",
    "chapter": 1,
    "level": 4,
    "topic": "Tích hợp nguyên tắc quản lý rủi ro & chuyển đổi số",
    "q": "Một công ty nước ngoài không có hiện diện vật lý tại Việt Nam nhưng thu tiền quảng cáo và bán dịch vụ phần mềm trực tuyến cho khách hàng tại Việt Nam. Theo Luật Quản lý thuế 108/2025/QH15, nhận định nào chính xác?",
    "options": [
      "Nghĩa vụ thuế thu nhập và thuế tiêu dùng của công ty nước ngoài được miễn hoàn toàn theo nguyên tắc công khai, bình đẳng và tránh đánh thuế hai lần đối với mọi dịch vụ xuyên biên giới",
      "Công ty không phải là người nộp thuế tại Việt Nam vì không có văn phòng đại diện, chi nhánh hay trụ sở kinh doanh hợp pháp và do đó được miễn hoàn toàn nghĩa vụ kê khai tại Việt Nam",
      "Luật Quản lý thuế 108/2025/QH15 chỉ áp dụng khi công ty nước ngoài này đặt máy chủ vật lý tại Việt Nam hoặc thực hiện ký kết hợp đồng cung cấp dịch vụ trực tiếp bằng văn bản giấy",
      "Công ty nước ngoài này là người nộp thuế tại Việt Nam và thuộc đối tượng quản lý của Chi cục Thuế thương mại điện tử hoặc qua cơ chế khấu trừ/nộp thay của tổ chức tại Việt Nam"
    ],
    "answer": 3,
    "explain": "Điều 1–2 Luật 108/2025/QH15 quy định rõ người nộp thuế bao gồm tổ chức, cá nhân nước ngoài kinh doanh trên nền tảng số, TMĐT có thu nhập phát sinh tại Việt Nam; và ở cấp TW có Chi cục Thuế thương mại điện tử chuyên trách."
  },
  {
    "id": "C1_31",
    "chapter": 1,
    "level": 1,
    "topic": "Khái niệm đầy đủ về Thuế theo luật",
    "q": "Theo định nghĩa trong Chương 1 (mục 1.2.1), thuế là gì?",
    "options": [
      "Một khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của các luật thuế",
      "Một khoản phí dịch vụ hành chính tự nguyện đóng khi tổ chức hoặc cá nhân có nhu cầu trực tiếp sử dụng dịch vụ công của Nhà nước",
      "Một khoản đóng góp bắt buộc vào quỹ phúc lợi nội bộ của doanh nghiệp nhằm phục vụ hoạt động sản xuất kinh doanh của đơn vị đó",
      "Một khoản vay bắt buộc của Nhà nước đối với tổ chức, cá nhân và sẽ được ngân sách hoàn trả toàn bộ kèm lãi suất sau thời hạn 5 năm"
    ],
    "answer": 0,
    "explain": "Trang 8 Chương 1 định nghĩa nguyên văn: Thuế là một khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của các luật thuế."
  },
  {
    "id": "C1_32",
    "chapter": 1,
    "level": 1,
    "topic": "5 vai trò của thuế trong nền kinh tế",
    "q": "Nội dung nào sau đây KHÔNG phải là vai trò của thuế được nêu trong Chương 1 (mục 1.2.3)?",
    "options": [
      "Công cụ điều tiết vĩ mô nền kinh tế và phân phối lại thu nhập",
      "Định hướng tiêu dùng",
      "Đảm bảo lợi nhuận cố định cho mọi doanh nghiệp tư nhân",
      "Nguồn thu quan trọng của ngân sách nhà nước và chi cho hoạt động quản lý nhà nước, phục vụ cộng đồng"
    ],
    "answer": 2,
    "explain": "Mục 1.2.3 (trang 13) liệt kê 5 vai trò của thuế: nguồn thu quan trọng NSNN; chi cho quản lý NN & cộng đồng; điều tiết vĩ mô; phân phối lại thu nhập; định hướng tiêu dùng."
  },
  {
    "id": "C1_33",
    "chapter": 1,
    "level": 1,
    "topic": "Chi tiết thuế thân và thuế điền thời nhà Trần",
    "q": "Theo sử sách thời nhà Trần (mục 1.1.2), thuế thân và thuế điền được quy định căn bản như thế nào?",
    "options": [
      "Thuế điền chỉ đánh vào đất ở khu vực đô thị và miễn hoàn toàn cho ruộng tư; thuế thân thu bằng lao dịch bắt buộc thay vì nộp bằng tiền hoặc hiện vật",
      "Thuế thân được thu cố định bằng thóc theo từng nhân khẩu trưởng thành; thuế điền được thu bằng bạc nén theo giá trị sản lượng thu hoạch hàng năm",
      "Mọi người dân không phân biệt có ruộng hay không đều phải nộp 10 quan tiền mỗi năm cho thuế thân; thuế điền chỉ thu một lần khi sang nhượng đất đai",
      "Thuế thân tính theo diện tích ruộng bằng quan tiền (ai không có ruộng không phải đóng); thuế điền đóng bằng thóc (100 thăng thóc/mẫu ruộng tư)"
    ],
    "answer": 3,
    "explain": "Trang 4 Chương 1: Thời nhà Trần, thuế thân phụ thuộc diện tích ruộng (1–2 mẫu đóng 1 quan, 4 mẫu 2 quan, >=5 mẫu 3 quan, không có ruộng không đóng); thuế điền thu 100 thăng thóc/1 mẫu ruộng tư."
  },
  {
    "id": "C1_34",
    "chapter": 1,
    "level": 1,
    "topic": "Giai đoạn thứ nhất và thứ ba lịch sử thuế thế giới",
    "q": "Trong lịch sử phát triển thuế trên thế giới (mục 1.1.1), giai đoạn thứ nhất (từ thế giới cổ đại đến thế kỷ XVI) có đặc trưng gì?",
    "options": [
      "Đã hoàn thiện toàn bộ hệ thống sắc thuế và các đạo luật thuế hiện đại",
      "Hình thành các loại thuế sơ khai và nhà nước chưa có bộ máy thu thuế hoàn chỉnh",
      "Áp dụng rộng rãi hóa đơn điện tử và cơ chế thuế tối thiểu toàn cầu",
      "Áp dụng phương pháp đấu giá quyền thu thuế ở hầu hết các nước châu Á"
    ],
    "answer": 1,
    "explain": "Mục 1.1.1 (trang 3): Giai đoạn 1 (cổ đại – TK XVI) đặc trưng bởi thuế sơ khai, chưa có bộ máy thu hoàn chỉnh; Giai đoạn 2 (TK XVI – đầu TK XIX) đấu giá quyền thu; Giai đoạn 3 (TK XIX – nay) hoàn chỉnh hệ thống luật & bộ máy thu."
  },
  {
    "id": "C1_35",
    "chapter": 1,
    "level": 1,
    "topic": "Hệ thống thuế Việt Nam giai đoạn 1975–1980 và từ 1990",
    "q": "Giai đoạn nào ở Việt Nam đánh dấu sự ra đời của hệ thống chính sách thuế và hệ thống quản lý thuế hoàn chỉnh nhất từ trước đến nay?",
    "options": [
      "Giai đoạn 1980–1990 (áp dụng chế độ thu quốc doanh đối với xí nghiệp nhà nước)",
      "Giai đoạn 1945–1954 (bãi bỏ thuế thân, tạp thuế thời kỳ kháng chiến chống Pháp)",
      "Giai đoạn từ năm 1990 đến nay (gắn với công cuộc đổi mới và mở cửa nền kinh tế)",
      "Giai đoạn 1975–1980 (thời kỳ ngay sau thống nhất đất nước, trước thu quốc doanh)"
    ],
    "answer": 2,
    "explain": "Trang 7 Chương 1: Đến năm 1990, hệ thống thuế mới gồm hệ thống chính sách thuế và hệ thống quản lý thuế hình thành, đặc trưng bởi sự hoàn chỉnh nhất từ trước đến nay."
  },
  {
    "id": "C1_36",
    "chapter": 1,
    "level": 1,
    "topic": "Ba chức năng cơ bản của thuế",
    "q": "Theo mục 1.5 Chương 1, thuế thực hiện ba chức năng cơ bản nào?",
    "options": [
      "Đảm bảo nguồn thu cho NSNN; Phân phối và phân phối lại; Điều tiết nền kinh tế",
      "Bảo hộ độc quyền doanh nghiệp nhà nước; Cưỡng chế hợp đồng dân sự; Thu phí lệ phí",
      "Cấp tín dụng cho doanh nghiệp; Chi trả bảo hiểm xã hội; Điều hành tỷ giá hối đoái",
      "Phát hành tiền tệ lưu thông; Kiểm soát lạm phát trực tiếp; Ấn định giá bán lẻ hàng hóa"
    ],
    "answer": 0,
    "explain": "Trang 21–23 Chương 1 trình bày 3 chức năng của thuế: (1) Đảm bảo nguồn thu cho NSNN, (2) Phân phối và phân phối lại, (3) Điều tiết nền kinh tế (tổng cầu, tiền lương, mua sắm)."
  },
  {
    "id": "C1_37",
    "chapter": 1,
    "level": 1,
    "topic": "Khái niệm Cơ sở thuế (Tax base)",
    "q": "Trong các yếu tố của một luật thuế (mục 1.6e), 'Cơ sở thuế' (căn cứ tính thuế) cho biết điều gì?",
    "options": [
      "Tên gọi pháp lý và thẩm quyền hành chính của cơ quan trực tiếp thu thuế",
      "Thuế được tính trên cái gì (ví dụ: thu nhập chịu thuế, giá bán chưa GTGT)",
      "Thời hạn cuối cùng mà người nộp thuế phải hoàn tất việc nộp hồ sơ quyết toán",
      "Mức tiền phạt vi phạm hành chính khi doanh nghiệp nộp chậm tờ khai thuế"
    ],
    "answer": 1,
    "explain": "Mục 1.6e (trang 26): Cơ sở thuế (tax base) cho biết thuế được tính trên cái gì (VD: cơ sở thuế TNDN là tổng thu nhập chịu thuế trong kỳ)."
  },
  {
    "id": "C1_38",
    "chapter": 1,
    "level": 1,
    "topic": "Cấu trúc tổng thể Luật Quản lý thuế 108/2025/QH15",
    "q": "Luật Quản lý thuế số 108/2025/QH15 được Quốc hội khóa XV thông qua ngày 10/12/2025 có cấu trúc gồm bao nhiêu chương và bao nhiêu điều?",
    "options": [
      "7 chương và 40 điều",
      "12 chương và 95 điều",
      "15 chương và 152 điều",
      "9 chương và 53 điều"
    ],
    "answer": 3,
    "explain": "Trang 32 Chương 1: Luật Quản lý thuế số 108/2025/QH15 gồm 9 chương, 53 điều, thay thế Luật 38/2019/QH14 và có hiệu lực từ 01/07/2026."
  },
  {
    "id": "C1_39",
    "chapter": 1,
    "level": 1,
    "topic": "Chứng từ điện tử theo Điều 27 Luật 108/2025/QH15",
    "q": "Theo Điều 27 Luật Quản lý thuế số 108/2025/QH15, chứng từ điện tử là gì?",
    "options": [
      "Thông báo nộp tiền điện, nước, cước viễn thông hàng tháng do các đơn vị cung cấp dịch vụ công ích gửi qua thư điện tử đến khách hàng tiêu dùng",
      "Bản quét dạng PDF được chụp lại từ các loại biên lai thu tiền viết tay thông thường do kế toán doanh nghiệp tự quét để lưu trữ nội bộ hàng năm",
      "Chứng từ khấu trừ thuế, thu thuế, phí, lệ phí ở dạng dữ liệu điện tử do cơ quan quản lý thuế hoặc tổ chức khấu trừ thuế cấp cho người nộp thuế",
      "Hợp đồng mua bán hàng hóa, cung ứng dịch vụ được ký kết điện tử giữa hai doanh nghiệp kèm theo biên bản bàn giao và xác nhận công nợ thương mại"
    ],
    "answer": 2,
    "explain": "Trang 37 Chương 1: Chứng từ điện tử (Điều 27) là chứng từ khấu trừ thuế, thu thuế, phí, lệ phí ở dạng dữ liệu điện tử do cơ quan quản lý thuế hoặc tổ chức khấu trừ thuế cấp cho NNT."
  },
  {
    "id": "C1_40",
    "chapter": 1,
    "level": 1,
    "topic": "Các chức năng quản lý thuế cốt lõi (Điều 10–25 Luật 108/2025)",
    "q": "Nội dung nào sau đây thuộc 8 chức năng quản lý thuế cốt lõi quy định tại Chương II (Điều 10–25) Luật Quản lý thuế 108/2025/QH15?",
    "options": [
      "Đăng ký thuế/MST; Khai-tính-khấu trừ thuế; Nộp-gia hạn; Hoàn thuế; Miễn-giảm-không thu; Khoanh nợ-xóa nợ; Kiểm tra thuế; Ấn định thuế",
      "Cấp giấy phép kinh doanh TMĐT; Định giá chứng khoán; Kiểm toán độc lập; Phê duyệt sáp nhập doanh nghiệp; Giám sát cạnh tranh; Cấp phép đầu tư",
      "Quản lý tỷ giá hối đoái; Ấn định lãi suất cho vay thương mại; Phát hành tiền tệ; Quản lý dự trữ ngoại hối; Cấp tín dụng ưu đãi; Bảo hiểm tiền gửi",
      "Thanh tra lao động; Cấp sổ bảo hiểm xã hội; Giải quyết trợ cấp thất nghiệp; Quản lý tiền lương tối thiểu; Kiểm định an toàn; Cấp phép lao động"
    ],
    "answer": 0,
    "explain": "Trang 35 Chương 1 liệt kê đủ 8 chức năng quản lý thuế cốt lõi tại Điều 10–25 Luật 108/2025/QH15."
  }
]);
})(window);
