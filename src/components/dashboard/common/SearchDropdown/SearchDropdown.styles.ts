import { BasePopover } from '@app/components/common/BasePopover/BasePopover';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';
import { SearchInput } from '@app/components/common/inputs/SearchInput/SearchInput.styles';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const Popover = styled(BasePopover)`
  .ant-popover {
    width: 100%;
    max-width: calc(100% - 16px);
    box-shadow: ${({ theme }) => theme.boxShadow};

    @media screen and (${media('md')}) {
      max-width: calc(100% - 16px - 170px - 14px);
    }

    @media screen and (${media('xl')}) {
      max-width: calc(100% - 30px - 170px - 14px);
    }
  }

  .searchRef {
    .ant-popover-content {
      overflow-y: auto;
      max-height: 252px;

      border: 1px solid ${({ theme }) => theme.primary};
      border-radius: 7px;
    }
  }
`;

export const InputSearch = styled(SearchInput)`
  .ant-input-group-addon {
    display: none;
  }

  .ant-input-group > .ant-input:first-child {
    border-radius: 7px;
  }

  @media only screen and (${media('md')}) {
    .ant-input-group .ant-input-affix-wrapper:not(:last-child) {
      border-radius: 3.125rem;
      border: 0;
      padding: 0.5625rem 1.25rem;
    }
  }
`;

export const Menu = styled.div`
  max-height: 50vh;
  overflow-y: auto;
`;

export const SearchResultsWrapper = styled.div`
  & > div {
    .ant-typography {
      font-size: ${({ theme }) => theme.fontSizes.xs};

      &:hover {
        text-decoration: none;
      }
    }

    & .ant-list-header {
      font-size: ${({ theme }) => theme.fontSizes.xxs};
      padding-bottom: 0.375rem;
      color: ${({ theme }) => theme.primary};

      @media only screen and (${media('md')}) {
        font-size: ${({ theme }) => theme.fontSizes.xs};
      }
    }

    & .ant-list-items {
      .ant-list-item {
        padding-left: 0.5rem;
        border-radius: 4px;

        &:hover {
          background: #339cfd50;
        }
      }
    }
  }
`;

export const Text = styled(BaseTypography.Text)`
  color: ${({ theme }) => theme.textMain};

  &:hover {
    text-decoration: underline;
  }
`;
