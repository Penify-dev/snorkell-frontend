import styled, { css } from 'styled-components';
import { Form, FormItemProps } from 'antd';

interface InternalFormItemProps {
  $isSuccess?: boolean;
  $successText?: string;
}

export type BaseFormItemProps = FormItemProps;

export const BaseFormItem = styled(Form.Item as React.FC<FormItemProps>)<InternalFormItemProps>`
  /* Give the container (the Form Item) a dark background and soft shadows. */
  background: #2f2f2f;
  border-radius: 10px;
  padding: 1rem; /* Optional extra spacing to see the effect clearly */
  box-shadow:
    8px 8px 16px #1c1c1c,   /* darker drop shadow */
    -8px -8px 16px #444444; /* lighter “highlight” shadow */

  /* Tweak the label color for better contrast in a dark theme */
  .ant-form-item-label > label {
    color: #ffffff; /* or use your theme color if you prefer */
    font-size: ${({ theme }) => theme.fontSizes.xs};
  }

  /* Style the inputs in a neumorphic manner as well */
  .ant-input {
    font-size: ${({ theme }) => theme.fontSizes.md};
    background: #2f2f2f;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    /* Inset shadow to appear “pushed in” */
    box-shadow:
      inset 2px 2px 5px #1c1c1c,
      inset -3px -3px 5px #444444;
    
    /* Remove the default border and use subtle focus states */
    &:focus {
      outline: none;
      box-shadow:
        inset 2px 2px 5px #1c1c1c,
        inset -3px -3px 5px #444444,
        0 0 2px 1px #00509a; /* or your brand’s primary color */
    }

    &:disabled {
      cursor: not-allowed;
      /* Slightly lighter or use theme’s disabled color */
      opacity: 0.6;
    }
  }

  /* Adjust the error message or success indicators if you like */
  .ant-form-item-explain-error {
    /* For a dark theme, you might want to change the “X” or background color */
    &:before {
      content: 'X';
      color: #2f2f2f;
      background: #ff5252;
    }
  }

  /* Success state example */
  ${(props) =>
    props.$isSuccess &&
    css`
      .ant-input {
        border-color: #30af5b;
        box-shadow:
          inset 2px 2px 5px #1c1c1c,
          inset -3px -3px 5px #444444,
          0 0 2px 1px #30af5b;
      }

      .ant-form-item-control-input::after {
        content: '✓ ${props.$successText || ''}';
        color: #30af5b;
        margin-left: 0.5rem;
        font-size: 1em; 
      }
    `}

  /* Remove or hide the default feedback icons */
  &.ant-form-item-has-feedback .ant-form-item-children-icon {
    display: none;
  }
`;
