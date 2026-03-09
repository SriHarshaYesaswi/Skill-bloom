import React from 'react';
import { useVoiceNavigation } from '../hooks/useVoiceNavigation';

const SearchBar = ({ searchQuery, onSearchChange, isVoiceModeActive }) => {
  const { startVoiceSearch } = useVoiceNavigation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Scroll to featured courses section
      const section = document.getElementById('featured-courses');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleVoiceSearch = () => {
    startVoiceSearch((transcript) => {
      onSearchChange(transcript);
      // Announce the search
      if (window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(`Searching for ${transcript}`);
        window.speechSynthesis.speak(utterance);
      }
    });
  };

  return (
    <div className="search-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <i className="fas fa-search search-icon" aria-hidden="true"></i>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search courses..." 
          aria-label="Search for courses"
          className="search-input"
          autoComplete="off"
          spellCheck="false"
        />
        <button 
          type="button"
          className="voice-search-btn" 
          onClick={handleVoiceSearch}
          aria-label="Voice Search"
        >
          <i className="fas fa-microphone" aria-hidden="true"></i>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;