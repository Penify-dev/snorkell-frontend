import { getReferalID } from '@app/api/auth.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { notificationController } from '@app/controllers/notificationController';
import { useAppDispatch } from '@app/hooks/reduxHooks';
import { setUser } from '@app/store/slices/userSlice';
import { useState } from 'react';

type ReferralItemProps = {
  referralID?: number | null;
  handleReferredCol: () => void;
  setFieldsChanged: (prev: boolean) => void;
};

export const ReferralItem: React.FC<ReferralItemProps> = ({ referralID, handleReferredCol, setFieldsChanged }) => {
  const [inputValue, setInputValue] = useState(referralID?.toString() || '');
  const [isDisabled, setIsDisabled] = useState(referralID != null);

  const dispatch = useAppDispatch();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isDisabled) {
      setInputValue(e.target.value);
    }
  };

  const handleInputSubmit = async () => {
    if (inputValue && !isDisabled) {
      const referralIDNum = parseInt(inputValue, 10);

      if (!isNaN(referralIDNum)) {
        try {
          const data = await getReferalID(referralIDNum);

          if (data?.detail !== 'You are already referred by someone') {
            dispatch(setUser(data));
            setInputValue(referralIDNum.toString());
            setIsDisabled(true);
            handleReferredCol();
            setFieldsChanged(false);

            notificationController.success({ message: 'The coupon has been sent to your referrer' });
          } else {
            notificationController.error({ message: data?.detail });
          }
        } catch (err) {
          notificationController.error({ message: 'Failed to process referral ID' });
          console.error(err);
        }
      }
    }
  };

  return (
    <BaseButtonsForm.Item
      name="referredBy"
      label="Who Referred You? Please add your referrer's ID(User ID) here."
      rules={[
        {
          validator: (_, value) => {
            if (!value || /^\d+$/.test(value)) {
              return Promise.resolve();
            }
            return Promise.reject(new Error('Please input a valid referral ID'));
          },
        },
      ]}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <BaseInput value={inputValue} onChange={handleInputChange} disabled={isDisabled} />
        {!isDisabled && <BaseButton onClick={handleInputSubmit}>Submit</BaseButton>}
      </div>
    </BaseButtonsForm.Item>
  );
};
