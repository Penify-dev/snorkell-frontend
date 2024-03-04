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
