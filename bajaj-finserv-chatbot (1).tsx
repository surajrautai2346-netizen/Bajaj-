import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, FileText, TrendingUp, Building2, Download } from 'lucide-react';

// Sample questions to help users get started
const sampleQuestions = [
  "What is Gross NPAs for Bajaj Finance?",
  "What was Bajaj Finserv's consolidated revenue growth in Q1 FY26?",
  "How did BAGIC's combined ratio perform this quarter?",
  "What is BALIC's new business margin (NBM) for Q1 FY26?",
  "What were the key highlights for Bajaj Housing Finance?",
  "How is the Allianz exit progressing?",
  "What is the outlook for the insurance business?"
];

// Comprehensive knowledge base with exact figures from documents
const knowledgeBase = {
  // Bajaj Finance NPAs and Asset Quality
  "gross npa bajaj finance": "GNPAs for BFL for the latest quarter are 1.03% up from 0.86% in Q1 FY25 (previous year same quarter). GNPA continues to be amongst the lowest in the industry.",
  "net npa bajaj finance": "NNPAs for BFL are 0.50% in Q1 FY26 up from 0.38% in Q1 FY25. NNPA also remains amongst the lowest in the industry.",
  "bajaj finance asset quality": "GNPA at 1.03% and NNPA at 0.50% as of June 30, 2025. Net loan losses and provisions for Q1 FY26 were ₹2,120 crores, up 26% from Q1 FY25. Annualized loan loss to average AUF was 2.02%.",
  
  // Bajaj Housing Finance NPAs
  "bajaj housing finance npa": "BHFL GNPA at 0.30% vs 0.28% in Q1 FY25. NNPA at 0.13% vs 0.11% in Q1 FY25. Asset quality remained healthy with annualized credit cost of 0.16%.",
  
  // Financial Performance
  "consolidated revenue": "Consolidated total income grew 13% to ₹35,451 crores vs ₹31,480 crores in Q1 FY25",
  "consolidated profit": "Consolidated PAT grew 30% to ₹2,789 crores vs ₹2,138 crores in Q1 FY25 - highest ever quarterly PAT for Bajaj Finserv",
  "profit growth": "Consolidated PAT grew 30% to ₹2,789 crores vs ₹2,138 crores in Q1 FY25 - highest ever quarterly PAT for Bajaj Finserv",
  
  // BAGIC Performance
  "bagic gwp": "BAGIC GWP grew 9% to ₹5,202 crores vs ₹4,761 crores in Q1 FY25. Excluding crop & govt health and 1/n impact: 15% growth vs industry growth of 14%",
  "bagic combined ratio": "Combined ratio at 103.6% vs 103.7% in Q1 FY25. Excluding 1/n impact: 102.5% which is 1.2% lower than Q1 FY25",
  "bagic pat": "BAGIC PAT grew 15% to ₹660 crores vs ₹576 crores in Q1 FY25, driven by better investment performance with realized gains of ₹452 crores",
  "bagic roe": "BAGIC ROE at 21.4% (annualized). Excluding fair value changes and at 200% solvency, ROE estimated at over 25%",
  "bagic solvency": "BAGIC solvency ratio at 334% vs regulatory requirement of 150% - amongst highest in industry",
  "bagic underwriting": "Underwriting loss of ₹116 crores in Q1 FY26 vs underwriting profit of ₹16 crores in Q1 FY25, impacted by higher acquisition costs",
  
  // BALIC Performance  
  "balic gwp": "BALIC GWP grew 9% to ₹5,479 crores vs ₹5,018 crores in Q1 FY25",
  "balic vnb": "Value of New Business grew 39% to ₹145 crores vs ₹104 crores in Q1 FY25 despite flattish RWRP growth",
  "balic nbm": "New Business Margin expanded by 4.2% to 11.1% in Q1 FY26 vs 6.9% in Q1 FY25",
  "balic pat": "BALIC PAT grew 76% to ₹171 crores vs ₹97 crores in Q1 FY25, largely due to higher investment income",
  "balic rwrp": "Retail weighted received premium at ₹1,255 crores vs ₹1,294 crores (down 3%)",
  "balic protection": "Retail protection grew 53% to ₹110 crores with 9% contribution to overall RWRP vs 6% in Q1 FY25",
  "balic solvency": "BALIC solvency at 343% vs regulatory requirement of 150%",
  "balic renewal": "Renewal premium growth at healthy 28% to ₹3,162 crores vs ₹2,477 crores in Q1 FY25",
  "balic aum": "BALIC AUM at ₹1,31,052 crores vs ₹1,16,966 crores in Q1 FY25 (12% growth)",
  
  // Bajaj Finance Detailed
  "bajaj finance aum": "BFL AUM grew 25% to ₹4,41,450 crores vs ₹3,54,192 crores in Q1 FY25",
  "bajaj finance pat": "BFL PAT grew 22% to ₹4,765 crores vs ₹3,912 crores in Q1 FY25",
  "bajaj finance loans": "Booked 1.35 crore new loans vs 1.10 crore in Q1 FY25 (23% growth). Added 0.47 crore new customers",
  "bajaj finance roe": "BFL ROE at 19.01% vs 19.86% in Q1 FY25 (annualized)",
  "bajaj finance roa": "BFL ROA at 4.54% vs 4.63% in Q1 FY25 (annualized)",
  "bajaj finance nii": "Net interest income grew 22% to ₹10,227 crores vs ₹8,365 crores in Q1 FY25",
  "bajaj finance opex": "Opex as % of net total income improved to 32.7% vs 33.3% in Q1 FY25",
  "bajaj finance capital": "Capital adequacy ratio at 21.96%, Tier-1 capital at 21.19%",
  
  // Bajaj Housing Finance Detailed
  "bajaj housing finance aum": "BHFL AUM grew 24% to ₹1,20,420 crores vs ₹97,071 crores in Q1 FY25",
  "bajaj housing finance pat": "BHFL PAT grew 21% to ₹583 crores vs ₹483 crores in Q1 FY25",
  "bajaj housing finance roe": "BHFL ROE at 11.6% vs 14.3% in Q1 FY25 (annualized)",
  "bajaj housing finance roa": "BHFL ROA at 2.3% vs 2.3% in Q1 FY25 (annualized)",
  "bajaj housing finance disbursements": "Disbursements at ₹14,651 crores vs ₹12,004 crores in Q1 FY25 (22% growth)",
  "bajaj housing finance nii": "Net total income grew 25% to ₹1,012 crores vs ₹810 crores in Q1 FY25",
  
  // Allianz Exit
  "allianz exit": "Approvals received from Competition Commission of India and IRDAI for 26% stake acquisition in BAGIC and BALIC. Name change approval pending. Initial tranche of minimum 6.1% to be completed within 6 months of IRDAI approval. Outer timeline for entire 26% by October 16, 2026.",
  
  // Emerging Businesses
  "bajaj finserv health": "Revenue grew 17% to ₹243 crores vs ₹207 crores in Q1 FY25. Processed 5.8 million health transactions vs 2.05 million. Network includes 1,30,000+ doctors, 15,500+ hospitals",
  "bajaj markets": "Revenue at ₹92 crores vs ₹135 crores due to scheduled digital journey changes. 100 unique partners across lending, cards, insurance, investments",
  "bajaj amc": "AUM at ₹25,011 crores (107% YoY growth, 23% QoQ growth). Non-group share at 83% of total AUM. Fastest to cross ₹25,000 crores in less than 2 years",
  "bajaj broking": "Revenue at ₹121 crores (19% growth), PAT at ₹41 crores (37% growth), AUM at ₹6,098 crores (39% growth)",
  
  // Strategy & Outlook
  "balic 2.0": "BALIC 2.0 strategy focuses on sustainable profitable growth with product structure changes and cost rationalization. Outcomes in Q1 as expected with VNB and NBM growth on planned trajectory",
  "motor tp outlook": "Motor TP - no price hike for past 3-4 years. Industry expecting some action on price hikes. Company believes some details should emerge in some time",
  "crop business outlook": "Competitive intensity in crop business with prices at levels company not comfortable with. Will return when pricing becomes comfortable as seen in cycles",
  "insurance outlook": "Both insurance companies financially among most solvent in industry. BALIC solvency 343%, BAGIC 334%. Well poised to weather external adversity",
  
  // Specific Metrics
  "customer franchise": "BFL overall customer franchise of 10.65 crores vs 8.81 crores in Q1 FY25 (21% growth). Cross-sell franchise at 6.78 crores (63.6% of total)",
  "deposits": "BFL deposit book at ₹72,109 crores vs ₹62,774 crores in Q1 FY25 (15% growth). Deposits contribution to borrowing at 19%",
  "solvency ratios": "BAGIC solvency at 334%, BALIC at 343% - both amongst highest in industry vs regulatory requirement of 150%"
};

