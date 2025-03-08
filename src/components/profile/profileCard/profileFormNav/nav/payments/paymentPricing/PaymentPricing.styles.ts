import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { Modal, Radio } from 'antd';
import styled from 'styled-components';

export const PaymentSwitcher = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 1rem;

  span {
    font-size: 1rem;
    font-weight: 600;
  }

  .ant-switch[aria-checked='false'] {
    background: ${({ theme }) => theme.primary6} !important;
  }

  .ant-switch {
    background-color: ${({ theme }) => theme.primary6};
  }

  .ant-switch-checked:focus {
    box-shadow: none !important;
  }

  span.active {
    color: ${({ theme }) => theme.primary6};
  }
`;

export const PricingCard = styled(BaseCard)`
  .ant-card-body {
    padding: 1.75rem;

    h5.ant-typography {
      font-size: 1.25rem;
      font-weight: 700;
      text-transform: capitalize;
      margin: 0 0 12px;
      color: ${({ theme }) => theme.pricingTitle};
    }

    .price-amount {
      font-weight: 600;
      font-size: 1.25rem;

      strong {
        font-size: 2.5rem;
        font-weight: 600;
      }
    }

    p.mb {
      margin-bottom: 28px;
    }

    .elite-plan {
      font-size: 1.25rem;
      font-weight: 500;
    }

    h3 {
      font-size: 14px;
      font-weight: 500;
    }

    ul {
      list-style: none;
      font-size: 14px;
      font-weight: 400;

      li {
        display: flex;
        align-items: center;
        column-gap: 12px;

        &.add-space {
          padding: 4px 0;
        }
      }
    }

    .mini-wrap {
      padding: 28px 0;
      position: relative;

      &::before {
        position: absolute;
        content: '';
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: ${({ theme }) => theme.priceLine};
      }

      &.mt {
        margin-top: 28px;
      }
    }

    button:hover,
    button.active-plan {
      border-color: ${({ theme }) => theme.pricingTitle} !important;
      color: ${({ theme }) => theme.pricingTitle};
    }
  }
`;

export const CheckoutModal = styled(Modal)`
  .ant-modal-content {
    background: linear-gradient(145deg, #1f1f24, #18181d);
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 20px 20px 60px #141417, -20px -20px 60px #24242b;
  }

  .ant-modal-header {
    background: transparent;
    border: none;
    padding: 24px 32px 0;
  }

  .ant-modal-title {
    color: rgba(255, 255, 255, 0.95);
    font-size: 1.75rem;
    font-weight: 600;
    text-align: center;
    margin-bottom: 1rem;
  }

  .ant-modal-body {
    padding: 24px 32px;
  }

  .checkout-section {
    background: linear-gradient(145deg, #1a1a1f, #15151a);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: inset 5px 5px 10px #111113, inset -5px -5px 10px #1f1f24;
  }

  .section-title {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1rem;
    font-weight: 500;
    margin-bottom: 16px;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    margin: 8px 0;
    border-radius: 12px;
    background: linear-gradient(145deg, #1d1d22, #18181d);
    box-shadow: 3px 3px 6px #131315, -3px -3px 6px #25252a;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 4px 4px 8px #131315, -4px -4px 8px #25252a;
    }
  }

  .label {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
  }

  .value {
    color: rgba(255, 255, 255, 0.9);
    font-weight: 500;
  }

  .total-section {
    margin-top: 24px;
    padding: 20px;
    border-radius: 16px;
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    box-shadow: 5px 5px 10px #141417, -5px -5px 10px #2a2a31;
  }

  .ant-modal-footer {
    background: transparent;
    border: none;
    padding: 0 32px 24px;

    .ant-btn {
      border-radius: 12px;
      height: 48px;
      font-size: 1rem;
      padding: 0 32px;
      transition: all 0.3s ease;

      &.ant-btn-primary {
        background: linear-gradient(145deg, #3a7bc7, #4a90e2);
        border: none;
        box-shadow: 4px 4px 8px #131315, -4px -4px 8px #25252a;

        &:hover {
          transform: translateY(-2px);
          background: linear-gradient(145deg, #4a90e2, #5aa0f2);
          box-shadow: 6px 6px 12px #131315, -6px -6px 12px #25252a;
        }

        &:active {
          transform: translateY(1px);
        }
      }
    }
  }
`;

export const RadioGroupStyled = styled(Radio.Group)`
  display: flex;
  gap: 12px;
  
  .ant-radio-button-wrapper {
    border-radius: 10px;
    height: 40px;
    line-height: 38px;
    background: linear-gradient(145deg, #1d1d22, #18181d);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 3px 3px 6px #131315, -3px -3px 6px #25252a;
    
    &:not(:first-child)::before {
      width: 0 !important;
    }
    
    &:hover {
      transform: translateY(-1px);
    }
    
    &.ant-radio-button-wrapper-checked {
      background: linear-gradient(145deg, #2a2a32, #1f1f24);
      border-color: rgba(255, 255, 255, 0.2);
      color: #4a90e2;
    }
  }
`;
