import React, { useState } from 'react';
import { useVoiceNavigation } from '../hooks/useVoiceNavigation';

const CourseCard = ({ course, onEnrollment, isVoiceModeActive }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { speak } = useVoiceNavigation();

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (isVoiceModeActive) {
      speak(`${course.name}. Click to enroll or say "enroll ${course.name.toLowerCase()}" to join.`);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    if (isVoiceModeActive) {
      onEnrollment(course.id);
    }
  };

  const handleEnrollClick = (e) => {
    e.stopPropagation();
    onEnrollment(course.id);
  };

  return (
    <div 
      className={`course-card ${isHovered ? 'hovered' : ''}`}
      data-course={course.id}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ cursor: isVoiceModeActive ? 'pointer' : 'default' }}
    >
      <div className="course-image">
        <i className={`${course.icon} course-icon`} aria-hidden="true"></i>
      </div>
      <div className="course-content">
        <h3 className="course-title">{course.name}</h3>
        <p className="course-description">{course.description}</p>
        <button 
          className="enroll-btn" 
          onClick={handleEnrollClick}
          aria-label={`Enroll in ${course.name}`}
        >
          <span>Enroll Now</span>
          <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
};

export default CourseCard;