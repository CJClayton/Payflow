import { RiskService } from './risk.service';
import { Payment } from '@payflow/shared';

const basePayment: Payment = {
  id: 'pay-1',
  customerId: 'cust-100',
  merchantId: 'merchant-1',
  amount: 200,
  currency: 'GBP',
  instalments: 4,
  status: 'PENDING',
  createdAt: '2026-01-01T00:00:00.000Z',
};

describe('RiskService', () => {
  const service = new RiskService();

  it('approves a low value known customer payment', () => {
    expect(service.evaluate(basePayment)).toEqual({ approved: true, riskScore: 10 });
  });

  it('rejects a high value unknown customer with too many instalments', () => {
    const decision = service.evaluate({
      ...basePayment,
      customerId: 'new-customer',
      amount: 1500,
      instalments: 8,
    });

    expect(decision.approved).toBe(false);
    expect(decision.riskScore).toBe(100);
    expect(decision.reason).toContain('amount exceeds £1,000');
    expect(decision.reason).toContain('more than 6 instalments');
    expect(decision.reason).toContain('unknown customer');
  });
});
