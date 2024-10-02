import { ButtonProps as AntButtonProps } from 'antd';
import type { Severity } from '@app/interfaces/interfaces';

export interface BaseButtonProps extends AntButtonProps {
  severity?: Severity;
  noStyle?: boolean;
  type?: AntButtonProps['type']; // Allow 'type', but make it optional
}

export { Button as AntButton } from 'antd';
