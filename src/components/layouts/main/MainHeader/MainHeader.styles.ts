import { BaseLayout } from '@app/components/common/BaseLayout/BaseLayout';
import { LAYOUT } from '@app/styles/themes/constants';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const Header = styled(BaseLayout.Header)`
  line-height: 1.5;
  background: ${({ theme }) => theme.layoutHeaderBg};
  padding-top: 1rem;
  padding-bottom: 1rem;

  @media only screen and (${media('md')}) {
    padding: ${({ theme }) => `${theme.paddings.md} ${theme.paddings.xl}`};
    height: ${LAYOUT.desktop.headerHeight};
  }

  @media only screen and (${media('xl')}) {
    padding: 0;
  }
`;
