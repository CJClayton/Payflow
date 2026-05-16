import { PaymentWithInstalments } from '@payflow/shared';

interface Props {
  payment?: PaymentWithInstalments;
}

export function PaymentDetail({ payment }: Props) {
  if (!payment) {
    return (
      <section className="panel detail-panel">
        <h2>Payment detail</h2>
        <p>Select a payment to see risk and instalments.</p>
      </section>
    );
  }

  return (
    <section className="panel detail-panel">
      <h2>Payment detail</h2>
      <dl className="meta-grid">
        <div>
          <dt>Status</dt>
          <dd className={`badge badge-${payment.status.toLowerCase()}`}>{payment.status}</dd>
        </div>
        <div>
          <dt>Risk score</dt>
          <dd>{payment.riskScore ?? 'Pending'}</dd>
        </div>
        <div>
          <dt>Amount</dt>
          <dd>£{payment.amount.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Instalments</dt>
          <dd>{payment.instalments}</dd>
        </div>
      </dl>

      {payment.rejectionReason ? <p className="alert">{payment.rejectionReason}</p> : null}

      <h3>Schedule</h3>
      {payment.instalmentSchedule.length === 0 ? (
        <p>No schedule created.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Due date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {payment.instalmentSchedule.map((instalment) => (
              <tr key={instalment.instalmentNumber}>
                <td>{instalment.instalmentNumber}</td>
                <td>{instalment.dueDate}</td>
                <td>£{instalment.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