// Function to find the best matching response
const findBestMatch = (question) => {
  const lowerQuestion = question.toLowerCase();
  
  // Direct exact matches first
  for (const [key, value] of Object.entries(knowledgeBase)) {
    const keywords = key.split(' ');
    const matchCount = keywords.filter(keyword => lowerQuestion.includes(keyword)).length;
    if (matchCount === keywords.length) {
      return value;
    }
  }
  
  // Partial matches with scoring
  let bestMatch = null;
  let bestScore = 0;
  
  for (const [key, value] of Object.entries(knowledgeBase)) {
    const keywords = key.split(' ');
    const matchCount = keywords.filter(keyword => lowerQuestion.includes(keyword)).length;
    const score = matchCount / keywords.length;
    
    if (score > bestScore && score >= 0.5) {
      bestScore = score;
      bestMatch = value;
    }
  }
  
  if (bestMatch) return bestMatch;
  
  // Fallback broader matching
  if (lowerQuestion.includes('npa') || lowerQuestion.includes('asset quality')) {
    if (lowerQuestion.includes('housing')) {
      return knowledgeBase["bajaj housing finance npa"];
    }
    return knowledgeBase["gross npa bajaj finance"];
  }
  
  if (lowerQuestion.includes('revenue') || lowerQuestion.includes('income')) {
    return knowledgeBase["consolidated revenue"];
  }
  
  if (lowerQuestion.includes('profit') && !lowerQuestion.includes('bagic') && !lowerQuestion.includes('balic')) {
    return knowledgeBase["consolidated profit"];
  }
  
  return null;
};

const BajajFinservChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Bajaj Finserv Q1 FY26 earnings assistant. I can provide detailed information about financial performance, asset quality, business metrics, and outlook. Try asking specific questions like 'What is Gross NPAs for Bajaj Finance?' for precise answers.",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const generateResponse = (question) => {
    const response = findBestMatch(question);
    
    if (response) {
      return response;
    }
    
    return "I don't have specific information about that topic in the Q1 FY26 earnings materials. You can ask me about:\n\n• Asset Quality (NPAs, provisions, credit costs)\n• Financial Performance (revenue, profit, growth rates)\n• BAGIC metrics (GWP, combined ratio, solvency, underwriting)\n• BALIC performance (VNB, NBM, RWRP, protection business)\n• Bajaj Finance & Housing Finance (AUM, ROE, ROA)\n• Emerging businesses (Health, Markets, AMC, Broking)\n• Strategic updates (Allianz exit, business outlook)\n• Specific ratios and financial metrics\n\nTry being more specific in your questions for better results.";
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentQuestion = inputText;
    setInputText('');
    setIsTyping(true);

    // Simulate processing delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateResponse(currentQuestion),
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 800);
  };

  const handleSampleQuestion = (question) => {
    setInputText(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const exportConversation = () => {
    const conversation = messages.map(msg => 
      `${msg.sender.toUpperCase()}: ${msg.text}\nTime: ${msg.timestamp.toLocaleString()}\n`
    ).join('\n');
    
    const blob = new Blob([conversation], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bajaj-finserv-q1-fy26-chat.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Bajaj Finserv Q1 FY26 Earnings Assistant</h1>
                <p className="text-sm text-gray-600">Precise financial data and analytics at your fingertips</p>
              </div>
            </div>
            <button
              onClick={exportConversation}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">Export Chat</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Sample Questions Sidebar */}
        <div className="w-80 bg-white shadow-lg border-r border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Sample Questions</h3>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {sampleQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSampleQuestion(question)}
                className="w-full text-left p-3 bg-gray-50 hover:bg-blue-50 rounded-lg text-sm text-gray-700 hover:text-blue-700 transition-colors border border-gray-200 hover:border-blue-200"
              >
                {question}
              </button>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-3">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <h4 className="font-medium text-blue-900">Q1 FY26 Key Metrics</h4>
            </div>
            <div className="text-xs text-blue-800 space-y-2">
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">Bajaj Finance</div>
                <div>GNPA: 1.03% | NNPA: 0.50%</div>
                <div>AUM Growth: 25%</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">BALIC</div>
                <div>VNB Growth: 39%</div>
                <div>NBM: 11.1% (+4.2%)</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-semibold">BAGIC</div>
                <div>Combined Ratio: 103.6%</div>
                <div>ROE: 21.4%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-4xl p-4 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white shadow-md border border-gray-200 text-gray-900'
                  }`}
                >
                  <div className="whitespace-pre-line text-sm leading-relaxed">
                    {message.text}
                  </div>
                  <div className={`text-xs mt-2 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white shadow-md border border-gray-200 text-gray-900 p-4 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 bg-white border-t border-gray-200">
            <div className="flex space-x-4">
              <div className="flex-1 relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask specific questions like 'What is Gross NPAs for Bajaj Finance?' or 'What is BALIC's VNB growth?'"
                  className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                  rows={2}
                />
                <MessageCircle className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
              </div>
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-6 py-4 rounded-xl transition-colors flex items-center justify-center font-medium"
              >
                <Send className="w-5 h-5 mr-2" />
                Ask
              </button>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Pro tip: Be specific with your questions for the most accurate financial data and metrics.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BajajFinservChatbot;