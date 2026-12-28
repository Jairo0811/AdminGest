// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

const apiMock = vi.fn();
vi.mock('../api/client', () => ({ api: (...args: unknown[]) => apiMock(...args) }));
import { ForgotPasswordPage } from './ForgotPasswordPage';

afterEach(() => {
  cleanup();
  apiMock.mockReset();
});

describe('ForgotPasswordPage', () => {
  it('clears the submitted form after the asynchronous request succeeds', async () => {
    apiMock.mockResolvedValue({
      message: 'Si existe una cuenta asociada, recibirás un enlace de recuperación.',
    });
    render(
      <MemoryRouter>
        <ForgotPasswordPage />
      </MemoryRouter>,
    );

    const email = screen.getByRole('textbox', { name: 'Correo electrónico' }) as HTMLInputElement;
    fireEvent.change(email, { target: { value: 'ana@example.test' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar enlace' }));

    expect(await screen.findByText(/Si existe una cuenta asociada/)).toBeInTheDocument();
    expect(email.value).toBe('');
    expect(apiMock).toHaveBeenCalledTimes(1);
  });
});
