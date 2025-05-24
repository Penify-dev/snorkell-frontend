import React from 'react';
import { useAppDispatch, useAppSelector } from '@app/hooks/reduxHooks';
import { setCurrency } from '@app/store/slices/currencySlice';
import { DollarOutlined, CheckOutlined } from '@ant-design/icons';
import { RupeeIcon } from '@app/components/common/icons/RupeeIcon';
import * as S from './CurrencyPicker.styles';
import { useTranslation } from 'react-i18next';

export const CurrencyPicker: React.FC = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const currency = useAppSelector((state) => state.currency?.currency) || 'USD';

  const handleCurrencyChange = (currencyType: 'USD' | 'INR') => {
    dispatch(setCurrency(currencyType));
  };

  // The currencies we support
  const currencies = [
    { 
      id: 'USD',
      icon: <DollarOutlined />,
      label: 'US Dollar',
      code: 'USD',
      symbol: '$'
    },
    { 
      id: 'INR',
      icon: <RupeeIcon />,
      label: 'Indian Rupee',
      code: 'INR',
      symbol: '₹'
    }
  ];

  return (
    <S.CurrencyWrapper>
      <S.CurrencyTitle>{t('header.selectCurrency', 'Select Currency')}</S.CurrencyTitle>
      
      <S.CurrencyOptions>
        {currencies.map(curr => (
          <S.CurrencyOption 
            key={curr.id}
            $isActive={currency === curr.id}
            onClick={() => handleCurrencyChange(curr.id as 'USD' | 'INR')}
          >
            <S.CurrencyRadio $isSelected={currency === curr.id}>
              {currency === curr.id && <CheckOutlined />}
            </S.CurrencyRadio>
            
            <S.CurrencyIconWrapper>
              {curr.icon}
            </S.CurrencyIconWrapper>
            
            <S.CurrencyDetail>
              <S.CurrencyName>{curr.label}</S.CurrencyName>
              <S.CurrencyCode>{curr.symbol} {curr.code}</S.CurrencyCode>
            </S.CurrencyDetail>
          </S.CurrencyOption>
        ))}
      </S.CurrencyOptions>
    </S.CurrencyWrapper>
  );
};
