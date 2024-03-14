import { BaseDropdown } from '@app/components/common/BaseDropdown/Dropdown';
import styled from 'styled-components';

export const PaymentBaseDropdown = styled(BaseDropdown)`
  ul.ant-dropdown-menu {
    max-height: 260px;
    overflow-y: auto;
  }
`;
