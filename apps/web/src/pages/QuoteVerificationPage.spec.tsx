// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

const apiMock = vi.fn();
vi.mock('../api/client', () => ({
  api: (...args: unknown[]) => apiMock(...args),
  ApiError: class ApiError extends Error {
    constructor(public status: number) {
      super('API error');
    }
  },
}));
import { QuoteVerificationPage } from './QuoteVerificationPage';

const quote = {
  valid: true,
  publicCode: 'a',
  number: 'COT-001',
  status: 'SENT',
  issueDate: '2026-12-27T00:00:00Z',
  validUntil: '2026-12-30T00:00:00Z',
  subtotal: 100,
  discount: 0,
  tax: 18,
  total: 118,
  company: { name: 'Empresa de prueba' },
  customer: { name: 'Cliente de prueba' },
};

function renderQuote() {
  return render(
    <MemoryRouter initialEntries={['/verify/quote/a']}>
      <Link to="/verify/quote/b">Ver otra</Link>
      <Routes>
        <Route path="/verify/quote/:publicCode" element={<QuoteVerificationPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  apiMock.mockReset();
});

describe('QuoteVerificationPage', () => {
  it('shows expiry clearly, without describing the quote as currently valid', async () => {
    apiMock.mockResolvedValue({ ...quote, status: 'EXPIRED' });
    renderQuote();
    expect(await screen.findByText('Cotización vencida')).toBeInTheDocument();
    expect(screen.getByText('Vencida')).toBeInTheDocument();
    expect(screen.queryByText('Documento auténtico')).not.toBeInTheDocument();
  });

  it('never keeps the previous quote visible when navigating to another code', async () => {
    apiMock.mockImplementation((url: string) => {
      if (url.endsWith('/a')) return Promise.resolve(quote);
      return new Promise(() => undefined);
    });
    renderQuote();
    expect(await screen.findByText('COT-001')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Ver otra' }));
    expect(screen.queryByText('COT-001')).not.toBeInTheDocument();
    expect(screen.getByText('Verificando cotización…')).toBeInTheDocument();
  });
});
