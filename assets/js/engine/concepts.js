(function (global) {
  "use strict";

  const TAX_APP = global.TAX_APP;

  // Cross-chapter Vietnamese tax concept patterns for Concept Graph linking
  const CONCEPT_RULES = [
    { tag: "lịch sử & bản chất thuế", re: /lịch sử|phong kiến|thuế thân|thuế điền|1975|1990|đặc tính|đặc điểm|tính chất|khái niệm|không tương thích|trực thu|gián thu|chức năng|vai trò|cơ sở thuế|thẩm quyền|yếu tố của một luật|bản chất/i },
    { tag: "quản lý & xử phạt thuế", re: /cục thuế|quản lý thuế|hóa đơn điện tử|chứng từ điện tử|quyền của người nộp|nguyên tắc quản lý|quản lý rủi ro|giao dịch độc lập|thuế tối thiểu|cưỡng chế|trốn thuế|thời hạn nộp|doanh nghiệp ưu tiên|chuyển phát nhanh|tạm hoãn xuất cảnh|kê khai/i },
    { tag: "khu phi thuế quan", re: /khu phi thuế quan|doanh nghiệp chế xuất|dncx|khu chế xuất/i },
    { tag: "ngưỡng 5 triệu không tiền mặt", re: /5 triệu|5\.000\.000|không dùng tiền mặt|chuyển khoản|tiền mặt/i },
    { tag: "ngưỡng 1 tỷ đồng", re: /1 tỷ|01 tỷ/i },
    { tag: "ngưỡng 100 triệu đồng", re: /100 triệu|100\.000\.000/i },
    { tag: "giá FOB / CIF", re: /\bfob\b|\bcif\b|cửa khẩu/i },
    { tag: "khấu trừ & hoàn thuế", re: /khấu trừ|hoàn thuế|300 triệu/i },
    { tag: "miễn giảm & không chịu thuế", re: /không chịu thuế|miễn thuế|giảm thuế|thiên tai|hỏa hoạn|tổn thất|bệnh hiểm nghèo/i },
    { tag: "chuyển lỗ 5 năm", re: /chuyển lỗ|kết chuyển lỗ|lỗ lũy kế/i },
    { tag: "giảm trừ gia cảnh & phụ thuộc", re: /giảm trừ|15,5|15\.500|6,2|6\.200|phụ thuộc|y tế|giáo dục/i },
    { tag: "biểu thuế lũy tiến", re: /lũy tiến|5 bậc|từng phần/i },
    { tag: "xe ô tô & vận tải", re: /ô tô|1,6 tỷ|24 chỗ|15 chỗ|mô tô/i },
    { tag: "xuất khẩu & tái nhập/tái xuất", re: /xuất khẩu|tái nhập|tái xuất|tạm nhập/i },
    { tag: "TMĐT & nền tảng số", re: /thương mại điện tử|nền tảng số|tài sản số|vàng miếng/i },
    { tag: "hàng hóa & dịch vụ TTĐB đặc thù", re: /điều hòa|nước giải khát|rượu|bia|thuốc lá|dịch vụ chịu thuế|chịu ttđb|người nộp thuế ttđb/i },
    { tag: "giá tính thuế & thời điểm", re: /giá tính thuế|thời điểm xác định|thời điểm ghi nhận|thời điểm tính|trả góp|trả chậm|khuyến mại|biếu tặng|nội bộ|gia công|đã bao gồm thuế|hợp tác kinh doanh|tỷ lệ %/i },
    { tag: "chi phí được trừ & khấu hao", re: /không được trừ|được trừ|khấu hao|tscđ|khoa học và công nghệ|kh&cn|dự phòng|tiền lương|tiền thưởng|phúc lợi/i },
    { tag: "thu nhập chịu thuế & tính thuế", re: /thu nhập chịu thuế|thu nhập tính thuế|thu nhập khác|trúng thưởng|vé số|lợi tức|chủ dntn|dầu khí|tài nguyên quý/i },
    { tag: "chuyển nhượng BĐS & vốn", re: /chuyển nhượng|đầu tư vốn|chứng khoán|vốn góp|đồng sở hữu|cá nhân cư trú|cơ sở thường trú/i },
    { tag: "phương pháp tính & thuế suất", re: /phương pháp tính|thuế suất|3 loại thuế suất|mức thuế|phân bón/i }
  ];

  const _tagCache = {};

  function getQuestionConcepts(q) {
    if (_tagCache[q.id]) return _tagCache[q.id];
    const hay = `${q.topic} ${q.q}`;
    const tags = [];
    for (const rule of CONCEPT_RULES) {
      if (rule.re.test(hay)) tags.push(rule.tag);
    }
    if (!tags.length) tags.push(`ch${q.chapter}_core`);
    _tagCache[q.id] = tags;
    return tags;
  }

  function updateConceptWeakness(q, isCorrect) {
    const { STATE } = TAX_APP.Storage;
    const tags = getQuestionConcepts(q);
    tags.forEach(tag => {
      const cur = STATE.conceptWeakness[tag] || 0;
      if (isCorrect) {
        const next = Math.max(0, +(cur * 0.62 - 0.15).toFixed(2));
        if (next === 0) delete STATE.conceptWeakness[tag];
        else STATE.conceptWeakness[tag] = next;
      } else {
        STATE.conceptWeakness[tag] = Math.min(5, +(cur + 1.2).toFixed(2));
      }
    });
  }

  function getTopWeakConcept(q) {
    const { STATE } = TAX_APP.Storage;
    const tags = getQuestionConcepts(q);
    let bestTag = null;
    let bestScore = 0;
    for (const tag of tags) {
      const w = STATE.conceptWeakness[tag] || 0;
      if (w > bestScore) {
        bestScore = w;
        bestTag = tag;
      }
    }
    return { tag: bestTag, weight: bestScore };
  }

  TAX_APP.Concepts = {
    getQuestionConcepts,
    updateConceptWeakness,
    getTopWeakConcept
  };
})(window);
