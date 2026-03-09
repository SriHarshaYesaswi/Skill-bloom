import React from 'react';
import SearchBar from './SearchBar';

const Hero = ({ searchQuery, onSearchChange, isVoiceModeActive }) => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover new skills and explore creative activities
          </h1>
          <p className="hero-description">
            Your easy-to-use digital hub for personal growth. Learn at your own pace 
            with courses designed for busy homemakers and caregivers.
          </p>
          
          <SearchBar 
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            isVoiceModeActive={isVoiceModeActive}
          />
        </div>
        
        <div className="hero-visual">
          <div className="hero-image">
            <i className="fas fa-graduation-cap hero-icon" aria-hidden="true"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;