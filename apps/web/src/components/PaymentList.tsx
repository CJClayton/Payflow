import { Payment } from '@payflow/shared';

interface Props {
  payments: Payment[];
  isLoading: boolean;
  onSelectPayment: (id: string) => void;
}

export function PaymentList({ payments, isLoading, onSelectPayment }: Props) {
  return (
    <section className="panel list-panel">
      <h2>Payments</h2>
      {isLoading ? <p>Loading payments...</p> : null}
      {!isLoading && payments.length === 0 ? <p>No payments yet.</p> : null}
      <div className="payment-list">
        {payments.map((payment) => (
          <button className="payment-row" key={payment.id} onClick={() => onSelectPayment(payment.id)} type="button">
            <span>
              <strong>{payment.customerId}</strong>
              <small>{payment.id}</small>
            </span>
            <span>£{payment.amount.toFixed(2)}</span>
            <span className={`badge badge-${payment.status.toLowerCase()}`}>{payment.status}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
