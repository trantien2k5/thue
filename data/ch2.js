(function (global) {
  "use strict";
  const TAX_APP = (global.TAX_APP = global.TAX_APP || { CHAPTERS: [], QUESTIONS: [] });
  TAX_APP.QUESTIONS.push(...[
  {
    "id": "C2_01",
    "chapter": 2,
    "level": 1,
    "topic": "Khái niệm thuế XK-NK",
    "q": "Thuế xuất khẩu, thuế nhập khẩu thuộc loại thuế nào và ảnh hưởng thế nào đến giá hàng hóa?",
    "options": [
      "Thuế gián thu; thuế XK tính vào giá bán hàng XK, thuế NK cộng vào giá vốn hàng NK",
      "Thuế trực thu; trừ trực tiếp vào lợi nhuận sau thuế của doanh nghiệp",
      "Thuế gián thu; cả thuế XK và thuế NK đều do ngân sách hoàn lại 100%",
      "Thuế trực thu; chỉ đánh vào cá nhân mang hàng qua biên giới"
    ],
    "answer": 0,
    "explain": "Thuế XK, NK là thuế gián thu đánh vào hàng hóa qua biên giới/cửa khẩu. Thuế XK cấu thành trong giá bán hàng XK; thuế NK cộng vào giá vốn hàng NK làm tăng giá so với hàng nội địa cùng loại."
  },
  {
    "id": "C2_02",
    "chapter": 2,
    "level": 1,
    "topic": "Chức năng thuế XK-NK",
    "q": "Trong trung và dài hạn, chính sách thuế nhập khẩu thực hiện hai chức năng chủ yếu nào?",
    "options": [
      "Bảo hộ nền sản xuất trong nước và góp phần tạo nguồn thu cho ngân sách nhà nước",
      "Xóa bỏ hoàn toàn hàng hóa sản xuất trong nước để hạ giá tiêu dùng",
      "Cố định tỷ giá hối đoái và thay thế chính sách tiền tệ",
      "Miễn thuế toàn bộ cho hàng tiêu dùng xa xỉ nhập khẩu"
    ],
    "answer": 0,
    "explain": "Theo mục 1.2 Chương 2, trong trung và dài hạn, thuế NK bảo hộ sản xuất trong nước và tạo nguồn thu NSNN; còn trong ngắn hạn là công cụ điều hành XNK, can thiệp thị trường vĩ mô."
  },
  {
    "id": "C2_03",
    "chapter": 2,
    "level": 1,
    "topic": "Văn bản pháp luật thuế XK-NK",
    "q": "Luật Thuế xuất khẩu, thuế nhập khẩu số 107/2016/QH13 được sửa đổi, bổ sung gần đây nhất (có hiệu lực từ 01/07/2025) bởi luật nào?",
    "options": [
      "Luật số 90/2025/QH15",
      "Luật số 66/2025/QH15",
      "Luật số 67/2025/QH15",
      "Luật số 109/2025/QH15"
    ],
    "answer": 0,
    "explain": "Slide trang 2 Chương 2 ghi rõ cơ sở pháp lý mới nhất là Luật Thuế XK, NK 107/2016/QH13 và Luật số 90/2025/QH15 (hiệu lực 01/07/2025)."
  },
  {
    "id": "C2_04",
    "chapter": 2,
    "level": 1,
    "topic": "Khu phi thuế quan",
    "q": "Tổ chức nào sau đây thuộc phạm vi khu phi thuế quan theo pháp luật thuế XNK?",
    "options": [
      "Khu chế xuất, doanh nghiệp chế xuất, kho bảo thuế, kho ngoại quan",
      "Siêu thị bán lẻ nội địa tại trung tâm thành phố",
      "Chi nhánh ngân hàng thương mại trong nội địa",
      "Chợ đầu mối nông sản nội địa không có hàng rào cứng hải quan"
    ],
    "answer": 0,
    "explain": "Khu phi thuế quan gồm: khu chế xuất, doanh nghiệp chế xuất, kho bảo thuế, khu bảo thuế, kho ngoại quan, khu kinh tế thương mại đặc biệt và khu kinh tế khác theo quyết định Thủ tướng có hàng rào cứng ngăn cách."
  },
  {
    "id": "C2_05",
    "chapter": 2,
    "level": 1,
    "topic": "Giá tính thuế XK và NK",
    "q": "Theo nguyên tắc chung, giá tính thuế đối với hàng hóa xuất khẩu và hàng hóa nhập khẩu lần lượt là giá nào?",
    "options": [
      "Xuất khẩu: giá FOB tại cửa khẩu xuất; Nhập khẩu: giá CIF tại cửa khẩu nhập đầu tiên",
      "Xuất khẩu: giá CIF; Nhập khẩu: giá FOB",
      "Cả xuất khẩu và nhập khẩu đều tính theo giá FOB",
      "Cả xuất khẩu và nhập khẩu đều tính theo giá bán lẻ có thuế GTGT"
    ],
    "answer": 0,
    "explain": "Giá tính thuế XK là giá bán tại cửa khẩu xuất (FOB = CIF - I - F), không gồm phí vận tải F và bảo hiểm I quốc tế. Giá tính thuế NK là giá thực tế phải trả đến cửa khẩu nhập đầu tiên (CIF = FOB + I + F)."
  },
  {
    "id": "C2_06",
    "chapter": 2,
    "level": 1,
    "topic": "Các phương pháp tính thuế XK-NK",
    "q": "Luật Thuế XNK hiện hành quy định 3 phương pháp tính thuế nào?",
    "options": [
      "Thuế suất tỷ lệ phần trăm, thuế tuyệt đối và thuế hỗn hợp",
      "Thuế trực thu, thuế gián thu và thuế khoán",
      "Thuế lũy tiến, thuế lũy thoái và thuế cố định",
      "Thuế khấu trừ, thuế trực tiếp và thuế ấn định"
    ],
    "answer": 0,
    "explain": "Mục 2 Chương 2 chia phương pháp tính thuế XK, NK thành 3 trường hợp: (1) thuế suất tỷ lệ %, (2) thuế tuyệt đối, (3) thuế hỗn hợp."
  },
  {
    "id": "C2_07",
    "chapter": 2,
    "level": 1,
    "topic": "Ba loại thuế suất thuế nhập khẩu",
    "q": "Thuế suất thông thường đối với hàng hóa nhập khẩu được xác định bằng bao nhiêu phần trăm so với thuế suất ưu đãi của từng mặt hàng?",
    "options": [
      "Bằng 150% thuế suất ưu đãi",
      "Bằng 100% thuế suất ưu đãi",
      "Bằng 200% thuế suất ưu đãi",
      "Bằng 50% thuế suất ưu đãi đặc biệt"
    ],
    "answer": 0,
    "explain": "Theo mục 4 Chương 2, thuế suất nhập khẩu gồm: thuế suất ưu đãi, thuế suất ưu đãi đặc biệt (FTA) và thuế suất thông thường (= 150% thuế suất ưu đãi)."
  },
  {
    "id": "C2_08",
    "chapter": 2,
    "level": 1,
    "topic": "Mặt hàng áp dụng thuế hỗn hợp",
    "q": "Hiện nay Việt Nam áp dụng phương pháp tính thuế hỗn hợp (tỷ lệ % cộng mức thuế tuyệt đối) đối với mặt hàng nhập khẩu nào?",
    "options": [
      "Ô tô chở người từ 15 chỗ trở xuống (kể cả lái xe) đã qua sử dụng",
      "Ô tô chở người từ 24 chỗ trở lên mới 100%",
      "Linh kiện điện tử phục vụ sản xuất xuất khẩu",
      "Xăng dầu và khí hóa lỏng nhập khẩu"
    ],
    "answer": 0,
    "explain": "Mục 2.3 Chương 2 nêu rõ: Việt Nam áp dụng thuế hỗn hợp đối với ô tô chở người từ 15 chỗ trở xuống (kể cả lái xe) đã qua sử dụng."
  },
  {
    "id": "C2_09",
    "chapter": 2,
    "level": 2,
    "topic": "Đối tượng chịu thuế với khu phi thuế quan",
    "q": "Giao dịch hàng hóa nào sau đây THUỘC diện chịu thuế xuất khẩu hoặc thuế nhập khẩu?",
    "options": [
      "Đưa hàng hóa từ thị trường trong nước vào khu phi thuế quan và từ khu phi thuế quan vào thị trường trong nước",
      "Đưa hàng hóa từ khu phi thuế quan này sang khu phi thuế quan khác",
      "Nhập khẩu hàng hóa từ nước ngoài vào khu phi thuế quan và chỉ sử dụng trong khu phi thuế quan",
      "Xuất khẩu hàng hóa từ khu phi thuế quan ra nước ngoài"
    ],
    "answer": 0,
    "explain": "Quan hệ giữa thị trường nội địa và khu phi thuế quan là quan hệ XNK nên chịu thuế XK/NK; còn giữa nước ngoài với khu PTQ hoặc giữa các khu PTQ với nhau thuộc đối tượng không chịu thuế XK/NK."
  },
  {
    "id": "C2_10",
    "chapter": 2,
    "level": 2,
    "topic": "Đối tượng không chịu thuế XK-NK",
    "q": "Trường hợp nào sau đây thuộc đối tượng KHÔNG chịu thuế xuất khẩu, thuế nhập khẩu?",
    "options": [
      "Hàng hóa vận chuyển quá cảnh, chuyển khẩu qua biên giới Việt Nam và phần dầu khí thuộc thuế tài nguyên của Nhà nước khi xuất khẩu",
      "Hàng hóa xuất khẩu, nhập khẩu tại chỗ giữa hai doanh nghiệp nội địa",
      "Hàng hóa nhập khẩu của doanh nghiệp thực hiện quyền phân phối bán lẻ tại Việt Nam",
      "Hàng hóa mua từ khu phi thuế quan đưa vào tiêu thụ trong thị trường nội địa"
    ],
    "answer": 0,
    "explain": "4 nhóm không chịu thuế XK, NK gồm: quá cảnh/chuyển khẩu; viện trợ nhân đạo/không hoàn lại/cứu trợ thiên tai; nước ngoài <-> khu PTQ và giữa các khu PTQ; phần dầu khí thuộc thuế tài nguyên Nhà nước khi XK."
  },
  {
    "id": "C2_11",
    "chapter": 2,
    "level": 2,
    "topic": "Người nộp thuế trong trường hợp đặc biệt",
    "q": "Cá nhân thu mua hàng hóa trong định mức miễn thuế của cư dân biên giới nhưng không dùng cho sản xuất, tiêu dùng mà đem bán tại thị trường trong nước thì ai là người nộp thuế nhập khẩu?",
    "options": [
      "Chính người thu mua, vận chuyển hàng hóa đó để bán tại thị trường trong nước",
      "Cư dân biên giới đã bán hàng trong định mức miễn thuế",
      "Không ai phải nộp thuế vì hàng hóa ban đầu được miễn thuế",
      "Ủy ban nhân dân xã biên giới nộp thay"
    ],
    "answer": 0,
    "explain": "Mục 1.4 Chương 2 quy định rõ người thu mua, vận chuyển hàng hóa trong định mức miễn thuế của cư dân biên giới đem bán tại thị trường trong nước là người nộp thuế."
  },
  {
    "id": "C2_12",
    "chapter": 2,
    "level": 2,
    "topic": "6 phương pháp xác định trị giá hải quan NK",
    "q": "Khi xác định trị giá tính thuế hàng hóa nhập khẩu theo 6 phương pháp tuần tự, nguyên tắc áp dụng là gì?",
    "options": [
      "Áp dụng tuần tự từ phương pháp 1 (trị giá giao dịch) đến phương pháp 6 (suy luận) và dừng ngay ở phương pháp xác định được trị giá",
      "Người khai hải quan được tự do chọn phương pháp nào cho ra trị giá thấp nhất",
      "Luôn tính trung bình cộng của cả 6 phương pháp",
      "Bắt buộc bắt đầu từ phương pháp suy luận rồi mới xét trị giá giao dịch"
    ],
    "answer": 0,
    "explain": "Trị giá tính thuế NK được xác định tuần tự theo 6 phương pháp: (1) Trị giá giao dịch -> (2) Hàng giống hệt -> (3) Hàng tương tự -> (4) Khấu trừ -> (5) Tính toán -> (6) Suy luận, và dừng ngay tại phương pháp xác định được."
  },
  {
    "id": "C2_13",
    "chapter": 2,
    "level": 2,
    "topic": "Miễn thuế đầu tư ưu đãi & khoa học công nghệ (Luật 90/2025)",
    "q": "Theo cập nhật của Luật số 90/2025/QH15 về miễn thuế xuất khẩu, nhập khẩu, nhóm hàng hóa nào được bổ sung/nhấn mạnh miễn thuế nhằm thúc đẩy chuyển đổi số?",
    "options": [
      "Hàng hóa nhập khẩu để phát triển khoa học, công nghệ, đổi mới sáng tạo, công nghiệp công nghệ số",
      "Mọi loại xe ô tô du lịch dưới 9 chỗ nhập khẩu về bán thương mại",
      "Quần áo thời trang cao cấp nhập khẩu từ châu Âu",
      "Vật tư xây dựng thông thường trong nước đã sản xuất thừa công suất"
    ],
    "answer": 0,
    "explain": "Mục 5.1 (trang 29) & Luật 90/2025/QH15 nhấn mạnh miễn thuế đối với hàng hóa nhập khẩu để phát triển khoa học, công nghệ, đổi mới sáng tạo, công nghiệp công nghệ số."
  },
  {
    "id": "C2_14",
    "chapter": 2,
    "level": 2,
    "topic": "Miễn thuế nguyên liệu dự án đặc biệt ưu đãi",
    "q": "Nguyên liệu, vật tư, linh kiện trong nước chưa sản xuất được nhập khẩu để phục vụ dự án thuộc ngành đặc biệt ưu đãi đầu tư được miễn thuế nhập khẩu trong thời hạn bao lâu?",
    "options": [
      "05 năm kể từ khi bắt đầu sản xuất",
      "02 năm kể từ ngày cấp giấy chứng nhận đầu tư",
      "10 năm kể từ ngày thông quan lô hàng đầu tiên",
      "Vĩnh viễn trong suốt vòng đời dự án"
    ],
    "answer": 0,
    "explain": "Mục 5.1 (trang 28): Nguyên liệu, vật tư, linh kiện trong nước chưa sản xuất được phục vụ dự án đặc biệt ưu đãi đầu tư được miễn thuế 05 năm kể từ khi sản xuất."
  },
  {
    "id": "C2_15",
    "chapter": 2,
    "level": 2,
    "topic": "Giảm thuế XK-NK khi tổn thất",
    "q": "Hàng hóa đang trong quá trình giám sát của cơ quan hải quan bị hư hỏng, mất mát toàn bộ (có chứng nhận giám định của cơ quan có thẩm quyền) thì xử lý thuế thế nào?",
    "options": [
      "Không phải nộp thuế (giảm 100%)",
      "Vẫn phải nộp 50% số thuế theo tờ khai ban đầu",
      "Chỉ được hoàn 30% số thuế đã kê khai",
      "Phải nộp đủ thuế rồi hạch toán vào chi phí bất thường"
    ],
    "answer": 0,
    "explain": "Mục 5.2: Mức giảm thuế tương ứng tỷ lệ tổn thất thực tế; nếu hư hỏng, mất mát toàn bộ trong quá trình giám sát hải quan có giám định thì không phải nộp thuế."
  },
  {
    "id": "C2_16",
    "chapter": 2,
    "level": 2,
    "topic": "Thời hạn nộp thuế XK-NK",
    "q": "Trường hợp người nộp thuế được tổ chức tín dụng bảo lãnh số tiền thuế phải nộp thì thời hạn bảo lãnh tối đa là bao nhiêu ngày?",
    "options": [
      "Tối đa 30 ngày kể từ ngày đăng ký tờ khai hải quan",
      "Tối đa 10 ngày kể từ ngày hàng cập cảng",
      "Tối đa 90 ngày kể từ ngày thông quan",
      "Chậm nhất vào ngày 20 của tháng tiếp theo"
    ],
    "answer": 0,
    "explain": "Mục 5.3 (trang 32): Được thông quan trước nếu có TCTD bảo lãnh tối đa 30 ngày kể từ ngày đăng ký tờ khai; hết hạn bảo lãnh chưa nộp thì tổ chức bảo lãnh phải nộp thay."
  },
  {
    "id": "C2_17",
    "chapter": 2,
    "level": 2,
    "topic": "Thời hạn nộp thuế cho doanh nghiệp ưu tiên",
    "q": "Doanh nghiệp được áp dụng chế độ ưu tiên hải quan có nghĩa vụ nộp thuế đối với các tờ khai đã thông quan trong tháng chậm nhất vào thời điểm nào?",
    "options": [
      "Ngày 10 của tháng kế tiếp",
      "Ngày cuối cùng của tháng phát sinh tờ khai",
      "Ngày 30 của quý kế tiếp",
      "Ngay trước khi giải phóng từng lô hàng"
    ],
    "answer": 0,
    "explain": "Người nộp thuế được áp dụng chế độ ưu tiên được nộp thuế cho các tờ khai trong tháng chậm nhất vào ngày 10 của tháng kế tiếp."
  },
  {
    "id": "C2_18",
    "chapter": 2,
    "level": 3,
    "topic": "Tính thuế xuất khẩu từ giá CIF",
    "q": "Doanh nghiệp xuất khẩu lô hàng 5.000 sản phẩm theo giá CIF là 12 USD/sp, chi phí vận tải và bảo hiểm (I + F) là 2 USD/sp, tỷ giá tính thuế 25.000 đồng/USD, thuế suất thuế XK 2%. Số thuế xuất khẩu phải nộp là:",
    "options": [
      "25.000.000 đồng",
      "30.000.000 đồng",
      "5.000.000 đồng",
      "35.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá tính thuế XK là giá FOB = CIF - (I + F) = 12 - 2 = 10 USD/sp. Thuế XK = 5.000 x 10 x 25.000 x 2% = 25.000.000 đồng."
  },
  {
    "id": "C2_19",
    "chapter": 2,
    "level": 3,
    "topic": "Tính thuế xuất khẩu từ giá FOB (nhiễu I+F)",
    "q": "Doanh nghiệp xuất khẩu 5.000 sản phẩm theo giá FOB là 10 USD/sp, biết thêm chi phí vận chuyển và bảo hiểm quốc tế I + F là 1 USD/sp, tỷ giá 24.500 đồng/USD, thuế suất thuế XK 2%. Số thuế xuất khẩu phải nộp là:",
    "options": [
      "24.500.000 đồng",
      "22.050.000 đồng",
      "26.950.000 đồng",
      "2.450.000 đồng"
    ],
    "answer": 0,
    "explain": "Đề bài đã cho sẵn giá FOB = 10 USD/sp nên KHÔNG trừ lại I+F nữa! Thuế XK = 5.000 x 10 x 24.500 x 2% = 24.500.000 đồng (đây là bẫy kinh điển của Bài tập 1 Chương 2)."
  },
  {
    "id": "C2_20",
    "chapter": 2,
    "level": 3,
    "topic": "Tính thuế nhập khẩu từ giá FOB",
    "q": "Công ty nhập khẩu lô hàng có giá FOB tại cảng xuất là 10.000 USD, phí vận chuyển và bảo hiểm quốc tế (I + F) là 1.000 USD, tỷ giá tính thuế 24.500 đồng/USD, thuế suất thuế NK 15%. Số thuế nhập khẩu phải nộp là:",
    "options": [
      "40.425.000 đồng",
      "36.750.000 đồng",
      "33.075.000 đồng",
      "44.100.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá tính thuế NK là giá CIF = FOB + I + F = 10.000 + 1.000 = 11.000 USD. Thuế NK = 11.000 x 24.500 x 15% = 40.425.000 đồng."
  },
  {
    "id": "C2_21",
    "chapter": 2,
    "level": 3,
    "topic": "Hoàn thuế đối với máy móc TNTX (ngoại lệ đi thuê)",
    "q": "Doanh nghiệp đã nộp thuế nhập khẩu đối với máy móc, thiết bị, phương tiện vận chuyển theo hình thức tạm nhập – tái xuất. Khi tái xuất đúng hạn, trường hợp nào KHÔNG được hoàn lại thuế nhập khẩu đã nộp?",
    "options": [
      "Trường hợp máy móc, thiết bị, phương tiện đó được doanh nghiệp đi thuê của nước ngoài",
      "Trường hợp doanh nghiệp tự sở hữu máy móc mang tạm nhập thi công dự án",
      "Trường hợp hàng nhập khẩu đã nộp thuế nhưng phải tái xuất trả chủ hàng nước ngoài",
      "Trường hợp đã nộp thuế nhiều hơn số lượng thực tế nhập khẩu"
    ],
    "answer": 0,
    "explain": "Mục 5.3 (trang 31) quy định rõ: Hoàn thuế đã nộp đối với máy móc, thiết bị, phương tiện tạm nhập – tái xuất, TRỪ trường hợp đi thuê."
  },
  {
    "id": "C2_22",
    "chapter": 2,
    "level": 3,
    "topic": "Hoàn thuế tái nhập / tái xuất",
    "q": "Doanh nghiệp đã nộp thuế xuất khẩu cho một lô hàng, nhưng sau đó đối tác nước ngoài trả lại hàng nên buộc phải tái nhập khẩu về Việt Nam. Nghĩa vụ thuế của doanh nghiệp được giải quyết thế nào?",
    "options": [
      "Được hoàn lại thuế xuất khẩu đã nộp và không phải nộp thuế nhập khẩu khi tái nhập",
      "Không được hoàn thuế xuất khẩu và phải nộp thêm thuế nhập khẩu",
      "Chỉ được hoàn 50% thuế xuất khẩu đã nộp",
      "Được miễn thuế nhập khẩu nhưng mất luôn thuế xuất khẩu đã nộp"
    ],
    "answer": 0,
    "explain": "Theo mục 5.3: Đã nộp thuế XK nhưng hàng phải tái nhập → được hoàn thuế XK và không phải nộp thuế NK (tương tự ngược lại: đã nộp thuế NK nhưng phải tái xuất → hoàn thuế NK, không nộp thuế XK)."
  },
  {
    "id": "C2_23",
    "chapter": 2,
    "level": 3,
    "topic": "Tính thuế NK theo thuế suất thông thường",
    "q": "Công ty M nhập khẩu lô hàng trị giá CIF 2 tỷ đồng từ một quốc gia chưa có thỏa thuận đối xử tối huệ quốc (MFN) và không có FTA với Việt Nam. Biết mặt hàng này có thuế suất ưu đãi là 20%. Thuế nhập khẩu phải nộp là bao nhiêu?",
    "options": [
      "600 triệu đồng",
      "400 triệu đồng",
      "300 triệu đồng",
      "200 triệu đồng"
    ],
    "answer": 0,
    "explain": "Hàng hóa nhập từ nước không có MFN/FTA áp dụng thuế suất thông thường = 150% x Thuế suất ưu đãi = 150% x 20% = 30%. Thuế NK = 2 tỷ x 30% = 600 triệu đồng."
  },
  {
    "id": "C2_24",
    "chapter": 2,
    "level": 3,
    "topic": "Người nộp thuế là tổ chức chuyển phát nhanh / đại lý",
    "q": "Trong trường hợp cá nhân đặt mua hàng từ nước ngoài gửi qua dịch vụ chuyển phát nhanh, chủ thể nào có thể thực hiện nghĩa vụ bảo lãnh và nộp thuế nhập khẩu thay cho người nộp thuế?",
    "options": [
      "Doanh nghiệp cung cấp dịch vụ bưu chính, dịch vụ chuyển phát nhanh hoặc đại lý làm thủ tục hải quan",
      "Sàn giao dịch bất động sản nơi cá nhân cư trú",
      "Người bán hàng ở nước ngoài không hiện diện tại Việt Nam",
      "Cơ quan thuế cơ sở nơi cá nhân đăng ký thường trú"
    ],
    "answer": 0,
    "explain": "Mục 1.4 nêu rõ người được ủy quyền, bảo lãnh và nộp thuế thay bao gồm đại lý làm thủ tục hải quan, doanh nghiệp cung cấp dịch vụ bưu chính, dịch vụ chuyển phát."
  },
  {
    "id": "C2_25",
    "chapter": 2,
    "level": 3,
    "topic": "Nguyên liệu NK sản xuất XK vs hàng nộp thuế rồi SXXK",
    "q": "Sự khác biệt giữa 'nhập khẩu nguyên liệu để gia công/SXXK theo đúng điều kiện miễn thuế' và 'đã nộp thuế NK cho hàng hóa rồi đưa vào SXXK và đã xuất khẩu sản phẩm' là gì?",
    "options": [
      "Trường hợp 1 được miễn thuế ngay khi nhập khẩu; trường hợp 2 đã nộp thuế khi nhập khẩu và được hoàn thuế khi đã xuất khẩu sản phẩm",
      "Cả hai trường hợp đều phải nộp thuế NK rồi hoàn lại sau 5 năm",
      "Trường hợp 2 không bao giờ được hoàn lại thuế NK đã nộp",
      "Trường hợp 1 chỉ áp dụng cho hàng hóa tiêu thụ nội địa"
    ],
    "answer": 0,
    "explain": "Mục 5.1 quy định miễn thuế đối với nguyên liệu, vật tư NK để gia công, sản xuất hàng XK; còn mục 5.3 quy định hoàn thuế nếu đã nộp thuế NK cho hàng hóa dùng vào SXKD nhưng thực tế đã đưa vào SX hàng XK và đã xuất khẩu sản phẩm."
  },
  {
    "id": "C2_26",
    "chapter": 2,
    "level": 4,
    "topic": "Tính thuế hỗn hợp kết hợp quy đổi tỷ giá",
    "q": "Giả sử một doanh nghiệp nhập khẩu 10 xe ô tô chở người 9 chỗ đã qua sử dụng thuộc diện chịu thuế hỗn hợp: giá CIF là 15.000 USD/chiếc, thuế suất tỷ lệ % là 70%, cộng thêm mức thuế tuyệt đối 10.000 USD/chiếc, tỷ giá tính thuế 25.000 đồng/USD. Tổng số thuế nhập khẩu phải nộp là:",
    "options": [
      "5.125.000.000 đồng",
      "2.625.000.000 đồng",
      "2.500.000.000 đồng",
      "4.250.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Thuế tỷ lệ % cho 1 xe = 15.000 x 70% = 10.500 USD. Thuế tuyệt đối cho 1 xe = 10.000 USD. Tổng thuế 1 xe = 20.500 USD. Cho 10 xe = 205.000 USD x 25.000 = 5.125.000.000 đồng."
  },
  {
    "id": "C2_27",
    "chapter": 2,
    "level": 4,
    "topic": "Tính giảm thuế theo tỷ lệ tổn thất khi giám sát HQ",
    "q": "Công ty K nhập khẩu 1.000 tấn nguyên liệu với giá CIF 500 USD/tấn, tỷ giá 25.000 đ/USD, thuế suất NK 10%. Khi hàng đang nằm trong khu vực giám sát hải quan tại cảng, sự cố cháy kho xảy ra làm tổn thất 35% giá trị lô hàng (đã được cơ quan giám định thẩm quyền chứng nhận). Số thuế nhập khẩu Công ty K thực tế phải nộp sau khi xét giảm là:",
    "options": [
      "812.500.000 đồng",
      "1.250.000.000 đồng",
      "437.500.000 đồng",
      "0 đồng"
    ],
    "answer": 0,
    "explain": "Thuế NK ban đầu = 1.000 x 500 x 25.000 x 10% = 1.250.000.000đ. Tổn thất 35% nên được giảm 35% tiền thuế (= 437.500.000đ). Thuế còn phải nộp = 1.250.000.000 x 65% = 812.500.000 đồng."
  },
  {
    "id": "C2_28",
    "chapter": 2,
    "level": 4,
    "topic": "Tình huống khu chế xuất & chuyển mục đích sử dụng",
    "q": "Công ty A (nội địa) nhập khẩu linh kiện được miễn thuế để sản xuất hàng xuất khẩu. Tuy nhiên, do đơn hàng hủy, Công ty A bán toàn bộ linh kiện đó cho Công ty B (một doanh nghiệp nội địa khác) để sản xuất hàng bán trong nước. Nghĩa vụ thuế NK phát sinh ra sao?",
    "options": [
      "Công ty A trở thành người nộp thuế và phải kê khai, nộp đủ thuế NK vì đã chuyển từ đối tượng miễn thuế sang chịu thuế",
      "Không phải nộp thuế NK vì tại thời điểm nhập khẩu đã được miễn thuế hợp pháp",
      "Công ty B nộp thuế xuất khẩu thay cho Công ty A",
      "Chỉ nộp 50% thuế NK do bán lại trong nội địa"
    ],
    "answer": 0,
    "explain": "Theo mục 1.4: Người có hàng hóa XK, NK thuộc đối tượng không chịu thuế, miễn thuế nhưng sau đó có sự thay đổi mục đích và chuyển sang đối tượng chịu thuế phải kê khai, nộp thuế NK theo quy định."
  },
  {
    "id": "C2_29",
    "chapter": 2,
    "level": 4,
    "topic": "Chuỗi giao dịch qua khu phi thuế quan",
    "q": "Xét 3 giao dịch sau về mặt hàng máy móc công nghiệp: (1) Công ty Nhật bán cho Doanh nghiệp chế xuất (DNCX) A đặt trong Khu chế xuất; (2) DNCX A bán lại cho DNCX B ở khu chế xuất khác; (3) DNCX B bán thanh lý vào Công ty C ở thị trường nội địa Việt Nam. Những giao dịch nào thuộc diện chịu thuế nhập khẩu?",
    "options": [
      "Chỉ giao dịch (3)",
      "Cả (1) và (3)",
      "Chỉ giao dịch (1)",
      "Cả (1), (2) và (3)"
    ],
    "answer": 0,
    "explain": "Giao dịch (1) nước ngoài -> khu PTQ và (2) giữa hai khu PTQ thuộc diện KHÔNG chịu thuế XK/NK. Chỉ giao dịch (3) đưa hàng từ khu PTQ vào thị trường trong nước mới chịu thuế NK."
  },
  {
    "id": "C2_30",
    "chapter": 2,
    "level": 4,
    "topic": "Tích hợp trị giá hải quan khi hóa đơn ghi giá xuất xưởng (EXW) hoặc có tách I, F",
    "q": "Công ty Z nhập khẩu 2.000 sản phẩm theo hợp đồng giá CIF 15 USD/sp, trong đó phí bảo hiểm (I) và cước vận tải quốc tế (F) là 2 USD/sp. Chi phí vận chuyển từ cảng nhập đầu tiên về kho của Công ty Z là 10.000.000 đồng. Tỷ giá tính thuế 25.000 đ/USD, thuế suất NK 20%. Số thuế NK phải nộp là:",
    "options": [
      "150.000.000 đồng",
      "130.000.000 đồng",
      "152.000.000 đồng",
      "132.000.000 đồng"
    ],
    "answer": 0,
    "explain": "Giá tính thuế NK là giá thực tế phải trả tính đến CỬA KHẨU NHẬP ĐẦU TIÊN (tức là giá CIF = 15 USD/sp, đã gồm I và F quốc tế; KHÔNG trừ I+F và KHÔNG cộng chi phí vận chuyển nội địa sau cảng nhập). Thuế NK = 2.000 x 15 x 25.000 x 20% = 150.000.000 đồng."
  },
  {
    "id": "C2_31",
    "chapter": 2,
    "level": 1,
    "topic": "Chức năng ngắn hạn của thuế xuất nhập khẩu",
    "q": "Trong ngắn hạn, thuế xuất khẩu và thuế nhập khẩu đóng vai trò gì đối với nền kinh tế (mục 1.2)?",
    "options": [
      "Là công cụ tham gia điều hành xuất nhập khẩu, điều chỉnh cung cầu trong-ngoài nước và can thiệp thị trường vì mục tiêu kinh tế vĩ mô",
      "Chỉ nhằm xóa bỏ hoàn toàn hoạt động nhập khẩu nguyên liệu",
      "Thay thế hoàn toàn chức năng của thuế thu nhập doanh nghiệp",
      "Cố định mức thuế suất bằng 0% cho tất cả hàng hóa tiêu dùng"
    ],
    "answer": 0,
    "explain": "Trang 4 Chương 2: Ngoài chức năng trung/dài hạn (bảo hộ sản xuất trong nước & tạo thu NSNN), trong ngắn hạn thuế XNK điều chỉnh cung cầu, điều tiết NK và can thiệp thị trường vĩ mô."
  },
  {
    "id": "C2_32",
    "chapter": 2,
    "level": 1,
    "topic": "Đặc điểm nhận diện Khu phi thuế quan",
    "q": "Theo quy định tại mục 1.3 Chương 2, đặc điểm vật lý và pháp lý bắt buộc của 'khu phi thuế quan' là gì?",
    "options": [
      "Nằm trong lãnh thổ Việt Nam, có ranh giới địa lý xác định, ngăn cách với bên ngoài bằng hàng rào cứng và bảo đảm kiểm tra giám sát của cơ quan hải quan",
      "Nằm ngoài lãnh thổ Việt Nam và không chịu sự kiểm soát của cơ quan hải quan Việt Nam",
      "Là bất kỳ cửa hàng miễn thuế nào đặt trong trung tâm thương mại nội địa",
      "Không cần hàng rào cứng ngăn cách với khu dân cư bên ngoài"
    ],
    "answer": 0,
    "explain": "Trang 7 Chương 2: Khu phi thuế quan là khu vực kinh tế nằm trong lãnh thổ VN, có ranh giới địa lý xác định, ngăn cách với bên ngoài bằng hàng rào cứng để cơ quan hải quan kiểm tra, giám sát."
  },
  {
    "id": "C2_33",
    "chapter": 2,
    "level": 1,
    "topic": "Công thức tính thuế XNK theo tỷ lệ % và tuyệt đối",
    "q": "Theo mục 2 Chương 2, số tiền thuế XNK phải nộp trong trường hợp áp dụng thuế suất tỷ lệ phần trăm được tính như thế nào?",
    "options": [
      "Số lượng đơn vị từng mặt hàng thực tế XK, NK ghi trên Tờ khai hải quan × Trị giá tính thuế trên một đơn vị × Thuế suất từng mặt hàng",
      "Số lượng hàng hóa × Mức thuế tuyệt đối quy định trên một đơn vị",
      "Giá bán lẻ trong nước đã có thuế GTGT × Thuế suất ưu đãi",
      "Trị giá hợp đồng ngoại thương trừ (-) phí bốc xếp tại cảng nội địa"
    ],
    "answer": 0,
    "explain": "Trang 12 Chương 2: Thuế XNK (tỷ lệ %) = Số lượng thực tế XK/NK ghi trong Tờ khai hải quan × Trị giá tính thuế/đơn vị × Thuế suất (%)."
  },
  {
    "id": "C2_34",
    "chapter": 2,
    "level": 1,
    "topic": "Tên gọi 6 phương pháp xác định trị giá tính thuế nhập khẩu",
    "q": "Phương pháp nào sau đây KHÔNG nằm trong 6 phương pháp tuần tự xác định trị giá tính thuế đối với hàng hóa nhập khẩu?",
    "options": [
      "Phương pháp giá bán lẻ niêm yết tại siêu thị nội địa",
      "Phương pháp trị giá giao dịch và trị giá giao dịch của hàng hóa giống hệt, tương tự",
      "Phương pháp trị giá khấu trừ và phương pháp trị giá tính toán",
      "Phương pháp trị giá suy luận"
    ],
    "answer": 0,
    "explain": "Trang 19 Chương 2 nêu đủ 6 phương pháp tuần tự: (1) Trị giá giao dịch; (2) Hàng giống hệt; (3) Hàng tương tự; (4) Trị giá khấu trừ; (5) Trị giá tính toán; (6) Suy luận."
  },
  {
    "id": "C2_35",
    "chapter": 2,
    "level": 1,
    "topic": "Công thức quy đổi FOB và CIF",
    "q": "Trong tính thuế xuất nhập khẩu (với I là phí bảo hiểm, F là cước vận tải quốc tế), mối quan hệ đúng giữa giá FOB và giá CIF là gì?",
    "options": [
      "CIF = FOB + I + F (và FOB = CIF - I - F)",
      "FOB = CIF + I + F",
      "CIF = FOB - I - F",
      "CIF luôn bằng 150% giá FOB"
    ],
    "answer": 0,
    "explain": "Trang 15 & 21 Chương 2: Giá CIF đã bao gồm bảo hiểm (I) và vận tải (F), nên CIF = FOB + I + F và FOB = CIF - I - F."
  },
  {
    "id": "C2_36",
    "chapter": 2,
    "level": 1,
    "topic": "Phân biệt 3 loại thuế suất nhập khẩu cơ bản",
    "q": "Thuế suất ưu đãi đặc biệt đối với hàng hóa nhập khẩu được áp dụng khi nào?",
    "options": [
      "Khi hàng hóa nhập khẩu từ nước, nhóm nước có thỏa thuận ưu đãi đặc biệt về thuế nhập khẩu trong quan hệ thương mại với Việt Nam (FTA)",
      "Khi hàng hóa nhập khẩu từ nước chưa có bất kỳ thỏa thuận thương mại nào với Việt Nam",
      "Khi doanh nghiệp nhập khẩu tự nguyện nộp cao hơn thuế suất ưu đãi",
      "Chỉ áp dụng cho hàng hóa xuất khẩu qua đường hàng không"
    ],
    "answer": 0,
    "explain": "Mục 4 Chương 2 phân biệt 3 loại thuế suất NK: Ưu đãi (MFN), Ưu đãi đặc biệt (theo các hiệp định FTA/thỏa thuận đặc biệt), và Thông thường (= 150% ưu đãi)."
  },
  {
    "id": "C2_37",
    "chapter": 2,
    "level": 1,
    "topic": "Miễn thuế hàng phi thương mại, hội chợ triển lãm",
    "q": "Trường hợp nào sau đây được MIỄN thuế xuất khẩu, thuế nhập khẩu theo mục 5.1 Chương 2?",
    "options": [
      "Hàng hóa không nhằm mục đích thương mại (hàng mẫu, ấn phẩm quảng cáo số lượng nhỏ) và hàng tạm nhập/tạm xuất dự hội chợ, triển lãm, bảo hành",
      "Hàng tiêu dùng xa xỉ nhập khẩu về bán lẻ trong siêu thị",
      "Ô tô du lịch dưới 9 chỗ nhập khẩu kinh doanh thương mại",
      "Nguyên liệu nhập khẩu để sản xuất hàng tiêu thụ hoàn toàn trong nước"
    ],
    "answer": 0,
    "explain": "Trang 26 Chương 2: Miễn thuế cho nguyên liệu gia công/SXXK, hàng kinh doanh TNTX có bảo lãnh/đặt cọc, hàng tạm nhập/xuất hội chợ-triển lãm-bảo hành-thử nghiệm, và hàng không nhằm mục đích thương mại (hàng mẫu, ấn phẩm quảng cáo số lượng nhỏ)."
  },
  {
    "id": "C2_38",
    "chapter": 2,
    "level": 1,
    "topic": "Miễn thuế ngoại giao, hành lý, quà biếu tặng",
    "q": "Nhóm hàng hóa phi mậu dịch nào sau đây thuộc diện được MIỄN thuế nhập khẩu trong định mức quy định?",
    "options": [
      "Hàng của tổ chức/cá nhân nước ngoài hưởng miễn trừ ngoại giao; hành lý miễn thuế của người XNC; tài sản di chuyển, quà biếu, quà tặng trong định mức",
      "Hàng hóa nhập lậu bị tịch thu bán đấu giá",
      "Quà biếu tặng vượt gấp 10 lần định mức miễn thuế",
      "Hàng hóa doanh nghiệp mua về làm quà khuyến mại bán kèm sản phẩm"
    ],
    "answer": 0,
    "explain": "Trang 27 Chương 2 liệt kê nhóm miễn thuế ngoại giao, phi mậu dịch, nhân đạo: hàng ưu đãi miễn trừ ngoại giao, hành lý miễn thuế, hàng bán tại cửa hàng miễn thuế, tài sản di chuyển, quà biếu tặng và mua bán cư dân biên giới trong định mức."
  },
  {
    "id": "C2_39",
    "chapter": 2,
    "level": 1,
    "topic": "Miễn thuế máy móc tạo TSCĐ dự án ưu đãi & nông nghiệp",
    "q": "Máy móc, thiết bị, phương tiện vận tải chuyên dùng để tạo tài sản cố định của dự án đầu tư ưu đãi được miễn thuế nhập khẩu với điều kiện quan trọng nào?",
    "options": [
      "Thuộc loại trong nước chưa sản xuất được",
      "Phải là máy móc đã qua sử dụng trên 10 năm",
      "Phải do doanh nghiệp nhà nước trực tiếp nhập khẩu",
      "Chỉ miễn thuế nếu giá trị dưới 100 triệu đồng"
    ],
    "answer": 0,
    "explain": "Trang 28 Chương 2: Hàng tạo TSCĐ của dự án đầu tư ưu đãi (máy móc, thiết bị, phương tiện chuyên dùng, vật tư XD) và giống cây trồng/vật nuôi/phân bón/thuốc BVTV được miễn thuế khi thuộc loại trong nước chưa sản xuất được."
  },
  {
    "id": "C2_40",
    "chapter": 2,
    "level": 1,
    "topic": "Thời hạn nộp thuế xuất nhập khẩu thông thường",
    "q": "Theo quy định chung tại mục 5.3 (trang 32 Chương 2), hàng hóa xuất khẩu, nhập khẩu thuộc đối tượng chịu thuế (không có bảo lãnh và không thuộc chế độ ưu tiên) phải nộp thuế vào thời điểm nào?",
    "options": [
      "Trước khi thông quan hoặc giải phóng hàng hóa theo quy định của Luật Hải quan",
      "Sau khi bán hết hàng hóa ra thị trường nội địa",
      "Vào ngày 30 tháng 12 cuối năm dương lịch",
      "Trong vòng 90 ngày kể từ ngày hàng về đến kho doanh nghiệp"
    ],
    "answer": 0,
    "explain": "Trang 32 Chương 2: Hàng hóa XK, NK thuộc đối tượng chịu thuế phải nộp thuế trước khi thông quan hoặc giải phóng hàng hóa (trừ trường hợp có TCTD bảo lãnh tối đa 30 ngày hoặc DN ưu tiên nộp ngày 10 tháng sau)."
  }
]);
})(window);
