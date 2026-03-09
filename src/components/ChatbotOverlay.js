import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useVoiceNavigation } from '../hooks/useVoiceNavigation';

const ChatbotOverlay = ({ onClose }) => {
  const { speak } = useVoiceNavigation();
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I can help you find courses, enroll, or navigate the site. Say "help" to hear options.' }
  ]);
  const [input, setInput] = useState('');
  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);

  const respondToMessage = useCallback((text) => {
    const normalized = text.toLowerCase();

    if (normalized.includes('help')) {
      const helpText = 'You can say: "search cooking", "enroll yoga", "open about", or "exit".';
      setMessages(prev => [...prev, { from: 'bot', text: helpText }]);
      speak && speak(helpText);
      return;
    }

    if (normalized.startsWith('search')) {
      const term = normalized.replace('search', '').trim();
      const reply = term ? `Searching for ${term}...` : 'What would you like to search for?';
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      speak && speak(reply);
      return;
    }

    if (normalized.startsWith('enroll')) {
      const course = normalized.replace('enroll', '').trim();
      const reply = course ? `I can enroll you in ${course} — this is a demo, so nothing was changed.` : 'Which course would you like to enroll in?';
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      speak && speak(reply);
      return;
    }

    if (normalized.includes('about') || normalized.includes('open about')) {
      const reply = 'Opening the About section.';
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      speak && speak(reply);
      const section = document.getElementById('about');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (normalized.includes('exit') || normalized.includes('close')) {
      const reply = 'Closing chatbot.';
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      speak && speak(reply);
      setTimeout(onClose, 600);
      return;
    }

    // Default reply
    const defaultReply = "I'm sorry — I didn't understand that. Say 'help' to hear some options.";
    setMessages(prev => [...prev, { from: 'bot', text: defaultReply }]);
    speak && speak(defaultReply);
  }, [speak, onClose]);

  const handleUserMessage = useCallback((text) => {
    setMessages(prev => [...prev, { from: 'user', text }]);
    respondToMessage(text);
  }, [respondToMessage]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleUserMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [handleUserMessage]);

  // respondToMessage is defined above and memoized

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleUserMessage(input.trim());
    setInput('');
  };

  const handleStartListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-panel">
        <div className="chatbot-header">
          <h3>Voice Assistant</h3>
          <button onClick={onClose} aria-label="Close chatbot">✕</button>
        </div>

        <div className="chatbot-messages" role="log" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-message ${m.from}`}>
              <span>{m.text}</span>
            </div>
          ))}
        </div>

        <form className="chatbot-input" onSubmit={handleSend}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message or press mic"
            aria-label="Chat input"
          />
          <button type="button" onClick={handleStartListening} aria-pressed={isListening} aria-label="Start voice input">
            🎤
          </button>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ChatbotOverlay;
