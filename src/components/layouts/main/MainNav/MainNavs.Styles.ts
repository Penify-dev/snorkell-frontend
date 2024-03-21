import { media } from '@app/utils/utils';
import { Breadcrumb } from 'antd';
import styled from 'styled-components';

export const MainBreadcrumb = styled(Breadcrumb)`
  padding: 12px;
  border-radius: 8px;
  background: ${({ theme }) => theme.background};

  li:nth-of-type(2) {
    text-transform: capitalize;
  }

  @media only screen and (${media('md')}) {
    padding: 14px;
  }
`;

export const MainBreadcrumbWrapper = styled.div`
  padding: ${({ theme }) => `4px ${theme.paddings.sm}`};

  @media only screen and (${media('md')}) {
    padding: ${({ theme }) => `4px ${theme.paddings.xl}`};
  }
`;
