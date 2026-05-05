import mbbData from '../data/mbb_data.json';

// Helper to shuffle array for randomness
function shuffleArray(array: any[]) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export const getChatbotResponse = (query: string, _currentPrice: number, score: number, _activeTab: string): string => {
  const lowerQuery = query.toLowerCase();

  // 1. Phân tích Intent (Ý định)
  const isAskingAboutRisk = lowerQuery.includes('rủi ro') || lowerQuery.includes('xấu') || lowerQuery.includes('sập') || lowerQuery.includes('nguy') || lowerQuery.includes('giảm');
  const isAskingAboutGrowth = lowerQuery.includes('tăng trưởng') || lowerQuery.includes('tiềm năng') || lowerQuery.includes('lợi thế') || lowerQuery.includes('vì sao tăng');
  const isAskingAboutValuation = lowerQuery.includes('định giá') || lowerQuery.includes('đắt') || lowerQuery.includes('rẻ') || lowerQuery.includes('p/e') || lowerQuery.includes('p/b');
  const isAskingToInvest = lowerQuery.includes('mua') || lowerQuery.includes('đầu tư') || lowerQuery.includes('có nên') || lowerQuery.includes('khuyên');
  
  // 2. Fallback cho câu hỏi quá ngắn hoặc mơ hồ
  if (lowerQuery.length < 5 || (!isAskingAboutRisk && !isAskingAboutGrowth && !isAskingAboutValuation && !isAskingToInvest)) {
    return "Câu hỏi của bạn khá rộng. Bạn đang quan tâm đến khía cạnh **định giá**, **rủi ro tiềm ẩn** hay **động lực tăng trưởng** của MBB để tôi phân tích sâu hơn?";
  }

  let analysis = "";
  let conclusion = "";

  // 3. Generative Logic dựa trên Intent
  if (isAskingAboutRisk) {
    const negativeInsights = mbbData.insights.filter(i => i.impact === 'negative');
    const riskTopics = shuffleArray([...mbbData.risks]).slice(0, 2);
    
    analysis = `Phân tích dữ liệu cho thấy MBB đang đối mặt với các rủi ro đáng chú ý, đặc biệt là: ${negativeInsights[0]?.title.toLowerCase()} và ${riskTopics[0].toLowerCase()}. ${negativeInsights[0]?.details?.explanation || ''}`;
    conclusion = "Cần theo dõi sát diễn biến pháp lý của nhóm BĐS trước khi giải ngân tỷ trọng lớn.";
  } 
  else if (isAskingAboutValuation) {
    analysis = `MBB hiện đang giao dịch với mức P/B cực kỳ hấp dẫn là 1.1x, trong khi ROE luôn duy trì trên 20%. So với trung bình ngành, đây là mức định giá chưa phản ánh đúng năng lực sinh lời của ngân hàng.`;
    conclusion = "Đang bị định giá thấp hơn giá trị thực, biên an toàn cao.";
  }
  else if (isAskingAboutGrowth) {
    const advantages = shuffleArray([...mbbData.competitive_advantages]).slice(0, 2);
    analysis = `Sức mạnh của MBB đến từ ${advantages[0].title} giúp ${advantages[0].effect.toLowerCase()}. Bên cạnh đó, ${advantages[1].title} tạo ra một rào cản cạnh tranh rất lớn. Hệ thống ghi nhận mức điểm Growth là ${mbbData.scoring.breakdown.growth}/25.`;
    conclusion = "Tăng trưởng cốt lõi cực kỳ bền vững và có chiều sâu.";
  }
  else if (isAskingToInvest) {
    analysis = `Với hệ thống AI chấm điểm đạt ${score}/100, MBB hội tụ đủ 2 yếu tố vàng: Lợi thế cạnh tranh mạnh (CASA dẫn đầu) và Định giá rẻ (P/B 1.1x). Tuy nhiên, bạn cũng cần cân nhắc đến rủi ro từ nhóm khách hàng BĐS.`;
    conclusion = "Rất phù hợp đầu tư trung/dài hạn để đón sóng phục hồi tín dụng.";
  }

  // Kết hợp thành phản hồi cuối cùng
  return `${analysis}\n\n**Kết luận:** ${conclusion}`;
};
