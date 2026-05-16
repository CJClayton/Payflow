import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PaymentList } from './PaymentList';

describe('PaymentList', () => {
  it('renders payments and handles selection', async () => {
    const user = userEvent.setup();
    const onSelectPayment = vi.fn();

    render(
      <PaymentList
        isLoading={false}
        onSelectPayment={onSelectPayment}
        payments={[
          {
            id: 'pay-1',
            customerId: 'cust-100',
            merchantId: 'merchant-1',
            amount: 400,
            currency: 'GBP',
            instalments: 4,
            status: 'APPROVED',
            riskScore: 20,
            createdAt: '2026-01-01T00:00:00.000Z',
          },
        ]}
      />,
    );

    expect(screen.getByText('cust-100')).toBeInTheDocument();
    expect(screen.getByText('£400.00')).toBeInTheDocument();
    expect(screen.getByText('APPROVED')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /cust-100/i }));
    expect(onSelectPayment).toHaveBeenCalledWith('pay-1');
  });

  it('shows an empty state', () => {
    render(<PaymentList isLoading={false} onSelectPayment={vi.fn()} payments={[]} />);
    expect(screen.getByText('No payments yet.')).toBeInTheDocument();
  });
});
