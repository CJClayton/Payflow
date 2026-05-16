import { Injectable } from '@nestjs/common';
import { Payment, RiskDecision } from '@payflow/shared';

@Injectable()
export class RiskService {
  private readonly knownCustomers = new Set(['cust-100', 'cust-200', 'cust-300']);

  evaluate(payment: Payment): RiskDecision {
    let riskScore = 20;
    const reasons: string[] = [];

    if (payment.amount < 250) {
      riskScore -= 10;
    }

    if (payment.amount > 1000) {
      riskScore += 45;
      reasons.push('amount exceeds £1,000');
    }

    if (payment.instalments > 6) {
      riskScore += 25;
      reasons.push('more than 6 instalments');
    }

    if (!this.knownCustomers.has(payment.customerId)) {
      riskScore += 30;
      reasons.push('unknown customer');
    }

    riskScore = Math.max(0, Math.min(100, riskScore));
    const approved = riskScore < 70;

    return {
      approved,
      riskScore,
      reason: approved ? undefined : reasons.join(', ') || 'risk threshold exceeded',
    };
  }
}
