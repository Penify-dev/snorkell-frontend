import type { DropdownProps } from 'antd';
import * as S from './BaseDropdown.styles';
import { ReactNode } from 'react';

interface BaseDropdownProps extends DropdownProps {
  children?: ReactNode;
}

export const BaseDropdown: React.FC = ({ children, ...props }: BaseDropdownProps) => {
  return (
    <S.Dropdown getPopupContainer={(triggerNode) => triggerNode} {...props}>
      {children}
    </S.Dropdown>
  );
};
