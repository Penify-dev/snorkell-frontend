import styled from 'styled-components';
import { media } from '@app/utils/utils';
import { BaseTag } from '@app/components/common/BaseTag/BaseTag';

export const StatusTag = styled(BaseTag)`
  padding: 0.25rem 0;
  min-width: 5rem;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  font-size: 0.75rem;

  @media only screen and (${media('md')}) {
    min-width: 5rem;
    max-width: 70%;
  }
`;
