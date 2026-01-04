import React from 'react';
import PropTypes from 'prop-types';

const QLabHero = ({ stats = null }) => {
  const currentStats = stats || [
    { value: '20+', label: 'Active Challenges' },
    { value: '1.5K+', label: 'Total Votes' },
    { value: '100+', label: 'Solutions' }
  ];

  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">🧠 Q.Lab Innovation Hub</h1>
        <p className="hero-subtitle">
          Tackle the world's hardest challenges through collaborative problem-solving
        </p>
        <div className="hero-stats">
          {currentStats.map((s, i) => (
            <div className="stat" key={i}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

QLabHero.propTypes = {
  stats: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string, label: PropTypes.string }))
};

export default QLabHero;
