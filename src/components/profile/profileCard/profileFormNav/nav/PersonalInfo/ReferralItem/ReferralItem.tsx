import { getReferalID } from '@app/api/common.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { useFeedback } from '@app/hooks/useFeedback';
import { setUser } from '@app/store/slices/userSlice';
import { Flex } from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type ReferralItemProps = {
  referredById?: number | null;
  handleReferredCol: () => void;
  setFieldsChanged: (prev: boolean) => void;
};

export const ReferralItem: React.FC<ReferralItemProps> = ({ referredById, handleReferredCol, setFieldsChanged }) => {
  const { t } = useTranslation();

  const [input, setInput] = useState(referredById?.toString() || '');
  const [isDisabled, setIsDisabled] = useState(referredById != null);

  const dispatch = useAppDispatch();
  const { notification } = useFeedback();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isDisabled) {
      setInput(e.target.value);
    }
  };

  const hanleInputSubmit = () => {
    if (input && !isDisabled) {
      const referralIDNum = parseInt(input, 10);

      if (!isNaN(referralIDNum)) {
        getReferalID(referralIDNum)
          .then((resp) => {
            const { status_code, detail } = resp;

            if (status_code === 400 && detail === 'You are already referred by someone') {
              notification.error({ message: detail });
            } else {
              dispatch(setUser(resp));
              setInput(referralIDNum.toString());
              setIsDisabled(true);
              handleReferredCol();
              setFieldsChanged(false);
              notification.success({ message: 'The coupon has been sent to your referrer' });
            }
          })
          .catch(() => {
            notification.error({ message: 'Failed to process referral ID' });
          });
      }
    }
  };

  return (
    <>
      <BaseButtonsForm.Item
        name="referredBy"
        label={t('profilePage.heading.referredBy')}
        rules={[
          {
            validator: (_, value) => {
              if (!value || /^\d+$/.test(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Please input a valid referral ID / user ID'));
            },
          },
        ]}
      >
        <Flex align="center" gap="12px">
          <BaseInput value={input} onChange={handleInputChange} disabled={isDisabled} />

          {!isDisabled && <BaseButton onClick={hanleInputSubmit}>Submit</BaseButton>}
        </Flex>
      </BaseButtonsForm.Item>
    </>
  );
};
