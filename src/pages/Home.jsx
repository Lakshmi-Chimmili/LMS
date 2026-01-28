export default function Home() {
  return (
    <div className="home-hero">
      <div className="home-overlay">
        <h1 className="home-title">
          Learn Smarter.<br />Grow Faster.
        </h1>

        <p className="home-subtitle">
          A modern Learning Management System designed for students,
          educators, and institutions.
        </p>

        <div className="home-actions">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Explore Courses</button>
        </div>

        <div className="home-stats">
          <div>
            <h3>500+</h3>
            <span>Courses</span>
          </div>
          <div>
            <h3>10K+</h3>
            <span>Students</span>
          </div>
          <div>
            <h3>100+</h3>
            <span>Instructors</span>
          </div>
        </div>
      </div>
    </div>
  );
}
