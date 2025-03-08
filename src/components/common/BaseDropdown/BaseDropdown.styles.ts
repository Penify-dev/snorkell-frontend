// BaseDropdown.styles.ts
import styled from 'styled-components';
import { Dropdown as AntDropdown } from 'antd';

export const Dropdown = styled(AntDropdown)`
  .ant-dropdown-menu {
    background: #f0f0f0;
    border: none;
    border-radius: 16px;
    padding: 12px;
    box-shadow: 8px 8px 16px #d1d1d1,
               -8px -8px 16px #ffffff;
    transform: translateY(10px);

    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: #f0f0f0;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #d1d1d1;
      border-radius: 4px;
      box-shadow: inset -2px -2px 4px #ffffff,
                  inset 2px 2px 4px #d1d1d1;

      &:hover {
        background: #c1c1c1;
      }
    }
    
    &-item {
      color: #333;
      border-radius: 12px;
      margin: 4px 0;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      
      &:hover {
        background: rgba(51, 156, 253, 0.1);
        transform: translateY(-1px);
      }
    }
    
    &-item-selected {
      background: rgba(51, 156, 253, 0.15);
      color: #0066cc;
      font-weight: 500;
    }
  }
`;