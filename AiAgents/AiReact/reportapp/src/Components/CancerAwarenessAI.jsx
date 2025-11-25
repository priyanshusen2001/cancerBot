import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import './CancerAwarenessAI.css';

const CancerAwarenessAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! I am your Cancer Awareness Assistant. Ask me any questions about cancer prevention, symptoms, risk factors, or treatments. How can I help you today?'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Gemini API
  const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

  const sendMessage = async (e) => {
    e.preventDefault();
    
    if (!userInput.trim()) return;

    // Add user message to chat
    const userMessage = {
      type: 'user',
      text: userInput
    };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

      // Create a system prompt for cancer awareness context
      const systemPrompt = `You are a knowledgeable Cancer Awareness Assistant. Your role is to:
      1. Provide accurate, helpful information about cancer prevention, risk factors, symptoms, and treatments
      2. Encourage healthy lifestyle choices and regular screening
      3. Recommend medical consultation when appropriate
      4. Be empathetic and supportive
      5. Provide evidence-based information from reputable sources
      
      Always remind users that this is educational information and not a substitute for professional medical advice.
      Keep responses concise but informative (2-3 paragraphs maximum).`;

      const fullPrompt = `${systemPrompt}\n\nUser question: ${userInput}`;

      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      const botMessage = {
        type: 'bot',
        text: response.text()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        type: 'bot',
        text: 'Sorry, I encountered an error. Please make sure your API key is set correctly in the environment variables. Error: ' + error.message
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const clearChat = () => {
    setMessages([
      {
        type: 'bot',
        text: 'Hello! I am your Cancer Awareness Assistant. Ask me any questions about cancer prevention, symptoms, risk factors, or treatments. How can I help you today?'
      }
    ]);
  };

  return (
    <div className="cancer-ai-wrapper">
      {/* Chat Button */}
      <button 
        className="chat-toggle-btn"
        onClick={toggleChat}
        title="Cancer Awareness Assistant"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Cancer Awareness Assistant</h3>
            <div className="chat-header-actions">
              <button 
                className="clear-btn"
                onClick={clearChat}
                title="Clear Chat"
              >
                🔄
              </button>
              <button 
                className="close-btn"
                onClick={toggleChat}
              >
                ✕
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                <div className="message-content">
                  {message.type === 'bot' && <span className="bot-icon">🤖</span>}
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <div className="message-content">
                  <span className="bot-icon">🤖</span>
                  <p className="typing-indicator">
                    <span></span><span></span><span></span>
                  </p>
                </div>
              </div>
            )}
          </div>

          <form className="chat-input-form" onSubmit={sendMessage}>
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about cancer prevention, symptoms, risk factors..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              disabled={isLoading}
            />
            <button 
              type="submit"
              className="send-btn"
              disabled={isLoading || !userInput.trim()}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CancerAwarenessAI;