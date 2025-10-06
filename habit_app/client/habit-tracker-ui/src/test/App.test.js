import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import axios from 'axios';

jest.mock('axios');

test('renders and logs in', async () => {
  // Mock the login response
  axios.post.mockResolvedValue({
    data: { access_token: 'test_token' },
  });

  // Mock the habits response
  axios.get.mockResolvedValue({
    data: {
      habit_data: [
        { habit_id: 1, habit_title: 'Test Habit 1', habit_action: [] },
        { habit_id: 2, habit_title: 'Test Habit 2', habit_action: [] },
      ],
    },
  });

  render(<App />);

  // App starts on a page with a login link, find it and click it
  const loginLink = screen.getByRole('link', { name: /login/i });
  await userEvent.click(loginLink);

  // Now we should be on the login page, find the form fields
  const usernameInput = await screen.findByLabelText(/username/i);
  const passwordInput = await screen.findByLabelText(/password/i);
  const submitButton = screen.getByRole('button', { name: /submit/i });

  // Fill out the form and submit
  await userEvent.type(usernameInput, 'www');
  await userEvent.type(passwordInput, 'xxx');
  await userEvent.click(submitButton);

  // After login, we should be on the home page and see the habit table
  const habitTable = await screen.findByRole('table');
  expect(habitTable).toBeInTheDocument();

  // Check if the mocked habits are rendered
  const habit1 = await screen.findByText('Test Habit 1');
  const habit2 = await screen.findByText('Test Habit 2');
  expect(habit1).toBeInTheDocument();
  expect(habit2).toBeInTheDocument();
});