import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCourses from './components/FeaturedCourses';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import VoiceOverlay from './components/VoiceOverlay';
import ChatbotOverlay from './components/ChatbotOverlay';
import { VoiceNavigationProvider } from './hooks/useVoiceNavigation';
import { LanguageProvider } from './contexts/LanguageContext';
import './styles/main.css';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  const [isVoiceModeActive, setIsVoiceModeActive] = useState(false);
  const [isChatbotActive, setIsChatbotActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Show welcome message for first-time visitors
    if (!localStorage.getItem('skillbloom_visited')) {
      setTimeout(() => {
        setShowWelcome(true);
        localStorage.setItem('skillbloom_visited', 'true');
      }, 2000);
    }
  }, []);

  const courses = [
    { 
      id: 'cooking', 
      name: 'Cooking Class', 
      description: 'Learn delicious recipes and cooking techniques for everyday meals and special occasions.',
      icon: 'fas fa-utensils',
      keywords: ['cooking', 'cook', 'food', 'recipe']
    },
    { 
      id: 'gardening', 
      name: 'Gardening Workshop', 
      description: 'Grow your own herbs, vegetables, and flowers with easy gardening tips and techniques.',
      icon: 'fas fa-leaf',
      keywords: ['gardening', 'garden', 'plant', 'grow']
    },
    { 
      id: 'photography', 
      name: 'Photography', 
      description: 'Capture beautiful moments with smartphone photography tips and creative composition techniques.',
      icon: 'fas fa-camera',
      keywords: ['photography', 'photo', 'camera', 'picture']
    },
    { 
      id: 'sewing', 
      name: 'Sewing', 
      description: 'Master basic sewing skills to create, mend, and customize clothing and home items.',
      icon: 'fas fa-cut',
      keywords: ['sewing', 'sew', 'fabric', 'cloth']
    },
    { 
      id: 'diy-crafting', 
      name: 'DIY & Crafting', 
      description: 'Create beautiful handmade items and home decorations with simple crafting projects.',
      icon: 'fas fa-hammer',
      keywords: ['diy', 'craft', 'crafting', 'handmade']
    },
    { 
      id: 'yoga', 
      name: 'Yoga', 
      description: 'Find balance and wellness with gentle yoga practices designed for all fitness levels.',
      icon: 'fas fa-heart',
      keywords: ['yoga', 'meditation', 'wellness', 'exercise']
    },
    { 
      id: 'digital-marketing', 
      name: 'Digital Marketing & E-Commerce', 
      description: 'Learn how to market your skills online, create social media content, and start your own e-commerce business.',
      icon: 'fas fa-chart-line',
      keywords: ['digital', 'marketing', 'ecommerce', 'e-commerce', 'online', 'business', 'social', 'media']
    },
    { 
      id: 'tech-literacy', 
      name: 'Basic Computer & Tech Literacy', 
      description: 'Master essential computer skills, internet browsing, email, and basic software for everyday tasks.',
      icon: 'fas fa-laptop',
      keywords: ['computer', 'tech', 'technology', 'literacy', 'basic', 'laptop', 'email', 'internet']
    },
    { 
      id: 'professional-caregiving', 
      name: 'Professional Caregiving', 
      description: 'Learn professional caregiving skills including elderly care, child development, and health assistance techniques.',
      icon: 'fas fa-hands-helping',
      keywords: ['caregiving', 'care', 'elderly', 'child', 'health', 'assistance', 'professional', 'nursing']
    },
    { 
      id: 'culinary-arts', 
      name: 'Culinary Arts', 
      description: 'Advanced cooking techniques, food presentation, menu planning, and professional kitchen skills for culinary excellence.',
      icon: 'fas fa-cookie-bite',
      keywords: ['culinary', 'chef', 'advanced', 'cooking', 'kitchen', 'professional', 'food', 'menu']
    },
    { 
      id: 'data-financial', 
      name: 'Data & Financial Management', 
      description: 'Learn budgeting, financial planning, data analysis, and spreadsheet skills for personal and household financial management.',
      icon: 'fas fa-chart-pie',
      keywords: ['data', 'financial', 'budget', 'budgeting', 'money', 'spreadsheet', 'analysis', 'finance', 'planning']
    },
    { 
      id: 'design-visual', 
      name: 'Design & Visual Skills', 
      description: 'Develop graphic design, color theory, layout principles, and visual communication skills for creative projects.',
      icon: 'fas fa-palette',
      keywords: ['design', 'visual', 'graphic', 'art', 'creative', 'color', 'layout', 'aesthetic']
    }
  ];

  const handleEnrollment = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      console.log(`Enrolling in ${course.name}`);
      // Add enrollment logic here
      alert(`Successfully enrolled in ${course.name}!`);
    }
  };

  const filteredCourses = courses.filter(course => {
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      course.name.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.keywords.some(keyword => 
        keyword.includes(query) || query.includes(keyword)
      )
    );
  });

  return (
    <LanguageProvider>
      <VoiceNavigationProvider 
        isActive={isVoiceModeActive}
        courses={courses}
        onEnrollment={handleEnrollment}
      >
        <ErrorBoundary>
        <div className={`app ${isVoiceModeActive ? 'illiterate-mode' : ''}`}>
          <Header 
            isVoiceModeActive={isVoiceModeActive}
            onToggleVoiceMode={() => setIsVoiceModeActive(!isVoiceModeActive)}
            isChatbotActive={isChatbotActive}
            onToggleChatbot={() => setIsChatbotActive(!isChatbotActive)}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
          
          <main className="main-content" id="main-content">
            <Hero 
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isVoiceModeActive={isVoiceModeActive}
            />
            
            <FeaturedCourses 
              courses={filteredCourses}
              onEnrollment={handleEnrollment}
              isVoiceModeActive={isVoiceModeActive}
            />
            
            <AboutSection />
          </main>
          
          <Footer />
          
          {isVoiceModeActive && (
            <VoiceOverlay 
              onClose={() => setIsVoiceModeActive(false)}
            />
          )}

          {isChatbotActive && (
            <ChatbotOverlay onClose={() => setIsChatbotActive(false)} />
          )}
          
          {showWelcome && (
            <WelcomeModal onClose={() => setShowWelcome(false)} />
          )}
        </div>
        </ErrorBoundary>
      </VoiceNavigationProvider>
    </LanguageProvider>
  );
};

const WelcomeModal = ({ onClose }) => {
  return (
    <div className="welcome-modal" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000
    }}>
      <div className="welcome-content" style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        maxWidth: '500px',
        textAlign: 'center',
        margin: '1rem',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
      }}>
        <h2>Welcome to Skill Bloom! 🌱</h2>
        <p>Discover new skills and explore creative activities designed for busy homemakers and caregivers.</p>
        <p>💡 <strong>Tip:</strong> Click the "Voice Mode" button for hands-free navigation!</p>
        <button 
          onClick={onClose}
          style={{
            background: 'var(--gradient-warm)',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '1rem'
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default App;