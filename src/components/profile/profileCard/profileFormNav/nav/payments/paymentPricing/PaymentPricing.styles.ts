import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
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

export const CheckoutModal = styled(BaseModal)`
  // Positioning
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0;
  padding: 0;
  max-width: 90vw;
  width: auto !important;

  // Prevent flickering and ensure smooth transitions
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  z-index: 1000;

  .ant-modal-content {
    background: linear-gradient(145deg, #1f1f24, #18181d);
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 
      20px 20px 60px rgba(0, 0, 0, 0.8),
      -8px -8px 40px rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    
    @media (min-width: 768px) {
      width: 600px !important;
    }
  }

  .ant-modal-header {
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding: 16px 24px;
    border-radius: 16px 16px 0 0;
  }

  .ant-modal-title {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.25rem;
    font-weight: 500;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .ant-modal-body {
    padding: 24px;
    color: rgba(255, 255, 255, 0.85);
    background: linear-gradient(145deg, #1f1f24, #18181d);

    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      margin: 16px 0;

      td, th {
        padding: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.02);
        color: rgba(255, 255, 255, 0.85);
        transition: background 0.3s ease;

        &:first-child {
          font-weight: 500;
        }
      }

      tfoot {
        th {
          background: rgba(255, 255, 255, 0.05);
          font-weight: 600;
        }
      }
    }
  }

  .ant-modal-footer {
    background: linear-gradient(145deg, #1a1a1f, #15151a);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding: 16px 24px;
    border-radius: 0 0 16px 16px;
    display: flex;
    justify-content: flex-end;
    gap: 12px;

    .ant-btn {
      background: linear-gradient(
        225deg,
        rgba(45, 45, 55, 1) 0%,
        rgba(35, 35, 45, 1) 100%
      );
      border: 1px solid rgba(255, 255, 255, 0.05);
      box-shadow:
        4px 4px 8px rgba(0, 0, 0, 0.4),
        -2px -2px 6px rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.9);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        background: linear-gradient(
          225deg,
          rgba(50, 50, 60, 1) 0%,
          rgba(40, 40, 50, 1) 100%
        );
        box-shadow:
          6px 6px 12px rgba(0, 0, 0, 0.5),
          -3px -3px 8px rgba(255, 255, 255, 0.07);
      }

      &:active {
        transform: translateY(1px);
      }

      &.ant-btn-primary {
        background: linear-gradient(
          225deg,
          rgba(74, 144, 226, 1) 0%,
          rgba(58, 123, 199, 1) 100%
        );
        border: none;

        &:hover {
          background: linear-gradient(
            225deg,
            rgba(90, 158, 232, 1) 0%,
            rgba(65, 133, 209, 1) 100%
          );
        }
      }
    }
  }

  // Animation keyframes for smooth entry
  @keyframes modalEnter {
    from {
      opacity: 0;
      transform: translate(-50%, -48%) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }

  // Apply animation
  &.ant-modal-wrap {
    animation: modalEnter 0.3s ease-out;
  }
`;
