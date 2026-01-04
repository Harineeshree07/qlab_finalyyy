import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';

test('keyboard users can tab through nav links in order', async () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  const dashboard = screen.getByRole('link', { name: /Dashboard/i });
  const challenges = screen.getByRole('link', { name: /Challenges/i });
  const challengeRoom = screen.getByRole('link', { name: /Challenge Room/i });
  const about = screen.getByRole('link', { name: /About/i });

  // Move focus into the document, then tab to the first link
  await userEvent.tab();
  expect(document.activeElement).toBe(dashboard);

  await userEvent.tab();
  expect(document.activeElement).toBe(challenges);

  await userEvent.tab();
  expect(document.activeElement).toBe(challengeRoom);

  await userEvent.tab();
  expect(document.activeElement).toBe(about);
});