import { useEffect, useState } from 'react';
import { Payment, PaymentWithInstalments } from '@payflow/shared';
import { createPayment, getPayment, listPayments } from './api';
import { CreatePaymentForm, FormValues } from './components/CreatePaymentForm';
import { PaymentDetail } from './components/PaymentDetail';
import { PaymentList } from './components/PaymentList';

export function App() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentWithInstalments | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  async function refreshPayments() {
    setIsLoading(true);
    try {
      setPayments(await listPayments());
      setError(undefined);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void refreshPayments();
  }, []);

  async function handleCreatePayment(values: FormValues) {
    const payment = await createPayment({
      customerId: values.customerId,
      merchantId: values.merchantId,
      amount: Number(values.amount),
      currency: 'GBP',
      instalments: Number(values.instalments),
    });

    await refreshPayments();
    setSelectedPayment(payment);
  }

  async function handleSelectPayment(id: string) {
    setSelectedPayment(await getPayment(id));
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">BNPL simulator</p>
          <h1>PayFlow</h1>
        </div>
        <div className="health">Local event-driven payments</div>
      </header>

      {error ? <div className="alert">{error}</div> : null}

      <section className="dashboard">
        <CreatePaymentForm onSubmit={handleCreatePayment} />
        <PaymentList payments={payments} isLoading={isLoading} onSelectPayment={handleSelectPayment} />
        <PaymentDetail payment={selectedPayment} />
      </section>
    </main>
  );
}
