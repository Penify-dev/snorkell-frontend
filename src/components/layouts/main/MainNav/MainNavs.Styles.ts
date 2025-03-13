import { media } from '@app/utils/utils';
import { Breadcrumb } from 'antd';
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
