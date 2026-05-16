import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreatePaymentRequest, Payment, PaymentWithInstalments } from '@payflow/shared';
import { EventBus } from './events/event-bus';
import { PaymentsRepository } from './payments.repository';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly repository: PaymentsRepository,
    private readonly eventBus: EventBus,
  ) {}

  async createPayment(request: CreatePaymentRequest): Promise<PaymentWithInstalments> {
    const payment: Payment = {
      id: randomUUID(),
      customerId: request.customerId,
      merchantId: request.merchantId,
      amount: request.amount,
      currency: 'GBP',
      instalments: request.instalments,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    await this.repository.create(payment);
    await this.eventBus.publish({ type: 'PaymentRequested', payment });
    return this.getPayment(payment.id);
  }

  async listPayments(): Promise<Payment[]> {
    return this.repository.findAll();
  }

  async getPayment(id: string): Promise<PaymentWithInstalments> {
    const payment = await this.repository.findById(id);
    if (!payment) {
      throw new NotFoundException(`Payment ${id} was not found`);
    }

    return {
      ...payment,
      instalmentSchedule: await this.repository.findInstalments(id),
    };
  }
}
