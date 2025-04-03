import React from 'react';
import styled from 'styled-components';
import { Button, ButtonProps } from 'antd';

interface StyledButtonProps extends ButtonProps {
  fullWidth?: boolean;
}

const ButtonWrapper = styled(Button)<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: ${props => props.size === 'large' ? '40px' : props.size === 'small' ? '32px' : '36px'};
  padding: ${props => props.icon && !props.children ? '0' : '0 16px'};
  width: ${props => props.fullWidth ? '100%' : 'auto'};
  font-weight: 500;
  font-size: ${props => props.size === 'large' ? '16px' : props.size === 'small' ? '12px' : '14px'};
  border-radius: 6px;
  
  &.ant-btn-primary {
    background: #1890ff;
    border-color: #1890ff;
    
    &:hover, &:active, &:focus {
      background: #40a9ff;
      border-color: #40a9ff;
    }
  }
  
  &.ant-btn-icon-only {
    width: ${props => props.size === 'large' ? '40px' : props.size === 'small' ? '32px' : '36px'};
  }
  
  .anticon {
    font-size: ${props => props.size === 'large' ? '16px' : '14px'};
    line-height: 0;
  }
`;

const StyledButton: React.FC<StyledButtonProps> = (props) => {
  return <ButtonWrapper {...props} />;
};

export default StyledButton;
