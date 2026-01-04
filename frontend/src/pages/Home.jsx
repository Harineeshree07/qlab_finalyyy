import React from 'react';
import { Link } from 'react-router-dom';
import QLabHero from '../components/QLabHero';

const Home = () => (
  <div className="view-fade">
    <QLabHero />
    
    <div className="home-features">
      <div className="feature-card">
        <div className="feature-icon"></div>
        <h3>Deploy Challenges</h3>
        <p>Submit real-world problems and get innovative solutions from the community</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon"></div>
        <h3>Collaborate</h3>
        <p>Work together with experts across domains to build breakthrough solutions</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon"></div>
        <h3>Impact</h3>
        <p>Vote on solutions and help prioritize what matters most to your community</p>
      </div>
    </div>

    <div className="cta-section">
      <h2>Ready to Solve?</h2>
      <Link to="/challenges" className="cta-btn">Explore Challenges</Link>
    </div>
  </div>
);

export default Home;
