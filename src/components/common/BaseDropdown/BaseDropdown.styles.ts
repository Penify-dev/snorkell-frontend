// BaseDropdown.styles.ts
import styled from 'styled-components';
import { Dropdown as AntDropdown } from 'antd';

export const Dropdown = styled(AntDropdown)`
  .ant-dropdown-menu {
    background: #2a2a2a;
    border: none;
    border-radius: 16px;
    padding: 8px;
    box-shadow: 8px 8px 16px #1f1f1f,
               -8px -8px 16px #353535,
               0 0 24px rgba(51, 156, 253, 0.3);
    transform: translateY(10px);
    
    &-item {
      color: #e0e0e0;
      border-radius: 12px;
      margin: 4px 0;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      
      &:hover {
        background: rgba(51, 156, 253, 0.1) !important;
        transform: scale(1.02);
        box-shadow: 4px 4px 8px #1f1f1f,
                   -4px -4px 8px #353535;
        
        &::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(255, 255, 255, 0.05),
            transparent
          );
          animation: shine 0.8s;
        }
      }
    }
    
    &-item-selected {
      background: rgba(252, 180, 68, 0.15) !important;
      color: #fcb444 !important;
      font-weight: 500;
    }
  }

  @keyframes shine {
    0% { transform: translate(-100%, -100%); }
    100% { transform: translate(100%, 100%); }
  }
`;