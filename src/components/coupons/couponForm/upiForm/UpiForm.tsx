import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseNotification } from '@app/components/common/BaseNotification/BaseNotification';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { Flex } from 'antd';
import { ChangeEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

type UPIFormProps = {
  setSubmitTrigger: (id: string, couponType: string) => void;
};

export const UPIForm = ({ setSubmitTrigger }: UPIFormProps) => {
  const { t } = useTranslation();
  const [upiID, setUpiID] = useState<string>(localStorage.getItem('save-upi-id') || '');

  const handleUpiIDChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUpiID(event.target.value);
  };

  const handleFormSubmit = () => {
    localStorage.setItem('save-upi-id', upiID);
    setSubmitTrigger(upiID, 'UPI');
  };

  return (
    <BaseForm name="couponPaymentForm" onFinish={handleFormSubmit}>
      <BaseForm.Item
        label={t('coupons.upiPaymentTitle')}
        name="fieldName"
        rules={[
          {
            message: t('coupons.upiValidID'),
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+$/,
          },
        ]}
      >
        <Flex align="center" justify="space-between">
          <BaseInput value={upiID} onChange={handleUpiIDChange} style={{ flex: 1, marginRight: '8px' }} />
          <BaseButton type="primary" htmlType="submit">
            {t('coupons.submit')}
          </BaseButton>
        </Flex>
      </BaseForm.Item>

      <BaseNotification type="info" title={t('coupons.upiSuccess')} />
    </BaseForm>
  );
};
