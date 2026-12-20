import { render } from '@testing-library/react';
import App from './App';
import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeProvider } from './context/ThemeContext';
import './__mocks__/intersectionObserverMock'; //# observer errors if not mocking this "observer.disconnect is not a function"

const renderApp = () =>
  render(
    <ThemeProvider>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </ThemeProvider>
  );

test('expect to pass', () => {
  expect(true).toBeTruthy();
});

test('renders the Home navigation link', () => {
  const { getByRole } = renderApp();
  expect(getByRole('link', { name: 'Home' })).toBeInTheDocument();
});

test('renders the Cats navigation link', () => {
  const { getByRole } = renderApp();
  expect(getByRole('link', { name: 'Cats' })).toBeInTheDocument();
});
