import { test, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './app';

test('renders employee list', () => {
  render(<App />);
  expect(screen.getByText('Matin')).toBeInTheDocument();
  expect(screen.getByText('Zaheer')).toBeInTheDocument();
  expect(screen.getByText(/Employees of NO.22 Company/i)).toBeInTheDocument();
});

test('filters employees by search', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Search employees/i);
  fireEvent.change(input, { target: { value: 'Matin' } });
  expect(screen.getByText('Matin')).toBeInTheDocument();
  expect(screen.queryByText('Zaheer')).not.toBeInTheDocument();
});

test('shows message when no employee matches search', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Search employees/i);
  fireEvent.change(input, { target: { value: 'zzzznope' } });
  expect(screen.getByText(/No employees found/i)).toBeInTheDocument();
});

test('each card links to its own profile page', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /View Matin's profile/i })).toHaveAttribute('href', '/employee/1');
  expect(screen.getByRole('link', { name: /View Zaheer's profile/i })).toHaveAttribute('href', '/employee/2');
});

test('shows the profile page for the id in the URL', () => {
  window.history.pushState({}, '', '/employee/1');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Matin' })).toBeInTheDocument();
  expect(screen.getAllByText('Manager & software engineer')).toHaveLength(2);
  expect(screen.getByRole('link', { name: /All employees/i })).toHaveAttribute('href', '/');
  window.history.pushState({}, '', '/');
});

test('shows not found for an unknown employee id', () => {
  window.history.pushState({}, '', '/employee/999');
  render(<App />);
  expect(screen.getByText(/Employee not found/i)).toBeInTheDocument();
  window.history.pushState({}, '', '/');
});
