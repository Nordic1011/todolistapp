import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('add and clear todo', () => {
  render(<App />);

  const descriptionInput = screen.getByPlaceholderText('Description');
  const dateInput = screen.getByPlaceholderText('Date');
  const statusInput = screen.getByPlaceholderText('Status');
  
  fireEvent.change(descriptionInput, { target: { value: 'Test task' } });
  fireEvent.change(dateInput, { target: { value: '2026-01-14' } });
  fireEvent.change(statusInput, { target: { value: 'Pending' } });

  fireEvent.click(screen.getByText('Add'));

  expect(screen.getByText('Test task')).toBeInTheDocument();
  expect(screen.getByText('2026-01-14')).toBeInTheDocument();
  expect(screen.getByText('Pending')).toBeInTheDocument();

  fireEvent.click(screen.getByText('Clear'));

  expect(screen.queryByText('Test task')).not.toBeInTheDocument();
  expect(screen.queryByText('2026-01-14')).not.toBeInTheDocument();
  expect(screen.queryByText('Pending')).not.toBeInTheDocument();
});
