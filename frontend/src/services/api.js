// Q.Lab API Service - Challenge Management
let challenges = [
  { id: 1, title: 'Optimise Ambattur Traffic Grid', cat: 'Logistics', status: 'Open', votes: 42, solutions: [{ id: 1, text: 'Deploy adaptive traffic signals' }], comments: [] },
  { id: 2, title: 'Campus Energy Leak Detection', cat: 'Energy', status: 'Solved', votes: 18, solutions: [], comments: [] },
  { id: 3, title: 'Quantum Encryption for Medical Records', cat: 'Security', status: 'Open', votes: 156, solutions: [], comments: [] },
  { id: 4, title: 'Smart Port Cargo Scheduling', cat: 'Logistics', status: 'Open', votes: 89, solutions: [], comments: [] },
  { id: 5, title: 'AI-Driven Carbon Credit Tracking', cat: 'Environment', status: 'Open', votes: 67, solutions: [], comments: [] },
  { id: 6, title: 'Predictive Maintenance for Wind Turbines', cat: 'Energy', status: 'Open', votes: 34, solutions: [], comments: [] },
  { id: 7, title: 'Satellite Debris Collision Avoidance', cat: 'SpaceTech', status: 'Open', votes: 210, solutions: [], comments: [] },
  { id: 8, title: 'Blockchain Supply Chain Transparency', cat: 'Finance', status: 'Open', votes: 45, solutions: [], comments: [] },
  { id: 9, title: 'Urban Water Distribution Optimization', cat: 'Infrastructure', status: 'Open', votes: 77, solutions: [], comments: [] },
  { id: 10, title: 'High-Frequency Trading Latency Reduction', cat: 'Finance', status: 'Open', votes: 12, solutions: [], comments: [] },
  { id: 11, title: 'Genomic Sequence Alignment Speedup', cat: 'BioTech', status: 'Open', votes: 134, solutions: [], comments: [] },
  { id: 12, title: 'Electric Vehicle Charging Station Placement', cat: 'Logistics', status: 'Open', votes: 92, solutions: [], comments: [] },
  { id: 13, title: 'Real-time Wildfire Spread Prediction', cat: 'Emergency', status: 'Open', votes: 305, solutions: [], comments: [] },
  { id: 14, title: 'Micro-Grid Frequency Stabilization', cat: 'Energy', status: 'Open', votes: 56, solutions: [], comments: [] },
  { id: 15, title: 'Autonomous Drone Swarm Coordination', cat: 'Robotics', status: 'Open', votes: 88, solutions: [], comments: [] },
  { id: 16, title: 'Personalized Cancer Treatment Modeling', cat: 'Health', status: 'Open', votes: 198, solutions: [], comments: [] },
  { id: 17, title: 'Quantum-Safe Voting Infrastructure', cat: 'GovTech', status: 'Open', votes: 44, solutions: [], comments: [] },
  { id: 18, title: 'Global Logistic Route Minimization', cat: 'Logistics', status: 'Open', votes: 112, solutions: [], comments: [] },
  { id: 19, title: 'Ocean Plastic Concentration Mapping', cat: 'Environment', status: 'Open', votes: 63, solutions: [], comments: [] },
  { id: 20, title: 'Next-Gen Solid State Battery Simulation', cat: 'Energy', status: 'Open', votes: 145, solutions: [], comments: [] }
];

export const getChallenges = async () => {
  return new Promise(resolve => setTimeout(() => resolve([...challenges]), 300));
};

export const getChallengeById = async (id) => {
  return new Promise(resolve => {
    const challenge = challenges.find(c => c.id === Number(id));
    resolve(challenge || null);
  });
};

export const submitChallenge = async (challengeData) => {
  const newChallenge = {
    id: Date.now(),
    ...challengeData,
    status: 'Open',
    votes: 0,
    solutions: [],
    comments: []
  };
  challenges = [newChallenge, ...challenges];
  return new Promise(resolve => setTimeout(() => resolve(newChallenge), 300));
};

export const voteChallenge = async (challengeId) => {
  challenges = challenges.map(c => 
    c.id === Number(challengeId) ? { ...c, votes: c.votes + 1 } : c
  );
  return new Promise(resolve => setTimeout(() => resolve({ success: true }), 200));
};

export const submitSolution = async (challengeId, solutionData) => {
  const newSolution = {
    id: Date.now(),
    text: solutionData.text,
    author: `Solver${Math.floor(Math.random() * 100)}`
  };
  challenges = challenges.map(c =>
    c.id === Number(challengeId)
      ? { ...c, solutions: [...c.solutions, newSolution] }
      : c
  );
  return new Promise(resolve => setTimeout(() => resolve(newSolution), 300));
};

export const addComment = async (challengeId, commentData) => {
  const newComment = {
    id: Date.now(),
    text: commentData.text,
    timestamp: new Date().toISOString()
  };
  challenges = challenges.map(c =>
    c.id === Number(challengeId)
      ? { ...c, comments: [...c.comments, newComment] }
      : c
  );
  return new Promise(resolve => setTimeout(() => resolve(newComment), 200));
};

const api = {
  getChallenges,
  getChallengeById,
  submitChallenge,
  voteChallenge,
  submitSolution,
  addComment
};

export default api;
