import { css } from 'styled-components';

export const neumorphicButtonStyles = css`
  height: 40px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  background: linear-gradient(145deg, #1d1d22, #18181d);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.85);
  box-shadow: 3px 3px 6px #131315, -3px -3px 6px #25252a;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-1px);
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    border-color: rgba(255, 255, 255, 0.2);
  }

  &:active {
    transform: translateY(1px);
    box-shadow: inset 2px 2px 4px #131315, inset -2px -2px 4px #25252a;
  }

  &.selected, &.ant-radio-button-wrapper-checked {
    background: linear-gradient(145deg, #2a2a32, #1f1f24);
    border-color: rgba(255, 255, 255, 0.2);
    color: #4a90e2;
  }
`;
