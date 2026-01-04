import React from 'react';
import ChallengeCard from '../components/ChallengeCard';

export default {
  title: 'Components/ChallengeCard',
  component: ChallengeCard,
};

const sample = {
  id: 42,
  title: 'Sample Challenge',
  cat: 'Logistics',
  status: 'Open',
  votes: 123,
  solutions: [{ id: 1, text: 'Sample solution text' }]
};

export const Default = () => React.createElement(ChallengeCard, { challenge: sample });
export const NoData = () => React.createElement(ChallengeCard, null);
