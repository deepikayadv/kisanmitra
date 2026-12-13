import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home.jsx';

test('shows the KisanMitra home page heading', () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /farming decisions/i })).toBeInTheDocument();
  expect(screen.getByText(/what you can do with kisanmitra/i)).toBeInTheDocument();
});
