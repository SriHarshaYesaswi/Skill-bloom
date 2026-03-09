import React, { createContext, useContext, useRef, useEffect, useState, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const VoiceNavigationContext = createContext();

export const useVoiceNavigation = () => {
  const context = useContext(VoiceNavigationContext);
  if (!context) {
    throw new Error('useVoiceNavigation must be used within a VoiceNavigationProvider');
  }
  return context;
};

// Language mappings for speech recognition
const SPEECH_RECOGNITION_LANGUAGES = {
  'en': 'en-US',
  'es': 'es-ES',
  'fr': 'fr-FR',
  'de': 'de-DE',
  'it': 'it-IT',
  'pt': 'pt-BR',
  'ru': 'ru-RU',
  'zh': 'zh-CN',
  'ja': 'ja-JP',
  'ko': 'ko-KR',
  'hi': 'hi-IN',
  'ar': 'ar-SA',
  'tr': 'tr-TR',
  'pl': 'pl-PL',
  'nl': 'nl-NL',
  'sv': 'sv-SE',
  'da': 'da-DK',
  'no': 'no-NO',
  'fi': 'fi-FI',
  'cs': 'cs-CZ',
  'hu': 'hu-HU',
  'th': 'th-TH',
  'vi': 'vi-VN',
  'uk': 'uk-UA',
  'he': 'he-IL',
  'id': 'id-ID',
  'ms': 'ms-MY',
  'tl': 'tl-PH',
  'sw': 'sw-KE',
  'bn': 'bn-BD',
  'ur': 'ur-PK',
  'fa': 'fa-IR',
  'ta': 'ta-IN',
  'te': 'te-IN',
  'gu': 'gu-IN',
  'mr': 'mr-IN',
  'pa': 'pa-IN',
  'kn': 'kn-IN',
  'ml': 'ml-IN',
  'or': 'or-IN',
  'as': 'as-IN'
};

export const VoiceNavigationProvider = ({ children, isActive, courses, onEnrollment }) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(window.speechSynthesis);
  const { currentLanguage, t } = useLanguage();

  // SpeechRecognition initialization is moved below after handlers are declared

  const speak = useCallback((text) => {
    if (synthesisRef.current && synthesisRef.current.speaking) {
      synthesisRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    
    // Set language for speech synthesis
    const currentLangCode = currentLanguage;
    utterance.lang = SPEECH_RECOGNITION_LANGUAGES[currentLangCode] || 'en-US';
    
    // Try to find a voice for the current language
    const voices = synthesisRef.current.getVoices();
    const languageVoices = voices.filter(voice => voice.lang.startsWith(currentLangCode));
    
    let preferredVoice;
    if (languageVoices.length > 0) {
      // Prefer female voices if available in the language
      preferredVoice = languageVoices.find(voice => 
        voice.name.toLowerCase().includes('female') || 
        voice.gender === 'female'
      ) || languageVoices[0];
    } else {
      // Fallback to English if no voice found for the language
      preferredVoice = voices.find(voice => 
        voice.lang.startsWith('en') && (
          voice.name.includes('Female') || 
          voice.name.includes('Samantha') ||
          voice.name.includes('Karen') ||
          voice.gender === 'female'
        )
      );
    }
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    synthesisRef.current.speak(utterance);
  }, [currentLanguage]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && isActive && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  }, [isActive, isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  }, []);

  const startVoiceSearch = (callback) => {
    if (recognitionRef.current) {
      speak(t('voice.searchPrompt', 'What course would you like to search for?'));
      setTimeout(() => {
        const originalOnResult = recognitionRef.current.onresult;
        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          callback(transcript);
          // Restore original handler
          recognitionRef.current.onresult = originalOnResult;
        };
        recognitionRef.current.start();
      }, 1000);
    }
  };

  // (handleVoiceCommand will be defined after helper functions to keep linter happy)

  const scrollToSection = useCallback((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  const findCourseFromTranscript = useCallback((transcript) => {
    return courses.find(course => 
      course.keywords.some(keyword => transcript.includes(keyword))
    );
  }, [courses]);

  const handleCoursesCommand = useCallback((transcript) => {
    scrollToSection('featured-courses');
    speak(t('voice.availableCourses'));
  }, [scrollToSection, speak, t]);

  const handleSearchCommand = useCallback((transcript) => {
    const searchPatterns = ['search', 'buscar', 'chercher', '搜索', 'खोज'];
    let searchTerm = transcript;
    
    // Remove search keywords from transcript
    searchPatterns.forEach(pattern => {
      searchTerm = searchTerm.replace(new RegExp(pattern, 'g'), '').trim();
    });
    
    if (searchTerm) {
      speak(t('voice.searchingFor', `Searching for ${searchTerm}`).replace('{term}', searchTerm));
      // This would trigger the search in the parent component
    } else {
      speak(t('voice.searchPrompt', 'What would you like to search for?'));
    }
  }, [speak, t]);

  const handleEnrollCommand = useCallback((transcript) => {
    const course = findCourseFromTranscript(transcript);
    if (course) {
      onEnrollment(course.id);
      speak(t('voice.successfulEnrollment').replace('{courseName}', course.name));
    } else {
      speak(t('voice.availableCourses'));
    }
  }, [findCourseFromTranscript, onEnrollment, speak, t]);

  const provideHelp = useCallback(() => {
    speak(t('voice.helpMessage'));
  }, [speak, t]);

  // Memoize the voice command handler so effect deps stay stable
  const handleVoiceCommand = useCallback((transcript) => {
    console.log('Voice command received:', transcript);

    // Create command patterns for different languages
    const commandPatterns = {
      courses: ['course', 'class', 'curso', 'classe', '课程', 'कोर्स', 'cours'],
      search: ['search', 'buscar', 'chercher', '搜索', 'खोज', 'rechercher'],
      enroll: ['enroll', 'join', 'inscribir', 'rejoindre', '报名', 'दाखिला'],
      about: ['about', 'acerca', 'à propos', '关于', 'के बारे में'],
      contact: ['contact', 'contacto', 'contacter', '联系', 'संपर्क'],
      help: ['help', 'ayuda', 'aide', '帮助', 'सहायता'],
      exit: ['exit', 'stop', 'salir', 'sortir', '退出', 'निकलें']
    };

    const matchesPattern = (patterns) => patterns.some(pattern => transcript.includes(pattern));

    if (matchesPattern(commandPatterns.courses)) {
      handleCoursesCommand(transcript);
    } else if (matchesPattern(commandPatterns.search)) {
      handleSearchCommand(transcript);
    } else if (matchesPattern(commandPatterns.enroll)) {
      handleEnrollCommand(transcript);
    } else if (matchesPattern(commandPatterns.about)) {
      scrollToSection('about');
      speak(t('voice.scrollingToAbout', 'Scrolling to about section'));
    } else if (matchesPattern(commandPatterns.contact)) {
      scrollToSection('contact');
      speak(t('voice.scrollingToContact', 'Scrolling to contact section'));
    } else if (matchesPattern(commandPatterns.help)) {
      provideHelp();
    } else if (matchesPattern(commandPatterns.exit)) {
      // This should be handled by the parent component
      speak(t('voice.exitingVoiceMode', 'Exiting voice mode'));
    } else {
      speak(t('voice.commandNotUnderstood', 'I did not understand that command. Say "help" to hear available commands.'));
    }
  }, [handleCoursesCommand, handleSearchCommand, handleEnrollCommand, scrollToSection, speak, t, provideHelp]);

  const value = {
    isListening,
    speak,
    startListening,
    stopListening,
    startVoiceSearch,
    handleVoiceCommand
  };

  // Initialize SpeechRecognition after handlers are defined to avoid temporal dead zone errors
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      // Set language for speech recognition
      const recognitionLang = SPEECH_RECOGNITION_LANGUAGES[currentLanguage] || 'en-US';
      recognitionRef.current.lang = recognitionLang;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        handleVoiceCommand(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        speak(t('voice.errorMessage', 'Sorry, I could not understand that. Please try again.'));
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (isActive) {
          setTimeout(() => {
            startListening();
          }, 2000);
        }
      };

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [isActive, currentLanguage, handleVoiceCommand, startListening, speak, t]);

  return (
    <VoiceNavigationContext.Provider value={value}>
      {children}
    </VoiceNavigationContext.Provider>
  );
};