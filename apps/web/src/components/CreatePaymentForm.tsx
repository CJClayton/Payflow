import { FormEvent, useState } from 'react';

export interface FormValues {
  customerId: string;
  merchantId: string;
  amount: string;
  instalments: string;
}

interface Props {
  onSubmit: (values: FormValues) => Promise<void> | void;
}

const defaultValues: FormValues = {
  customerId: 'cust-100',
  merchantId: 'merchant-1',
  amount: '400',
  instalments: '4',
};

export function CreatePaymentForm({ onSubmit }: Props) {
  const [values, setValues] = useState(defaultValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(values);
      setValues(defaultValues);
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Create payment</h2>
      <label>
        Customer ID
        <input value={values.customerId} onChange={(event) => updateField('customerId', event.target.value)} required />
      </label>
      <label>
        Merchant ID
        <input value={values.merchantId} onChange={(event) => updateField('merchantId', event.target.value)} required />
      </label>
      <label>
        Amount
        <input
          value={values.amount}
          onChange={(event) => updateField('amount', event.target.value)}
          min="1"
          step="0.01"
          type="number"
          required
        />
      </label>
      <label>
        Instalments
        <input
          value={values.instalments}
          onChange={(event) => updateField('instalments', event.target.value)}
          min="1"
          max="12"
          type="number"
          required
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Request approval'}
      </button>
    </form>
  );
}
