import { test, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './app';

test('renders employee list', () => {
  render(<App />);
  expect(screen.getByText('Matin')).toBeInTheDocument();
  expect(screen.getByText('Zaheer')).toBeInTheDocument();
  expect(screen.getByText(/Employs of NO.22 Company/i)).toBeInTheDocument();
});

test('filters employees by search', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Search for Employs/i);
  fireEvent.change(input, { target: { value: 'Matin' } });
  expect(screen.getByText('Matin')).toBeInTheDocument();
  expect(screen.queryByText('Zaheer')).not.toBeInTheDocument();
});

test('shows message when no employee matches search', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Search for Employs/i);
  fireEvent.change(input, { target: { value: 'zzzznope' } });
  expect(screen.getByText(/No employees found/i)).toBeInTheDocument();
});
