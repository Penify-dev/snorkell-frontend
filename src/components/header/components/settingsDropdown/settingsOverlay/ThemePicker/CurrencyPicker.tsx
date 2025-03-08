import React from 'react';
import { ToggleSwitch } from '@app/components/common/ToggleSwitch/ToggleSwitch';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { USDIcon } from '@app/components/common/icons/USDIcon';
import { INRIcon } from '@app/components/common/icons/INRIcon';
import { setCurrency } from '@app/store/slices/currencySlice';

export const CurrencyPicker: React.FC = () => {
  const dispatch = useAppDispatch();
  const currency = useAppSelector((state) => state.currency?.currency) || 'USD';

  const handleCurrencyChange = (currencyType: 'USD' | 'INR') => {
    dispatch(setCurrency(currencyType));
  };

  return (
    <div className="currency-picker">
      <h4>Currency</h4>
      <ToggleSwitch
        isFirstActive={currency === 'USD'}
        firstIcon={<USDIcon />}
        secondIcon={<INRIcon />}
        onClickFirst={() => handleCurrencyChange('USD')}
        onClickSecond={() => handleCurrencyChange('INR')}
        firstTooltip="US Dollar"
        secondTooltip="Indian Rupee"
      />
    </div>
  );
};
