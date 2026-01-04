import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChallengeCard from '../components/ChallengeCard';

const sample = {
  id: 42,
  title: 'Test Challenge',
  cat: 'Test',
  status: 'Open',
  votes: 5,
  solutions: [{ id: 1, text: 'Test solution' }]
};

test('renders challenge card with data', () => {
  render(<ChallengeCard challenge={sample} />);
  expect(screen.getByText(/test challenge/i)).toBeInTheDocument();
  expect(screen.getByText(/5 votes/i)).toBeInTheDocument();
  expect(screen.getByText(/latest solution/i)).toBeInTheDocument();
});

test('buttons do not throw when handlers are missing', async () => {
  render(<ChallengeCard challenge={sample} />);
  // use direct userEvent.click to avoid relying on setup()
  await userEvent.click(screen.getByRole('button', { name: /upvote test challenge/i }));
  await userEvent.click(screen.getByRole('button', { name: /add solution to test challenge/i }));
  // If no error thrown, test passes
  expect(true).toBe(true);
});

test('calls handlers when provided', async () => {
  const onVote = jest.fn();
  const onAddSolution = jest.fn();
  render(<ChallengeCard challenge={sample} onVote={onVote} onAddSolution={onAddSolution} />);
  await userEvent.click(screen.getByRole('button', { name: /upvote test challenge/i }));
  await userEvent.click(screen.getByRole('button', { name: /add solution to test challenge/i }));
  expect(onVote).toHaveBeenCalledWith(sample.id);
  expect(onAddSolution).toHaveBeenCalledWith(sample.id);
});