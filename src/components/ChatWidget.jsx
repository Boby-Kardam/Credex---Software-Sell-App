import { useState } from 'react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const exampleQuestions = [
    'How do I sell my license?',
    'What software licenses do you accept?',
    'How long does the process take?'
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { text: inputValue, sender: 'user' }];
    setMessages(newMessages);
    setInputValue('');
    
    // Simulate bot response
    setTimeout(() => {
      const responses = {
        'How do I sell my license?': 'You can start by filling out our contact form with details about your license. Our team will get back to you with a valuation within 24 hours.',
        'What software licenses do you accept?': 'We accept most major software licenses including Microsoft, Adobe, Autodesk, and many others. If you have a specific license, please ask!',
        'How long does the process take?': 'Typically, the entire process from valuation to payment takes 3-5 business days after we receive all required documentation.'
      };
      
      const response = responses[inputValue] || "I'm sorry, I can only answer questions about selling software licenses. Try asking about our process, accepted licenses, or timeline.";
      
      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
      {isOpen ? (
        <div className="chat-container">
          <div className="chat-header">
            <h3>SoftSell Assistant</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="welcome-message">
                <p>Hi! I'm your SoftSell assistant. How can I help you today?</p>
                <div className="example-questions">
                  <p>Try asking:</p>
                  {exampleQuestions.map((question, index) => (
                    <button 
                      key={index} 
                      className="example-question"
                      onClick={() => setInputValue(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div key={index} className={`message ${message.sender}`}>
                  {message.text}
                </div>
              ))
            )}
          </div>
          
          <div className="chat-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      ) : (
        <button className="chat-toggle" onClick={() => setIsOpen(true)}>
          Need Help?
        </button>
      )}
    </div>
  );
}