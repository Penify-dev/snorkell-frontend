import styled from 'styled-components';
import { Button as AntdButton } from 'antd';
import { BORDER_RADIUS } from '@app/styles/themes/constants';

interface ButtonGroupProps {
  $isFirstActive: boolean;
}

export const ButtonGroup = styled.div<ButtonGroupProps>`
  display: flex;
  padding: 0.125rem;
  background-color: var(--background-color);
  border-radius: ${BORDER_RADIUS};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  & > *:first-child {
    border-radius: ${BORDER_RADIUS} 0 0 ${BORDER_RADIUS};
    background-color: ${(props) => (props.$isFirstActive ? 'var(--primary-color)' : 'transparent')};
    color: ${(props) => (props.$isFirstActive ? '#fff' : 'var(--text-main-color)')};
  }

  & > *:last-child {
    border-radius: 0 ${BORDER_RADIUS} ${BORDER_RADIUS} 0;
    background-color: ${(props) => (!props.$isFirstActive ? 'var(--primary-color)' : 'transparent')};
    color: ${(props) => (!props.$isFirstActive ? '#fff' : 'var(--text-main-color)')};
  }
`;

export const Btn = styled(AntdButton)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-secondary-color);
  }

  &:focus {
    box-shadow: none;
  }
`;
