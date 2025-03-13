import { media } from '@app/utils/utils';
import { Breadcrumb, Flex } from 'antd';
import styled from 'styled-components';

export const MainBreadcrumbWrapper = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  height: 100%;
  padding: 0;
`;

export const MainBreadcrumb = styled(Breadcrumb)`
  font-size: 12px;
  color: ${(props) => props.theme.text};
  
  .ant-breadcrumb-link {
    color: ${(props) => props.theme.text};
    
    a {
      color: ${(props) => props.theme.text};
      
      &:hover {
        color: ${(props) => props.theme};
      }
    }
  }
  
  .ant-breadcrumb-separator {
    color: ${(props) => props.theme.text};
  }
`;

export const StyledNavContainer = styled(Flex)`
  padding: 0 1rem;
  height: 44px;
  border-bottom: 1px solid ${(props) => props.theme.borderBase || '#f0f0f0'};
  background-color: ${(props) => props.theme.background || '#fff'};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
`;

export const RepoInfoContainer = styled(Flex)`
  flex-shrink: 0;
  height: 100%;
  padding-left: 8px;

  @media (max-width: 576px) {
    padding-left: 0;
  }
`;

export const RepoTitle = styled.div`
  font-weight: 500;
  font-size: 14px;
  color: ${(props) => props.theme.text?.main || props.theme.text || '#262626'};
  margin-right: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 180px;
  
  @media (max-width: 768px) {
    max-width: 120px;
  }
  
  @media (max-width: 576px) {
    display: none;
  }
`;
