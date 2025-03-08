import React from 'react';
import { ToggleSwitch } from '@app/components/common/ToggleSwitch/ToggleSwitch';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { setCurrency } from '@app/store/slices/currencySlice';
import { DollarOutlined } from '@ant-design/icons';
import styles from './CurrencyPicker.module.css';
import { RupeeIcon } from '@app/components/common/icons/RupeeIcon';

export const CurrencyPicker: React.FC = () => {
  const dispatch = useAppDispatch();
  const currency = useAppSelector((state) => state.currency?.currency) || 'USD';

  const handleCurrencyChange = (currencyType: 'USD' | 'INR') => {
    dispatch(setCurrency(currencyType));
  };

  return (
    <div className={styles.currencyPicker}>
      <h4 className={styles.title}>Currency</h4>
      <div className={styles.switchContainer}>
        <ToggleSwitch
          isFirstActive={currency === 'USD'}
          firstIcon={<DollarOutlined className={styles.currencyIcon} />}
          secondIcon={<RupeeIcon className={styles.currencyIcon} />}
          onClickFirst={() => handleCurrencyChange('USD')}
          onClickSecond={() => handleCurrencyChange('INR')}
          firstTooltip="US Dollar"
          secondTooltip="Indian Rupee"
        />
      </div>
    </div>
  );
};
