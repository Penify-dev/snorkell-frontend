import styled from 'styled-components';
import { BaseMenu } from '@app/components/common/BaseMenu/BaseMenu';

export const Menu = styled(BaseMenu)`
  background: transparent;
  border-right: none;
  padding: 0 8px;

  a {
    width: 100%;
    display: block;
    color: #e0e0e0 !important;
    border-radius: 12px;
    margin: 8px 0;
    transition: all 0.3s ease;
  }

  .ant-menu-item.ant-menu-item-selected {
    background: #2a2a2a !important;
    box-shadow: inset 5px 5px 10px #1f1f1f,
               inset -5px -5px 10px #353535 !important;
    color: #ffffff !important;
  }

  .ant-menu-item:hover {
    color: #ffffff !important;
    background: #2a2a2a !important;
    box-shadow: inset 5px 5px 10px #1f1f1f,
               inset -5px -5px 10px #353535 !important;
  }

  .ant-menu-item,
  .ant-menu-submenu-title {
    margin-bottom: 8px;
    border-radius: 12px;
    box-shadow: 5px 5px 10px #1f1f1f,
              -5px -5px 10px #353535;
    
    &:hover {
      box-shadow: inset 5px 5px 10px #1f1f1f,
                 inset -5px -5px 10px #353535 !important;
    }
  }

  .ant-menu-item:last-child {
    margin-bottom: 8px;
  }

  .ant-menu-submenu-title {
    color: #e0e0e0 !important;
    
    &:hover {
      color: #ffffff !important;
    }
  }

  .ant-menu-submenu-arrow {
    color: #e0e0e0 !important;
  }

  .ant-menu-submenu-open {
    .ant-menu-submenu-title {
      box-shadow: inset 5px 5px 10px #1f1f1f,
                 inset -5px -5px 10px #353535 !important;
    }
  }
`;