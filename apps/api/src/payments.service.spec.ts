import { LocalEventBus } from './events/local-event-bus';
import { PaymentRequestedHandler } from './events/payment-requested.handler';
import { RiskDecisionHandler } from './events/risk-decision.handler';
import { InMemoryPaymentsRepository } from './in-memory-payments.repository';
import { InstalmentService } from './instalment.service';
import { PaymentsService } from './payments.service';
import { RiskService } from './risk.service';

describe('PaymentsService', () => {
  function createService() {
    const eventBus = new LocalEventBus();
    const repository = new InMemoryPaymentsRepository();
    const riskService = new RiskService();
    const instalmentService = new InstalmentService();

    new PaymentRequestedHandler(eventBus, riskService).onModuleInit();
    new RiskDecisionHandler(eventBus, repository, instalmentService).onModuleInit();

    return new PaymentsService(repository, eventBus);
  }

  it('creates a payment and approves low risk requests through event handlers', async () => {
    const service = createService();

    const payment = await service.createPayment({
      customerId: 'cust-100',
      merchantId: 'merchant-1',
      amount: 400,
      currency: 'GBP',
      instalments: 4,
    });

    expect(payment.status).toBe('APPROVED');
    expect(payment.riskScore).toBe(20);
    expect(payment.instalmentSchedule).toHaveLength(4);
  });

  it('rejects high risk requests', async () => {
    const service = createService();

    const payment = await service.createPayment({
      customerId: 'unknown',
      merchantId: 'merchant-1',
      amount: 1800,
      currency: 'GBP',
      instalments: 8,
    });

    expect(payment.status).toBe('REJECTED');
    expect(payment.instalmentSchedule).toHaveLength(0);
    expect(payment.rejectionReason).toContain('unknown customer');
  });
});
