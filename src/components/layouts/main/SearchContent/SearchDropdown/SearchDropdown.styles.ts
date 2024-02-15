import { media } from '@app/styles/themes/constants';
import styled from 'styled-components';

export const SearchDiv = styled.div`
  margin-top: 24px;

  .ant-popover-inner {
    overflow: scroll;
    max-height: 130px;

    @media ${media.md} {
      max-height: 250px;
    }
  }

  .ant-input-affix-wrapper {
    border-radius: 8px !important;
  }
`;
