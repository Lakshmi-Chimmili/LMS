import React from "react";

export default function About() {
  return (
    <div className="about-bg about-page">
      <div className="about-hero">
        <h1>About Our LMS</h1>
        <p>
          Our Learning Management System helps students and teachers connect, 
          track progress, and achieve goals efficiently.
        </p>
      </div>

      <div className="about-cards">
        <div className="about-card">
          <h3>Interactive Courses</h3>
          <p>Engage with lessons using quizzes, videos, and interactive exercises.</p>
        </div>
        <div className="about-card">
          <h3>Track Progress</h3>
          <p>Monitor your learning journey and get personalized recommendations.</p>
        </div>
        <div className="about-card">
          <h3>Certificates</h3>
          <p>Earn certificates and showcase your achievements online.</p>
        </div>
      </div>

      <div className="about-stats">
        <div className="stat">
          <h2>1200+</h2>
          <p>Students Enrolled</p>
        </div>
        <div className="stat">
          <h2>150+</h2>
          <p>Courses Available</p>
        </div>
        <div className="stat">
          <h2>50+</h2>
          <p>Expert Teachers</p>
        </div>
      </div>
    </div>
  );
}
