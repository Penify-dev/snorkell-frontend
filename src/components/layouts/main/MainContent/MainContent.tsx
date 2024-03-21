import styled from 'styled-components';
import { BaseLayout } from '@app/components/common/BaseLayout/BaseLayout';
import { media } from '@app/utils/utils';

export default styled(BaseLayout.Content)`
  padding: ${({ theme }) => `${theme.paddings.xxs} ${theme.paddings.sm}`};
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media only screen and (${media('md')}) {
    padding: ${({ theme }) => `${theme.paddings.md} ${theme.paddings.xl}`};
  }
`;
