import styled from 'styled-components';
import { BaseMenu } from '@app/components/common/BaseMenu/BaseMenu';

export const MainMenuWrapper = styled.div`
  flex: 1;
  overflow-y: auto;
  padding-top: 8px;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #334155;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

export const UserMenuWrapper = styled.div`
  margin-top: auto;
  padding-bottom: 4px;
  display: flex;
  flex-direction: column;
  min-height: fit-content;
`;

export const Menu = styled(BaseMenu)`
  background-color: transparent !important; // Override ant design background
  color: #E2E8F0;
  border-right: none !important;
  width: 100% !important;
  
  &.ant-menu-inline {
    padding: 0 !important;
  }
  
  a {
    width: 100%;
    display: block;
    color: #E2E8F0 !important;
    font-weight: 400;
    font-size: 13px;
  }

  .ant-menu-item.ant-menu-item-selected {
    background-color: rgba(56, 189, 248, 0.15);
    font-weight: 500;
    color: #ffffff !important;
    position: relative;
    box-sizing: border-box;
    width: calc(100% - 20px);
    margin-left: 10px;
    margin-right: 10px;
    
    &::after {
      border-color: #38BDF8;
      opacity: 1;
      border-right-width: 3px;
      right: 0;
    }
    
    // Add a subtle highlight effect
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 4px;
      background-color: #38BDF8;
      border-top-left-radius: 6px;
      border-bottom-left-radius: 6px;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
    }
    
    a {
      color: #ffffff !important;
    }

    .anticon {
      color: #38BDF8;
    }
  }

  .ant-menu-item {
    border-radius: 6px;
    transition: all 0.3s ease;
    margin: 4px 10px;
    padding: 0 12px !important;
    height: 36px;
    line-height: 36px;
    color: #E2E8F0 !important;
    letter-spacing: 0.2px;
    text-align: left;
    font-size: 13px;
    
    .anticon {
      font-size: 16px;
      margin-right: 8px;
      color: #94A3B8;
      transition: all 0.2s ease;
    }
    
    &:hover {
      color: #ffffff !important;
      background-color: rgba(56, 189, 248, 0.08);
      transform: translateX(2px);
      
      a {
        color: #ffffff !important;
      }
      
      .anticon {
        color: #38BDF8;
        transform: scale(1.1);
      }
    }
    
    // Reset unwanted padding from ant design
    &.ant-menu-item-selected {
      padding: 0 12px !important;
    }
  }

  .ant-menu-item:not(:last-child),
  .ant-menu-submenu-title {
    margin-bottom: 4px;
  }
  
  &.user-section {
    .ant-menu-item {
      height: 36px;
      line-height: 36px;
      background: rgba(15, 23, 42, 0.6);
      margin: 2px 10px;
      border-radius: 6px;
      padding: 0 12px !important;
      font-size: 13px;
      
      .anticon {
        font-size: 14px;
        color: #94A3B8;
      }

      &:hover .anticon {
        color: #38BDF8;
      }
    }
  }
`;

export const SectionDivider = styled.div`
  margin: 10px 0 5px;
  padding: 0 12px;
  
  .ant-divider {
    color: #64748B;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    margin: 6px 0;
    
    &::before,
    &::after {
      border-top-color: #334155;
    }
  }
`;

export const SectionFooter = styled.div`
  margin-top: 12px;
  padding: 8px;
  text-align: center;
  font-size: 11px;
  color: #64748B;
  border-top: 1px solid #334155;
  background: rgba(15, 23, 42, 0.4);
  
  .version {
    display: inline-block;
    margin-left: 6px;
    color: #475569;
    font-size: 10px;
    letter-spacing: 0.4px;
  }
`;
