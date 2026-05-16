import { Injectable, OnModuleInit } from '@nestjs/common';
import { EventBus } from './event-bus';
import { InstalmentService } from '../instalment.service';
import { PaymentsRepository } from '../payments.repository';

@Injectable()
export class RiskDecisionHandler implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBus,
    private readonly repository: PaymentsRepository,
    private readonly instalmentService: InstalmentService,
  ) {}

  onModuleInit(): void {
    this.eventBus.subscribe('RiskApproved', async (event) => {
      const payment = await this.repository.updateStatus(event.paymentId, 'APPROVED', event.riskScore);
      if (!payment) {
        return;
      }

      const instalments = this.instalmentService.generateSchedule(payment);
      await this.repository.saveInstalments(payment.id, instalments);
      await this.eventBus.publish({
        type: 'InstalmentScheduleCreated',
        paymentId: payment.id,
        instalments,
      });
    });

    this.eventBus.subscribe('RiskRejected', async (event) => {
      await this.repository.updateStatus(event.paymentId, 'REJECTED', event.riskScore, event.reason);
    });
  }
}
