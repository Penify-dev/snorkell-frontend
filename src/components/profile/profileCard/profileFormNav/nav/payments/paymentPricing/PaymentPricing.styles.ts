import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import styled from 'styled-components';

export const PaymentSwitcher = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 0.75rem;

  span {
    font-size: 0.9rem;
    font-weight: 600;
  }

  .ant-switch[aria-checked='false'] {
    background: ${({ theme }) => theme.primary6} !important;
  }

  .ant-switch {
    background-color: ${({ theme }) => theme.primary6};
    transform: scale(0.9);
  }

  .ant-switch-checked:focus {
    box-shadow: none !important;
  }

  span.active {
    color: ${({ theme }) => theme.primary6};
  }
`;

export const PricingCard = styled(BaseCard)`
  background: ${({ theme }) => theme.priceBg};
  transition: all 0.3s ease;
  cursor: pointer;

  &.selected-plan {
    border: 2px solid ${({ theme }) => theme.primary6};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }

  &.active-subscription {
    border: 2px solid ${({ theme }) => theme.success};
    background: ${({ theme }) => theme.success}10;
  }

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }

  .ant-card-body {
    padding: 1.5rem;

    h5.ant-typography {
      font-size: 1.125rem;
      font-weight: 700;
      text-transform: capitalize;
      margin: 0 0 8px;
      color: ${({ theme }) => theme.pricingTitle};
    }

    .price-amount {
      font-weight: 600;
      font-size: 1.125rem;

      strong {
        font-size: 2.125rem;
        font-weight: 600;
      }
    }

    p.mb {
      margin-bottom: 20px;
    }

    .elite-plan {
      font-size: 1.125rem;
      font-weight: 500;
    }

    h3 {
      font-size: 13px;
      font-weight: 500;
    }

    ul {
      list-style: none;
      font-size: 13px;
      font-weight: 400;
      padding-left: 0;
      margin-bottom: 10px;

      li {
        display: flex;
        align-items: center;
        column-gap: 8px;
        margin-bottom: 4px;

        &.add-space {
          padding: 2px 0;
        }
      }
    }

    .mini-wrap {
      padding: 16px 0;
      position: relative;

      &::before {
        position: absolute;
        content: '';
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: ${({ theme }) => theme.priceLine};
      }

      &.mt {
        margin-top: 16px;
      }
    }

    button {
      padding: 4px 15px;
      height: 32px;
    }

    button:hover,
    button.active-plan {
      border-color: ${({ theme }) => theme.pricingTitle} !important;
      color: ${({ theme }) => theme.pricingTitle};
    }

    button.selected-plan {
      background-color: ${({ theme }) => theme.primary6};
      color: white;
      border-color: ${({ theme }) => theme.primary6} !important;
    }

    button.selected-plan:hover {
      background-color: ${({ theme }) => theme.primary7};
      border-color: ${({ theme }) => theme.primary7} !important;
    }

    button:disabled {
      cursor: default !important;
      opacity: 1;
    }

    button.active-plan:disabled {
      background-color: transparent;
      color: ${({ theme }) => theme.pricingTitle};
      border-color: ${({ theme }) => theme.pricingTitle} !important;
    }
  }
`;

export const CheckoutModal = styled(BaseModal)`
  table {
    width: 100%;
    border-collapse: collapse;

    td,
    th {
      border: 1px solid ${({ theme }) => theme.priceLine};
      padding: 8px 14px;
      text-align: start;
    }
  }
`;
