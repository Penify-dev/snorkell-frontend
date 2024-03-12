import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/styles/themes/constants';
import styled from 'styled-components';

export const TransparentCard = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background: rgba(1, 80, 154, 0.5);
  border-radius: 7px;
  display: grid;
  place-content: center;
  opacity: 0;
  backdrop-filter: blur(2px);
  transition: opacity 350ms ease-in;

  &:hover {
    opacity: 1;
  }
`;

export const OuterBaseCard = styled(BaseCard)`
    margin-bottom: 16px;

    @media ${media.md} {
        margin-bottom: 24px;
    }
  }

  .ant-card-body {
    @media (min-width: 1280px) {
      padding: 24px 48px 48px;
    }
  }
`;

export const InnerBaseCard = styled(BaseCard)`
  cursor: pointer;
  border-color: rgba(1, 80, 154, 0.5) !important;

  &.premium-card {
    border-color: rgb(252, 180, 68) !important;

    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 21 21'%3E%3Cg fill='none' fill-rule='evenodd' stroke='%23fcb444' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15.5 4l3 4l-8 10l-8-10l3.009-4zm-13 4h16m-11 0l3 10m3-10l-3 10'/%3E%3Cpath d='M5.509 4L7.5 8l3-4l3 4l2-4'/%3E%3C/g%3E%3C/svg%3E")
      no-repeat;
    background-position: calc(100% - 10px) 10px;
    background-size: 20px;
  }

  .ant-card-body {
    .flex-card {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    @media (min-width: 1280px) {
      padding: 30px 16px;
    }
  }
`;

export const FlexRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
`;

export const FlexCol = styled.div`
  &:first-child {
    flex: auto;
  }
`;
