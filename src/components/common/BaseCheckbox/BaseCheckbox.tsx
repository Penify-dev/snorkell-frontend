import React from 'react';
import { CheckboxProps, CheckboxRef } from 'antd';
import * as S from './BaseCheckbox.styles';

export type BaseCheckboxRef = CheckboxRef;
export type BaseCheckboxProps = CheckboxProps;

const Checkbox = React.forwardRef<BaseCheckboxRef, BaseCheckboxProps>((props, ref) => (
  <S.Checkbox {...props} ref={ref} />
));

Checkbox.displayName = 'Checkbox';

interface BaseCheckboxInterface
  extends React.ForwardRefExoticComponent<BaseCheckboxProps & React.RefAttributes<BaseCheckboxRef>> {
  Group: typeof S.CheckboxGroup;
}

export const BaseCheckbox = Checkbox as BaseCheckboxInterface;
BaseCheckbox.Group = S.CheckboxGroup;
