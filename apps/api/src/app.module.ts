import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { PaymentsController } from './payments.controller';
import { EventBus } from './events/event-bus';
import { LocalEventBus } from './events/local-event-bus';
import { PaymentsRepository } from './payments.repository';
import { InMemoryPaymentsRepository } from './in-memory-payments.repository';
import { PaymentsService } from './payments.service';
import { RiskService } from './risk.service';
import { InstalmentService } from './instalment.service';
import { PaymentRequestedHandler } from './events/payment-requested.handler';
import { RiskDecisionHandler } from './events/risk-decision.handler';

@Module({
  controllers: [HealthController, PaymentsController],
  providers: [
    PaymentsService,
    RiskService,
    InstalmentService,
    PaymentRequestedHandler,
    RiskDecisionHandler,
    { provide: EventBus, useClass: LocalEventBus },
    { provide: PaymentsRepository, useClass: InMemoryPaymentsRepository },
  ],
})
export class AppModule {}
