import React from 'react';

const AboutSection = () => {
  const roadmapItems = [
    {
      icon: 'fas fa-globe',
      title: 'Multilingual Content',
      description: 'Expanding to support multiple languages for global accessibility'
    },
    {
      icon: 'fas fa-microphone-alt',
      title: 'Enhanced Voice Interaction',
      description: 'Advanced voice commands and natural language processing'
    },
    {
      icon: 'fas fa-play-circle',
      title: 'Audio-Visual Content',
      description: 'Rich multimedia experiences with interactive video tutorials'
    },
    {
      icon: 'fas fa-comments',
      title: 'Continuous Feedback',
      description: 'Real-time feedback system to improve learning experiences'
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="section-container">
        <h2 className="section-title">Our Vision</h2>
        <div className="roadmap-grid">
          {roadmapItems.map((item, index) => (
            <div key={index} className="roadmap-item">
              <i className={`${item.icon} roadmap-icon`} aria-hidden="true"></i>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;