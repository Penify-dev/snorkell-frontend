// SearchDropdown.styles.ts
import styled from 'styled-components';
import { BaseList } from '@app/components/common/BaseList/BaseList';
import { Popover as AntdPopover } from 'antd';

export const SearchResultsWrapper = styled.div`
  max-height: 60vh;
  overflow-y: auto;
  background: #2a2a2a;
  border-radius: 15px;
  box-shadow: 8px 8px 16px #1f1f1f,
             -8px -8px 16px #353535;
  min-width: 400px;

  .ant-list-item {
    padding: 12px 16px;
    transition: all 0.2s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      transform: translateX(8px);
      border-radius: 15px;
    }
  }

  a {
    color: #e0e0e0 !important;
    
    &:hover {
      color: #ffffff !important;
    }
  }
`;

export const InputSearch = styled.input`
  /* Keep existing styles */
  width: 100%;
  padding: 12px 24px;
  border: none;
  border-radius: 30px;
  background: #2a2a2a;
  color: #e0e0e0;
  box-shadow: inset 5px 5px 10px #1f1f1f,
             inset -5px -5px 10px #353535;
`;

export const Popover = styled(AntdPopover)`
  .ant-popover-inner {
    background: transparent;
    box-shadow: none;
    border-radius: 15px;
  }

  .ant-popover-content {
    margin-top: 10px;
  }

  .ant-popover-arrow {
    display: none;
  }
`;

export const Menu = styled.div`
  background: transparent;
`;

export const Text = styled.span`
  color: #e0e0e0;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;