import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('Portfolio App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  test('renders main landmarks without personal photos', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /lucas eneas/i })).toBeInTheDocument();
    expect(screen.queryByAltText(/foto de perfil/i)).not.toBeInTheDocument();
    expect(screen.queryByAltText(/ilustração de contato/i)).not.toBeInTheDocument();
  });

  test('toggles between Portuguese and English languages and updates document title', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument();
    expect(document.title).toBe('Portfólio | Lucas Eneas');

    const langButton = screen.getByRole('button', { name: /mudar idioma para inglês/i });
    fireEvent.click(langButton);

    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(document.title).toBe('Portfolio | Lucas Eneas');
  });

  test('toggles between dark and light themes', () => {
    render(<App />);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    const themeButton = screen.getByRole('button', { name: /ativar tema claro/i });
    fireEvent.click(themeButton);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  test('switches job experience tabs via React state', () => {
    render(<App />);

    const quanteamTab = screen.getByRole('tab', { name: /quanteam/i });
    fireEvent.click(quanteamTab);

    expect(quanteamTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/java 17 e spring boot 3\.5\.5/i)).toBeInTheDocument();
  });

  test('opens and closes certificate lightbox modal with Escape key', () => {
    render(<App />);

    const viewButtons = screen.getAllByRole('button', { name: /ver certificado/i });
    fireEvent.click(viewButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('displays GitHub and LinkedIn links in Contact without Quick Links section', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /github\.com\/lucaseneas/i })).toHaveAttribute(
      'href',
      'https://github.com/lucaseneas'
    );
    expect(screen.getByRole('link', { name: /linkedin\.com\/in\/lucas-eneas/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/lucas-eneas'
    );
    expect(screen.queryByText(/acesso rápido/i)).not.toBeInTheDocument();
  });

  test('opens and closes mobile navigation drawer cleanly', () => {
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: /abrir menu de navegação/i });
    const drawer = document.getElementById('mobile-navigation-drawer');

    expect(drawer).toHaveAttribute('aria-hidden', 'true');
    expect(toggleButton.closest('header')).not.toContainElement(drawer);

    fireEvent.click(toggleButton);
    expect(drawer).toHaveAttribute('aria-hidden', 'false');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
  });
});
