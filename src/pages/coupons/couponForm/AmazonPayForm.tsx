import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseNotification } from '@app/components/common/BaseNotification/BaseNotification';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { ChangeEvent, useState } from 'react';

type AmazonPayFormProps = {
  setSubmitTrigger: (prev: boolean) => void;
};

export const AmazonPayForm = ({ setSubmitTrigger }: AmazonPayFormProps) => {
  const [amazonID, setAmazonID] = useState<string>('');

  const handleAmazonIDChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAmazonID(event.target.value);
  };

  const handleFormSubmit = () => {
    localStorage.setItem('save-amazon-id', amazonID);
    setSubmitTrigger(true);
  };

  return (
    <BaseForm name="couponPaymentForm" onFinish={handleFormSubmit}>
      <BaseForm.Item
        label="Enter Email for Amazon Coupon"
        name="fieldName"
        rules={[
          {
            message: 'Not a valid Email',
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9._%+-]+$/,
          },
        ]}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BaseInput
            value={amazonID}
            onChange={handleAmazonIDChange}
            style={{ flex: 1, marginRight: '8px' }}
            placeholder="info@snorkell.ai"
          />
          <BaseButton type="primary" htmlType="submit">
            Submit
          </BaseButton>
        </div>
      </BaseForm.Item>
      <BaseNotification type="info" title="The redeemed amount will be sent to the above email." />
    </BaseForm>
  );
};
