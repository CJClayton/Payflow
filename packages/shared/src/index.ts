export type PaymentStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type Currency = 'GBP';

export interface Payment {
  id: string;
  customerId: string;
  merchantId: string;
  amount: number;
  currency: Currency;
  instalments: number;
  status: PaymentStatus;
  riskScore?: number;
  rejectionReason?: string;
  createdAt: string;
}

export interface Instalment {
  paymentId: string;
  instalmentNumber: number;
  amount: number;
  currency: Currency;
  dueDate: string;
}

export interface PaymentWithInstalments extends Payment {
  instalmentSchedule: Instalment[];
}

export interface CreatePaymentRequest {
  customerId: string;
  merchantId: string;
  amount: number;
  currency: Currency;
  instalments: number;
}

export interface RiskDecision {
  approved: boolean;
  riskScore: number;
  reason?: string;
}

export type DomainEvent =
  | { type: 'PaymentRequested'; payment: Payment }
  | { type: 'RiskApproved'; paymentId: string; riskScore: number }
  | { type: 'RiskRejected'; paymentId: string; riskScore: number; reason: string }
  | { type: 'InstalmentScheduleCreated'; paymentId: string; instalments: Instalment[] };
