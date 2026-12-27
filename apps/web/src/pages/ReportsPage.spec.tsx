// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const apiMock = vi.fn();
vi.mock('../api/client', () => ({ api: (...args: unknown[]) => apiMock(...args) }));
import { ReportsPage } from './ReportsPage';

afterEach(() => {
  cleanup();
  apiMock.mockReset();
});

describe('ReportsPage', () => {
  it('shows a retryable error instead of misleading zero metrics on an API failure', async () => {
    apiMock.mockRejectedValueOnce(new Error('Sin conexión'));
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <ReportsPage />
      </QueryClientProvider>,
    );

    expect(await screen.findByText('No fue posible cargar los reportes')).toBeInTheDocument();
    expect(screen.getByText('Sin conexión')).toBeInTheDocument();
    expect(screen.queryByText('Oportunidades abiertas')).not.toBeInTheDocument();

    apiMock.mockResolvedValueOnce({
      metrics: {
        newLeads: { value: 2, variation: 0 },
        customers: { value: 3, variation: 0 },
        openOpportunities: { value: 5, variation: 0 },
        pipelineValue: { value: 1000, variation: 0 },
        pendingQuotes: { value: 1, variation: 0 },
        activeProjects: { value: 2, variation: 0 },
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('Oportunidades abiertas')).toBeInTheDocument();
    expect(screen.queryByText('No fue posible cargar los reportes')).not.toBeInTheDocument();
  });
});
