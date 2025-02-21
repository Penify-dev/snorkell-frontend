// MainNavs.Styles.ts
import { media } from '@app/utils/utils';
import { Breadcrumb } from 'antd';
import styled from 'styled-components';

export const MainBreadcrumb = styled(Breadcrumb)`
  padding: 12px 20px;
  border-radius: 15px;
  background: #2a2a2a;
  box-shadow: 8px 8px 16px #1f1f1f,
             -8px -8px 16px #353535;
  margin: 16px 24px;
  transition: all 0.3s ease;

  .ant-breadcrumb-separator {
    color: #e0e0e0;
    margin: 0 12px;
  }

  li {
    display: flex;
    align-items: center;
    
    &:nth-of-type(2) {
      text-transform: capitalize;
    }

    a {
      color: #e0e0e0 !important;
      padding: 8px 16px;
      border-radius: 10px;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 8px;
      
      &:hover {
        color: #ffffff !important;
        box-shadow: inset 4px 4px 8px #1f1f1f,
                   inset -4px -4px 8px #353535;
      }
    }

    &:last-child {
        color: #ffffff;
        padding: 8px 16px;
        border-radius: 10px;
        background: #2a2a2a;
        box-shadow: inset 5px 5px 10px #1f1f1f,
                   inset -5px -5px 10px #353535;
    }
  }

  // Default styles for mobile
  padding: 12px 20px;
  margin: 16px 24px;

  // Tablet and medium screens
  @media only screen and (${media('md')}) {
    padding: 14px 24px;
    margin: 24px 24px 24px 65px; // Increased left margin to account for collapsed sidebar
  }

  // Desktop and larger screens
  @media only screen and (${media('xl')}) {
    margin: 24px 48px 24px 48px; // Equal margins on desktop
  }
`;

export const MainBreadcrumbWrapper = styled.div`
  position: relative;
  z-index: 2;
  padding: 0 24px;

  @media only screen and (${media('xl')}) {
    margin: 0rem 0rem 0rem 0rem;
    padding: 0px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
      rgba(255,255,255,0.1) 0%,
      rgba(64,64,64,0.3) 50%,
      rgba(255,255,255,0.1) 100%);
  }
`;