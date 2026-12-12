import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';

describe('Frontend setup smoke tests', () => {
  it('renders the application shell heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Event Ticket Booking System/i }),
    ).toBeInTheDocument();
  });
});
