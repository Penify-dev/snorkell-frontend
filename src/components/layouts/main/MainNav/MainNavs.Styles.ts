import { media } from '@app/utils/utils';
import { Breadcrumb } from 'antd';
import styled from 'styled-components';

export const MainBreadcrumb = styled(Breadcrumb)`
  padding: 12px;
  border-radius: 8px;
  background: ${({ theme }) => theme.background};
  flex: 1;

  li:nth-of-type(2) {
    text-transform: capitalize;
  }

  @media only screen and (${media('md')}) {
    padding: 14px;
  }
`;

export const MainBreadcrumbWrapper = styled.div`
  padding: ${({ theme }) => `4px ${theme.paddings.sm}`};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media only screen and (${media('md')}) {
    padding: ${({ theme }) => `4px ${theme.paddings.xl}`};
  }
`;

export const RepoActionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.background};
  padding: 6px 14px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.2s ease;
  
  &:hover {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .ant-btn {
    min-width: auto;
    height: 32px;
    width: 32px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    transition: background 0.2s ease;
    
    &:hover {
      background: ${({ theme }) => theme.backgroundShadow || '#f5f5f5'};
    }
  }
  
  .repo-action-icon {
    font-size: 20px !important;
  }
  
  .premium-icon {
    color: #d4af37 !important; /* Gold color for premium */
  }
  
  .git-icon {
    color: #333333 !important;
  }
  
  .link-icon {
    color: #0366d6 !important;
  }
  
  .ant-btn-disabled .repo-action-icon {
    color: ${(props) => props.theme.disabled} !important;
  }
  
  @media only screen and (max-width: 576px) {
    padding: 4px 10px;
  }
`;