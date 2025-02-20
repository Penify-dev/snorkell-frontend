import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import styled from 'styled-components';

export const EmailAuthModal = styled(BaseModal)`
  display: flex;
  align-items: center;
  justify-content: center;

  .ant-modal {
    top: 50% !important;
    transform: translateY(-50%) !important;
  }

  .ant-modal-body {
    padding: 0;
  }
`;
