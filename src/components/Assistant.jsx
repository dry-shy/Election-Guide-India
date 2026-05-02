import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send } from 'lucide-react';

const knowledgeBase = {
  "register": "To register to vote, you need to be an Indian citizen, 18 years or older. You can apply online through the Voter's Services Portal (voters.eci.gov.in) by filling Form 6, or submit a hard copy to your local Electoral Registration Officer.",
  "mcc": "The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission to regulate political parties and candidates prior to elections. It ensures free and fair elections and comes into effect as soon as the election schedule is announced.",
  "lost": "If you lost your Voter ID (EPIC), you can download an e-EPIC from the NVSP portal if your mobile number is linked. Alternatively, you can apply for a duplicate card by submitting Form 8.",
  "nri": "Yes, Non-Resident Indians (NRIs) who have not acquired citizenship of any other country are eligible to be registered as voters. They must fill Form 6A and currently have to cast their vote in person at their designated polling station in India.",
  "nota": "NOTA stands for 'None of the Above'. It is an option on the EVM that allows a voter to officially register a vote of rejection for all candidates running in a constituency.",
  "process": "The Indian election process is a massive democratic exercise with several key steps:\n1. Announcement & MCC: The Election Commission announces dates, and the Model Code of Conduct begins.\n2. Nominations: Candidates file their papers and affidavits.\n3. Scrutiny: Nominations are checked for validity.\n4. Campaigning: Candidates address rallies and voters.\n5. Polling Day: Citizens vote using EVMs and VVPATs.\n6. Counting & Results: Votes are counted and winners declared.\n\nWhich step would you like to know more about? (e.g., type 'Nominations' or 'Polling')",
  "announcement": "Announcement & MCC: The Election Commission of India (ECI) announces the election schedule. Immediately, the Model Code of Conduct (MCC) is enforced to ensure a level playing field. The government cannot announce any new schemes that might influence voters.",
  "nomination": "Nominations: Candidates must file their nomination papers along with an affidavit. This affidavit must detail their criminal background (if any), assets, liabilities, and educational qualifications so voters can make informed choices.",
  "scrutiny": "Scrutiny: The Returning Officer examines all nomination papers. Any invalid papers or false affidavits can lead to the rejection of the candidate. Candidates also have a window to withdraw their nominations after this.",
  "campaign": "Campaigning: This is the period when political parties and candidates reach out to voters through rallies, manifestos, and advertisements. All campaigning must stop 48 hours before the polling day (known as the 'Silence Period').",
  "polling": "Polling Day: Voters visit designated polling booths to cast their votes. They verify their identity using their Voter ID (EPIC) or other approved IDs, and cast their vote using Electronic Voting Machines (EVMs). A VVPAT slip confirms their choice.",
  "counting": "Counting & Results: On a scheduled day, EVMs from all booths are brought to strong rooms and votes are counted under strict surveillance. The candidate with the highest number of votes in a constituency is declared the winner (First Past the Post system)."
};

const suggestedQuestions = [
  "Explain the complete process",
  "How to register?",
  "What is MCC?",
  "What is NOTA?"
];

const Assistant = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Namaste! I'm your Election Assistant. You can ask me about the election process, how to register, or click a topic below." }
  ]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (text) => {
    const lowerText = text.toLowerCase();
    for (const [key, answer] of Object.entries(knowledgeBase)) {
      if (lowerText.includes(key)) {
        return answer;
      }
    }
    return "I'm sorry, I'm a simple assistant. I don't have information on that specific topic yet. Try asking about the 'process', 'register', 'MCC', or 'polling'.";
  };

  const handleSendMessage = (text) => {
    if (!text.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text: text }]);
    setInputText('');
    
    // Simulate thinking delay
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: generateResponse(text)
      }]);
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="glass-panel assistant-container">
      <div className="assistant-header">
        <div className="assistant-icon">
          <Bot size={28} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Election Sahayak</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--green)', fontWeight: 'bold' }}>● Online</span>
        </div>
      </div>

      <div className="chat-history">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`} style={{ whiteSpace: 'pre-line' }}>
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="faq-options" style={{ paddingBottom: '10px' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', width: '100%', marginBottom: '5px' }}>
          Suggested topics:
        </span>
        {suggestedQuestions.map((q, index) => (
          <button 
            key={index} 
            className="faq-pill"
            onClick={() => handleSendMessage(q)}
          >
            {q}
          </button>
        ))}
      </div>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your question here..."
          style={{ flexGrow: 1, padding: '10px 15px', borderRadius: '20px', border: '1px solid #cbd5e1', outline: 'none' }}
        />
        <button type="submit" style={{ background: 'var(--navy)', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default Assistant;
