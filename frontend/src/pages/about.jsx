import React from 'react';
import { Link } from 'react-router-dom';

const About = () => (
  <div className="view-fade about-page">
    <h1>About Q.Lab</h1>
    
    <div className="about-content">
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Q.Lab stands as a bold, future-first community where ambitious builders, curious students, 
          and seasoned innovators converge to tackle the hardest real-world problems with a mix of 
          rigor, creativity, and unapologetic ambition.
        </p>
      </section>

      <section className="about-section">
        <h2>What We Do</h2>
        <p>
          Inside Q.Lab, every challenge card is a story waiting to be rewritten by the community: 
          traffic grids become playgrounds for optimization nerds, wildfire prediction becomes a 
          collaboration between data scientists and first-responders, and quantum encryption turns 
          from intimidating theory into practical, co-designed protocols.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Culture</h2>
        <p>
          Culture matters here as much as code: respectful debate is encouraged, ego is checked at 
          the door, and the default posture is to help others ship better solutions—whether by 
          leaving a sharp comment, suggesting an alternative architecture, or stress-testing 
          assumptions with real-world constraints.
        </p>
      </section>

      <section className="about-section">
        <h2>Join Us: Harineeshree, Sujith, Dipika, Nithilan</h2>
        <p>
          Q.Lab is the kind of space where a late-night prototype can grow into an open-source 
          standard, where a comment thread can unlock a breakthrough, and where every new member, 
          no matter how "junior" they feel, is treated as a potential co-author of the next big 
          leap in global problem-solving.
        </p>
      </section>

      <div className="about-cta">
        <Link to="/challenges" className="cta-btn" aria-label="Start contributing to challenges">Start Contributing</Link>
      </div>
    </div>
  </div>
);

export default About;
