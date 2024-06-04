import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import styled from 'styled-components';

export const StyledBaseModal = styled(BaseModal)`
  .description {
    font-size: 14px;
    margin-bottom: 12px;
  }

  .slick-arrow {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #1259b0;

    display: flex !important;
    align-items: center;
    justify-content: center;
  }

  .slick-arrow::after {
    top: unset;
  }

  .slick-next::after {
    inset-inline-start: 8px;
  }

  .slick-prev::after {
    inset-inline-start: 12px;
  }

  .ant-image {
    width: 100%;

    .ant-image-img {
      max-height: 285px;
    }
  }
`;
