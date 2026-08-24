import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Revcomp hero title', () => {
  render(<App />);
  const title = screen.getByRole('heading', { name: 'Revcomp' });
  expect(title).toBeInTheDocument();
});

test('disables the convert button until a sequence is entered', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /convert to reverse complement/i })).toBeDisabled();
});
