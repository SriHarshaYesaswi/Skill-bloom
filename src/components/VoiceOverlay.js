import React, { useEffect, useState } from 'react';
import { useVoiceNavigation } from '../hooks/useVoiceNavigation';

const VoiceOverlay = ({ onClose }) => {
  const [status] = useState('Listening for commands...');
  const { isListening, startListening, stopListening } = useVoiceNavigation();

  useEffect(() => {
    startListening();
    
    return () => {
      stopListening();
    };
  }, [startListening, stopListening]);

  const commands = [
    '"Courses" - View all courses',
    '"Search cooking" - Find cooking courses',
    '"Search finance" - Find financial management courses',
    '"Search design" - Find design and visual skills courses',
    '"Enroll cooking" - Join cooking class',
    '"Enroll finance" - Join financial management class',
    '"Enroll design" - Join design class',
    '"About" - Learn about us',
    '"Contact" - Get in touch',
    '"Exit voice mode" - Return to normal mode'
  ];

  return (
    <div className="voice-overlay">
      <div className="voice-content">
        <div className="voice-indicator">
          <i 
            className={`fas fa-microphone-alt voice-icon ${isListening ? 'listening' : ''}`} 
            aria-hidden="true"
          ></i>
          <p className="voice-status">{status}</p>
        </div>
        
        <div className="voice-commands">
          <h3>Say one of these commands:</h3>
          <ul>
            {commands.map((command, index) => (
              <li key={index}>{command}</li>
            ))}
          </ul>
        </div>
        
        <button 
          className="voice-close-btn"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '1.2rem'
          }}
          aria-label="Close voice mode"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );
};

export default VoiceOverlay;