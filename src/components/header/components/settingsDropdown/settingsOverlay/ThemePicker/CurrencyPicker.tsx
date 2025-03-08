import React from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { setCurrency } from '@app/store/slices/currencySlice';
import { DollarOutlined } from '@ant-design/icons';
import { RupeeIcon } from '@app/components/common/icons/RupeeIcon';
import * as S from './CurrencyPicker.styles';

export const CurrencyPicker: React.FC = () => {
  const dispatch = useAppDispatch();
  const currency = useAppSelector((state) => state.currency?.currency) || 'USD';

  const handleCurrencyChange = (currencyType: 'USD' | 'INR') => {
    dispatch(setCurrency(currencyType));
  };

  return (
    <S.ButtonGroup $isFirstActive={currency === 'USD'}>
      <S.Btn 
        size="small" 
        type="link" 
        icon={<DollarOutlined />} 
        onClick={() => handleCurrencyChange('USD')} 
      />
      <S.Btn 
        size="small" 
        type="link" 
        icon={<RupeeIcon />} 
        onClick={() => handleCurrencyChange('INR')} 
      />
    </S.ButtonGroup>
  );
};
