import styled from 'styled-components';
import { BaseMenu } from '@app/components/common/BaseMenu/BaseMenu';

export const Menu = styled(BaseMenu)`
  background: #2e2e2e;
  border-radius: 12px;
  box-shadow: 4px 4px 8px #1e1e1e, -4px -4px 8px #3a3a3a;
  padding: 1rem;

  a {
    width: 100%;
    display: block;
    color: #ccc;
    text-decoration: none;
  }

  .ant-menu-item,
  .ant-menu-submenu-title {
    background: #2e2e2e;
    margin-bottom: 8px;
    border-radius: 8px;
    box-shadow: 2px 2px 4px #1e1e1e, -2px -2px 4px #3a3a3a;
    padding: 0.5rem 1rem;
    transition: all 0.2s ease;
  }

  .ant-menu-item.ant-menu-item-selected::after {
    border-color: #f0f0f0;
  }

  .ant-menu-item:hover {
    color: #fff !important;
    box-shadow: inset 2px 2px 4px #1e1e1e, inset -2px -2px 4px #3a3a3a;
  }
`;
