import styled from 'styled-components';
import { Breadcrumb as AntBreadcrumb } from 'antd';

export const Breadcrumb = styled(AntBreadcrumb)`
  font-size: 14px;
  
  .ant-breadcrumb-link {
    color: ${({ theme }) => theme.text?.secondary || '#8c8c8c'};
    font-weight: 400;
    
    a {
      color: ${({ theme }) => theme.text?.main || '#262626'};
      font-weight: 500;
      position: relative;
      transition: color 0.2s ease;
      
      &:hover {
        color: ${({ theme }) => theme.primary};
        text-decoration: underline;
      }
    }
  }
  
  // Enhanced styling for the current/active item
  li:last-child {
    .ant-breadcrumb-link {
      color: ${({ theme }) => theme.textMain || theme.text?.main || '#262626'};
      font-weight: 600;
      font-size: 16px;
      position: relative;
      padding: 0 4px;
      margin: 0 -4px;
      border-radius: 4px;
      background-color: ${({ theme }) => theme.backgroundShadow || 'rgba(0,0,0,0.03)'};
      
      // Subtle bottom border to highlight current page
      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 100%;
        height: 2px;
        background-color: ${({ theme }) => theme.primary};
        opacity: 0.7;
      }
    }
  }
  
  // Better separator styling
  .ant-breadcrumb-separator {
    color: ${({ theme }) => theme.text?.light || '#bfbfbf'};
    margin: 0 12px;
    position: relative;
    top: -1px;
  }
  
  // Home icon styling
  .anticon-home {
    font-size: 15px;
    position: relative;
    top: 1px;
    
    // Add hover effect for home icon
    &:hover {
      color: ${({ theme }) => theme.primary};
      transform: scale(1.1);
      transition: transform 0.2s ease, color 0.2s ease;
    }
  }
  
  @media (max-width: 576px) {
    font-size: 13px;
    
    // Adjust current page font size for mobile
    li:last-child .ant-breadcrumb-link {
      font-size: 14px;
    }
    
    .anticon-home {
      font-size: 14px;
    }
    
    .ant-breadcrumb-separator {
      margin: 0 8px;
    }
  }
`;
