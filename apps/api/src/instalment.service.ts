import { Injectable } from '@nestjs/common';
import { Instalment, Payment } from '@payflow/shared';

@Injectable()
export class InstalmentService {
  generateSchedule(payment: Payment, startDate = new Date()): Instalment[] {
    const baseAmountInPence = Math.floor((payment.amount * 100) / payment.instalments);
    const remainder = Math.round(payment.amount * 100) - baseAmountInPence * payment.instalments;
    const startYear = startDate.getUTCFullYear();
    const startMonth = startDate.getUTCMonth();
    const startDay = startDate.getUTCDate();

    return Array.from({ length: payment.instalments }, (_, index) => {
      const dueDate = new Date(Date.UTC(startYear, startMonth + index + 1, startDay));
      const amountInPence = baseAmountInPence + (index < remainder ? 1 : 0);

      return {
        paymentId: payment.id,
        instalmentNumber: index + 1,
        amount: amountInPence / 100,
        currency: payment.currency,
        dueDate: dueDate.toISOString().slice(0, 10),
      };
    });
  }
}
