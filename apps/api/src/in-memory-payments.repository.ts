import { Injectable } from '@nestjs/common';
import { Instalment, Payment, PaymentStatus } from '@payflow/shared';
import { PaymentsRepository } from './payments.repository';

@Injectable()
export class InMemoryPaymentsRepository extends PaymentsRepository {
  private readonly payments = new Map<string, Payment>();
  private readonly schedules = new Map<string, Instalment[]>();

  async create(payment: Payment): Promise<Payment> {
    this.payments.set(payment.id, payment);
    return payment;
  }

  async findAll(): Promise<Payment[]> {
    return [...this.payments.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async findById(id: string): Promise<Payment | undefined> {
    return this.payments.get(id);
  }

  async updateStatus(
    id: string,
    status: PaymentStatus,
    riskScore: number,
    rejectionReason?: string,
  ): Promise<Payment | undefined> {
    const payment = this.payments.get(id);
    if (!payment) {
      return undefined;
    }

    const updated: Payment = {
      ...payment,
      status,
      riskScore,
      rejectionReason,
    };
    this.payments.set(id, updated);
    return updated;
  }

  async saveInstalments(paymentId: string, instalments: Instalment[]): Promise<void> {
    this.schedules.set(paymentId, instalments);
  }

  async findInstalments(paymentId: string): Promise<Instalment[]> {
    return this.schedules.get(paymentId) ?? [];
  }
}
