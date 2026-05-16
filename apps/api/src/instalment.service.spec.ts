import { InstalmentService } from './instalment.service';
import { Payment } from '@payflow/shared';

describe('InstalmentService', () => {
  const service = new InstalmentService();
  const payment: Payment = {
    id: 'pay-1',
    customerId: 'cust-100',
    merchantId: 'merchant-1',
    amount: 400,
    currency: 'GBP',
    instalments: 4,
    status: 'APPROVED',
    createdAt: '2026-01-01T00:00:00.000Z',
  };

  it('generates equal monthly instalments', () => {
    const schedule = service.generateSchedule(payment, new Date('2026-01-15T00:00:00.000Z'));

    expect(schedule).toEqual([
      { paymentId: 'pay-1', instalmentNumber: 1, amount: 100, currency: 'GBP', dueDate: '2026-02-15' },
      { paymentId: 'pay-1', instalmentNumber: 2, amount: 100, currency: 'GBP', dueDate: '2026-03-15' },
      { paymentId: 'pay-1', instalmentNumber: 3, amount: 100, currency: 'GBP', dueDate: '2026-04-15' },
      { paymentId: 'pay-1', instalmentNumber: 4, amount: 100, currency: 'GBP', dueDate: '2026-05-15' },
    ]);
  });

  it('keeps pennies balanced when amount does not divide evenly', () => {
    const total = service
      .generateSchedule({ ...payment, amount: 100, instalments: 3 }, new Date('2026-01-01T00:00:00.000Z'))
      .reduce((sum, instalment) => sum + instalment.amount, 0);

    expect(total).toBeCloseTo(100);
  });
});
