import React from 'react';
import CourseCard from './CourseCard';

const FeaturedCourses = ({ courses, onEnrollment, isVoiceModeActive }) => {
  return (
    <section className="featured-courses" id="featured-courses">
      <div className="section-container">
        <h2 className="section-title">Featured Courses</h2>
        <p className="section-description">
          Discover popular courses that inspire creativity and personal growth
        </p>
        
        <div className="courses-grid">
          {courses.map((course) => (
            <CourseCard 
              key={course.id}
              course={course}
              onEnrollment={onEnrollment}
              isVoiceModeActive={isVoiceModeActive}
            />
          ))}
        </div>
        
        {courses.length === 0 && (
          <div className="no-results">
            <i className="fas fa-search" style={{ fontSize: '3rem', color: 'var(--text-light)', marginBottom: '1rem' }}></i>
            <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
              No courses found. Try searching for cooking, gardening, photography, sewing, crafting, yoga, digital marketing, computer literacy, caregiving, culinary arts, finance, or design.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCourses;