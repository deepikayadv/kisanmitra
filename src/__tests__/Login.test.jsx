import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import { FarmerProvider } from '../context/FarmerContext.jsx';

test('shows the farmer login form and demo account details', () => {
  render(
    <FarmerProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </FarmerProvider>
  );

  expect(screen.getByRole('heading', { name: /farmer login & registration/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /login to kisanmitra/i })).toBeInTheDocument();
  expect(screen.getByText(/9876543210 \/ farmer123/i)).toBeInTheDocument();
});
