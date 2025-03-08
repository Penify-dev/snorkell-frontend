import type { DropdownProps } from 'antd';
import * as S from './BaseDropdown.styles';
import { ReactNode } from 'react';

interface BaseDropdownProps extends DropdownProps {
  children?: ReactNode;
}

export const BaseDropdown: React.FC<BaseDropdownProps> = ({ children, ...props }) => {
  return (
    <S.Dropdown 
      getPopupContainer={() => document.body} 
      {...props}
    >
      {children}
    </S.Dropdown>
  );
};
