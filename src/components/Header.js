import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = ({ 
  isVoiceModeActive, 
  onToggleVoiceMode,
  isChatbotActive,
  onToggleChatbot
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { t } = useLanguage();
  const { user, signout } = useAuth();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Language selector removed per request; translations still available via `t` from context

  return (
    <header className="header">
      <nav className="nav-container">
        <div className="logo">
          <i className="fas fa-seedling" aria-hidden="true"></i> 
          <span className="logo-text">Skill Bloom</span>
        </div>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`} role="navigation" aria-label="Primary">
          <li><a href="#featured-courses" onClick={(e)=>{e.preventDefault(); document.getElementById('featured-courses')?.scrollIntoView({behavior:'smooth'}); setIsMobileMenuOpen(false); }}>{t('nav.featuredCourses')}</a></li>
          <li><a href="#about" onClick={(e)=>{e.preventDefault(); document.getElementById('about')?.scrollIntoView({behavior:'smooth'}); setIsMobileMenuOpen(false); }}>{t('nav.about')}</a></li>
          <li><a href="#contact" onClick={(e)=>{e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}); setIsMobileMenuOpen(false); }}>{t('nav.contact')}</a></li>
        </ul>
        
        <div className="header-controls">
          {/* Language selector removed — app will use default/current language from context */}
          
          {/* Pill controls */}
          <button
            className={`pill-btn voice-pill ${isVoiceModeActive ? 'active' : ''}`}
            onClick={onToggleVoiceMode}
            aria-label={isVoiceModeActive ? t('accessibility.disableVoiceNavigation') : t('accessibility.enableVoiceNavigation')}
          >
            <span className="pill-icon">🎤</span>
            <span className="pill-text">{isVoiceModeActive ? t('header.exitVoice') : t('header.voiceMode')}</span>
          </button>

          <button
            className={`pill-btn chatbot-pill ${isChatbotActive ? 'active' : ''}`}
            onClick={onToggleChatbot}
            aria-label={isChatbotActive ? t('header.closeChatbot') : t('header.openChatbot')}
          >
            <span className="pill-icon">🤖</span>
            <span className="pill-text">{t('header.chatbot') || 'Assistant'}</span>
          </button>

          {user ? (
            <div className="user-controls">
              <span className="user-name">{user.name || user.email}</span>
              <button className="auth-plain" onClick={signout} aria-label="Sign out">{t('header.signOut') || 'Sign out'}</button>
            </div>
          ) : (
            <div className="auth-controls">
              <button className="login-btn" onClick={() => navigate('/login')}>{t('header.signIn') || 'Sign in'}</button>
              <button className="signup-btn" onClick={() => navigate('/signup')}>{t('header.signUp') || 'Sign up'}</button>
            </div>
          )}
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? t('accessibility.closeMobileMenu') : t('accessibility.openMobileMenu')}
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true"></i>
        </button>
      </nav>
  {/* AuthForm modal removed in favor of /login route */}
    </header>
  );
};

export default Header;