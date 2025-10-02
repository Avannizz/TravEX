import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features-section">
      <h2 className="features-title">Why Choose Our App?</h2>
      <p className="features-intro">
        Discover the powerful features that make our application the best choice for managing your tasks, projects, and ideas efficiently.
      </p>

      <div className="features-grid">
        {/* Feature Card 1 */}  
        <div className="feature-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
          </div>
          <h3>Lightning Fast</h3>
          <p>Our optimized search and fluid interface mean you get things done in record time, without any lag.</p>
        </div>

        {/* Feature Card 2 */}
        <div className="feature-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          </div>
          <h3>Secure & Private</h3>
          <p>With end-to-end encryption, your data is yours alone. We prioritize your privacy and security above all else.</p>
        </div>

        {/* Feature Card 3 */}
        <div className="feature-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
          <h3>Smart Notifications</h3>
          <p>Stay updated without being overwhelmed. Our smart notification system only alerts you to what truly matters.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;