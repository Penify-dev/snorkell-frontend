import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { ChangeEvent, useState } from 'react';

type UPIFormProps = {
  setSubmitTrigger: (prev: boolean) => void;
};

export const UPIForm = ({ setSubmitTrigger }: UPIFormProps) => {
  const [upiID, setUpiID] = useState<string>('');

  const handleUpiIDChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUpiID(event.target.value);
  };

  const handleFormSubmit = () => {
    localStorage.setItem('save-upi-id', upiID);
    setSubmitTrigger(true);
  };

  return (
    <BaseForm name="couponPaymentForm" onFinish={handleFormSubmit}>
      <BaseForm.Item
        label="Enter UPI ID"
        name="fieldName"
        rules={[
          {
            message: 'Not a valid UPI ID',
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          },
        ]}
      >
        <BaseInput value={upiID} onChange={handleUpiIDChange} />
      </BaseForm.Item>

      <BaseForm.Item>
        <BaseButton type="primary" htmlType="submit">
          Send
        </BaseButton>
      </BaseForm.Item>
    </BaseForm>
  );
};
