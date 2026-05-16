import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreatePaymentForm } from './CreatePaymentForm';

describe('CreatePaymentForm', () => {
  it('submits entered payment values', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<CreatePaymentForm onSubmit={onSubmit} />);

    await user.clear(screen.getByLabelText(/Customer ID/i));
    await user.type(screen.getByLabelText(/Customer ID/i), 'new-customer');
    await user.clear(screen.getByLabelText(/Amount/i));
    await user.type(screen.getByLabelText(/Amount/i), '1250');
    await user.click(screen.getByRole('button', { name: /Request approval/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      customerId: 'new-customer',
      merchantId: 'merchant-1',
      amount: '1250',
      instalments: '4',
    });
  });
});
