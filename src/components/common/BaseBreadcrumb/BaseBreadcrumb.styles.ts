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
      }
    }
  }
  
  // Make the current/active item bold and different color
  li:last-child {
    .ant-breadcrumb-link {
      color: ${({ theme }) => theme.text?.main || '#262626'};
      font-weight: 500;
    }
  }
  
  // Home icon styling
  .anticon-home {
    font-size: 15px;
    position: relative;
    top: 1px;
  }
  
  @media (max-width: 576px) {
    font-size: 13px;
    
    .anticon-home {
      font-size: 14px;
    }
  }
`;
