import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const OuterBaseCard = styled(BaseCard)`
  
  .ant-card-body {
    @media only screen and (${media('xl')}) {
      padding: 24px 48px 48px;
      flex-grow: 0;
    }
  }
`;

export const InnerBaseCard = styled(BaseCard)`
  cursor: pointer;
  border-color: #339cfd !important;

  .ant-card-body {
    @media only screen and (${media('xl')}) {
      padding: 30px 16px;
    }
  }

  &.premium-card {
    border-color: rgb(252, 180, 68) !important;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 21 21'%3E%3Cg fill='none' fill-rule='evenodd' stroke='%23fcb444' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m15.5 4l3 4l-8 10l-8-10l3.009-4zm-13 4h16m-11 0l3 10m3-10l-3 10'/%3E%3Cpath d='M5.509 4L7.5 8l3-4l3 4l2-4'/%3E%3C/g%3E%3C/svg%3E")
      no-repeat;
    background-position: calc(100% - 12px) 12px;
    background-size: 20px;
  }
`;

export const TransparentCard = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background: #339cfd50;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  backdrop-filter: blur(2px);
  transition: opacity 350ms ease-in;

  &:hover {
    opacity: 1;
  }

  &.premium-card {
    background: #fcb44480;
  }
`;
