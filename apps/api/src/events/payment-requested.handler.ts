import { Injectable, OnModuleInit } from '@nestjs/common';
import { EventBus } from './event-bus';
import { RiskService } from '../risk.service';

@Injectable()
export class PaymentRequestedHandler implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBus,
    private readonly riskService: RiskService,
  ) {}

  onModuleInit(): void {
    this.eventBus.subscribe('PaymentRequested', async (event) => {
      const decision = this.riskService.evaluate(event.payment);

      if (decision.approved) {
        await this.eventBus.publish({
          type: 'RiskApproved',
          paymentId: event.payment.id,
          riskScore: decision.riskScore,
        });
        return;
      }

      await this.eventBus.publish({
        type: 'RiskRejected',
        paymentId: event.payment.id,
        riskScore: decision.riskScore,
        reason: decision.reason ?? 'risk threshold exceeded',
      });
    });
  }
}
