// ListAllRepos.Styles.ts
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const OuterBaseCard = styled(BaseCard)`
  background: #2a2a2a;
  border: none;
  background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
  border-radius: 20px;
  border: none;
  box-shadow: 
    8px 8px 16px rgba(0, 0, 0, 0.2),
    -8px -8px 16px rgba(255, 255, 255, 0.05);
  
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  
  &:hover {
    box-shadow: 
      12px 12px 24px rgba(0, 0, 0, 0.25),
      -12px -12px 24px rgba(255, 255, 255, 0.08);
    transform: translateY(-2px);
  }

  .ant-card-head {
    border-bottom: none;
    padding: 16px 24px;
    font-size: 1.25rem;
    color: #e0e0e0;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .ant-card-body {
    padding: 24px;
    @media only screen and (${media('xl')}) {
      padding: 32px 48px !important;
    }
  }
`;

export const InnerBaseCard = styled(BaseCard)`
  cursor: pointer;
  background: #2a2a2a;
  border: none;
  border-radius: 15px;
  box-shadow: 5px 5px 10px #1f1f1f,
             -5px -5px 10px #353535;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg,
      rgba(255,255,255,0.01) 0%,
      rgba(0,0,0,0.05) 100%);
  }

  .ant-card-body {
    padding: 16px;
    position: relative;
    z-index: 2; // Ensure content is above the gradient
  }

  span {
    color: #ffffff;
    opacity: 0.9;
    font-weight: 500;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  &.premium-card {
    border: 1px solid rgba(252, 180, 68, 0.3) !important;
    box-shadow: 0 0 15px rgba(252, 180, 68, 0.3),
               5px 5px 10px #1f1f1f,
               -5px -5px 10px #353535;
    
    &::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(
        45deg,
        rgba(252, 180, 68, 0.1) 0%,
        rgba(252, 180, 68, 0) 50%
      );
      // animation: shine 3s infinite;
      z-index: 1;
    }
  }

  @keyframes shine {
    0% { transform: translate(0, 0); }
    100% { transform: translate(100%, 100%); }
  }

`;

export const TransparentCard = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background: rgba(51, 156, 253, 0.1);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
  z-index: 2;

  &:hover {
    opacity: 1;
  }

  &.premium-card {
    background: rgba(252, 180, 68, 0.15);
    
    .anticon {
      color: #fcb444 !important;
      filter: drop-shadow(0 0 8px rgba(252, 180, 68, 0.6));
    }
  }

  .anticon {
    color: #ffffff !important;
    filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.2));
  }
`;