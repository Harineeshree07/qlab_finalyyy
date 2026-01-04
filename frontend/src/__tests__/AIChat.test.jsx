import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AIChat from '../components/AIChat';

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

test('opens panel and sends a message', async () => {
  render(<AIChat />);
  const toggle = screen.getByRole('button', { name: /open ai chat/i });
  fireEvent.click(toggle);

  const textarea = screen.getByLabelText(/message to ai/i);
  fireEvent.change(textarea, { target: { value: 'Hello' } });

  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ reply: 'Hi there!' }) });

  const sendBtn = screen.getByRole('button', { name: /send/i });
  fireEvent.click(sendBtn);

  await waitFor(() => expect(global.fetch).toHaveBeenCalled());
  expect(await screen.findByText(/hi there!/i)).toBeInTheDocument();
});