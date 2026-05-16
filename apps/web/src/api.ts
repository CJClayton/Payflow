import { CreatePaymentRequest, Payment, PaymentWithInstalments } from '@payflow/shared';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '/api';

export async function listPayments(): Promise<Payment[]> {
  const response = await fetch(`${apiBaseUrl}/payments`);
  if (!response.ok) {
    throw new Error('Unable to load payments');
  }
  return response.json();
}

export async function getPayment(id: string): Promise<PaymentWithInstalments> {
  const response = await fetch(`${apiBaseUrl}/payments/${id}`);
  if (!response.ok) {
    throw new Error('Unable to load payment');
  }
  return response.json();
}

export async function createPayment(request: CreatePaymentRequest): Promise<PaymentWithInstalments> {
  const response = await fetch(`${apiBaseUrl}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) {
    throw new Error('Unable to create payment');
  }
  return response.json();
}
