import styled, { css } from 'styled-components';
import { Button } from 'antd';

interface ButtonGroupProps {
  $isFirstActive: boolean;
}

export const ButtonGroup = styled.div<ButtonGroupProps>`
  display: inline-flex;
  align-items: center;
  position: relative;
  white-space: nowrap;
  padding: 0.325rem;
  background-color: var(--secondary-background-color);
  border-radius: 7px;
  
  ${(props) =>
    props.$isFirstActive
      ? css`
          & > button:first-of-type {
            background: var(--primary-color);
            color: var(--text-secondary-color);
          }
        `
      : css`
          & > button:last-of-type {
            background: var(--primary-color);
            color: var(--text-secondary-color);
          }
        `}
`;

export const Btn = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 5px;

  &:hover {
    color: var(--text-secondary-color);
    background: var(--primary-color);
  }

  & span[role='img'] {
    font-size: 1.15rem;
  }
`;
