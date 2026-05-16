import { Instalment, Payment, PaymentStatus } from '@payflow/shared';

export abstract class PaymentsRepository {
  abstract create(payment: Payment): Promise<Payment>;
  abstract findAll(): Promise<Payment[]>;
  abstract findById(id: string): Promise<Payment | undefined>;
  abstract updateStatus(
    id: string,
    status: PaymentStatus,
    riskScore: number,
    rejectionReason?: string,
  ): Promise<Payment | undefined>;
  abstract saveInstalments(paymentId: string, instalments: Instalment[]): Promise<void>;
  abstract findInstalments(paymentId: string): Promise<Instalment[]>;
}
