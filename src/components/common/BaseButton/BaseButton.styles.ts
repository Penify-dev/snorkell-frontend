// BaseButton.styles.ts
import styled from 'styled-components';
import { Button as AntButton } from 'antd';

export const Button = styled(AntButton)`
  && {
    height: 40px;
    padding: 0 24px;
    border: none;
    border-radius: 20px;
    background: #2a2a2a;
    color: #e0e0e0;
    box-shadow: 5px 5px 10px #1f1f1f,
               -5px -5px 10px #353535;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.02) 0%,
        rgba(0, 0, 0, 0.05) 100%
      );
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: 8px 8px 16px #1a1a1a,
                 -8px -8px 16px #2a2a2a;
      color: #ffffff;
    }

    &:active {
      box-shadow: inset 5px 5px 10px #1f1f1f,
                 inset -5px -5px 10px #353535;
    }

    .anticon {
      transition: transform 0.3s ease;
    }

    &:hover .anticon {
      transform: scale(1.1);
    }
  }
`;