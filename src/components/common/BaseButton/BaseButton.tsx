import { forwardRef } from 'react';
import * as S from './BaseButton.styles';
import { AntButton, BaseButtonProps } from './BaseButtonTypes';

export const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  ({ className, severity, noStyle, type, children, ...props }, ref) => (
    <S.Button ref={ref} className={className} $noStyle={noStyle} $severity={severity} type={type} {...props}>
      {children}
    </S.Button>
  )
);

BaseButton.displayName = 'BaseButton';

export const ButtonGroup = AntButton.Group;
