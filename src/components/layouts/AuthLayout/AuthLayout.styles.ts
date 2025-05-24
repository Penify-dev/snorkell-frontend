import styled from 'styled-components';
import { LeftOutlined } from '@ant-design/icons';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { BaseInput as CommonInput } from '@app/components/common/inputs/BaseInput/BaseInput';
import { InputPassword as CommonInputPassword } from '@app/components/common/inputs/InputPassword/InputPassword';
import loginBackground from '@app/assets/images/login-bg.webp';
import { media } from '@app/utils/utils';
import { BaseCheckbox } from '@app/components/common/BaseCheckbox/BaseCheckbox';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';

export const Wrapper = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
  animation: fadeInBackground 1s ease-out forwards;
  
  @keyframes fadeInBackground {
    from {
      opacity: 0.4;
    }
    to {
      opacity: 1;
    }
  }
`;

export const BackgroundWrapper = styled.div`
  width: 100%;
  height: 100%;
  background: url(${loginBackground});
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, rgba(20,30,48,0.65) 0%, rgba(36,59,85,0.45) 100%);
    z-index: 1;
  }
`;

export const LoginWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 36rem;
  padding: 1rem;
  animation: slideUp 0.8s ease-out;
  
  @keyframes slideUp {
    from {
      transform: translateY(20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

export const FormWrapper = styled.div`
  padding: 3rem;
  width: 100%;
  overflow: auto;
  background-color: rgba(255, 255, 255, 0.98);
  border-radius: 16px;
  box-shadow: 
    0 15px 35px rgba(0, 0, 0, 0.2),
    0 0 15px rgba(255, 255, 255, 0.1) inset,
    0 0 0 1px rgba(255, 255, 255, 0.15) inset;
  border: 1px solid rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  animation: fadeIn 0.6s ease-out;
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media only screen and (${media('xs')}) {
    padding: 2.5rem 1.5rem;
    max-height: calc(100vh - 2rem);
  }

  @media only screen and (${media('md')}) {
    padding: 3rem 2.5rem;
    max-height: calc(100vh - 3rem);
  }
`;

export const FormTitle = styled.div`
  color: #2e3a4d;
  text-align: center;
  margin-bottom: 1.5rem;
  letter-spacing: -0.5px;

  @media only screen and (${media('xs')}) {
    margin-bottom: 1.5rem;
    font-size: ${({ theme }) => theme.fontSizes.xl};
    font-weight: ${({ theme }) => theme.fontWeights.bold};
    line-height: 1.5625rem;
  }

  @media only screen and (${media('md')}) {
    margin-bottom: 1.75rem;
    font-size: ${({ theme }) => theme.fontSizes.xxxl};
    font-weight: ${({ theme }) => theme.fontWeights.bold};
    line-height: 1.9375rem;
  }

  @media only screen and (${media('xl')}) {
    margin-bottom: 2rem;
    font-size: ${({ theme }) => theme.fontSizes.xxxxl};
    font-weight: ${({ theme }) => theme.fontWeights.extraBold};
    line-height: 2.125rem;
  }
`;

export const FormCheckbox = styled(BaseCheckbox)`
  display: flex;
  padding-left: 0.5rem;

  & .ant-checkbox-inner {
    border-radius: 4px;
    transform: scale(1.5);
    border-color: #c0c0c0;
    transition: all 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  }

  & .ant-checkbox-input {
    transform: scale(1.5);
  }

  &:hover .ant-checkbox-inner {
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const FormItem = styled(BaseForm.Item)`
  margin-bottom: 1rem;

  & .ant-form-item-control-input {
    min-height: ${({ theme }) => theme.heights.md};
  }

  & .ant-form-item-explain-error {
    font-size: ${({ theme }) => theme.fontSizes.xs};
    margin-top: 0.25rem;
    color: #ff4d4f;
  }

  & .ant-form-item-label label {
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: 1.5rem;
    font-weight: 500;
    color: #2e3a4d;
    padding-bottom: 0.25rem;
  }

  &.ant-form-item-has-feedback .ant-input-affix-wrapper .ant-input-suffix {
    padding-right: 1.5rem;
  }
`;

export const FormInput = styled(CommonInput)`
  color: ${({ theme }) => theme.textMain};
  background: transparent;
  font-size: ${({ theme }) => theme.fontSizes.md};

  & input.ant-input {
    background: transparent;
    font-size: 1rem;
    padding: 10px 14px;
    height: 46px;
    border-radius: 8px;
    border: 1px solid #d9d9d9;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
  }

  & input.ant-input:focus,
  & input.ant-input:hover {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1);
  }
`;

export const FormInputPassword = styled(CommonInputPassword)`
  color: ${({ theme }) => theme.textMain};
  background: transparent;
  font-size: ${({ theme }) => theme.fontSizes.md};

  & input.ant-input {
    background: transparent;
    font-size: 1rem;
    padding: 10px 14px;
    height: 46px;
    border-radius: 8px;
    border: 1px solid #d9d9d9;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
  }

  & input.ant-input:focus,
  & input.ant-input:hover {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1);
  }
  
  & .ant-input-password-icon {
    color: #999;
    font-size: 1.1rem;
  }
`;

export const ActionsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
  padding: 0.85rem 1rem;
  background-color: rgba(0, 0, 0, 0.02);
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
`;

export const Text = styled.span`
  color: ${({ theme }) => theme.textMain};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.6;
`;

export const LinkText = styled(Text)`
  text-decoration: underline;
  color: ${({ theme }) => theme.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  transition: color 0.2s ease;
  
  &:hover {
    color: ${({ theme }) => theme.secondary};
    text-decoration: none;
  }
`;

export const SubmitButton = styled(BaseButton)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  width: 100%;
  height: 3.25rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

export const SocialButton = styled(BaseButton)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.textMain};
  border: 1px solid #e0e0e0;
  width: 100%;
  height: 3.5rem;
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.primary};
    opacity: 0.95;
  }
  
  &:active {
    transform: translateY(0px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.2);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.5s cubic-bezier(0.19, 1, 0.22, 1);
  }
  
  &:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`;

export const FooterWrapper = styled.div`
  margin-top: 2rem;
  text-align: center;
  padding: 1.25rem 1rem 0.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  background-color: rgba(0, 0, 0, 0.01);
  border-radius: 0 0 8px 8px;
`;

export const BackIcon = styled(LeftOutlined)`
  font-size: ${({ theme }) => theme.fontSizes.xxs};
  margin-right: 0.75rem;
`;

export const BackWrapper = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-bottom: 1.25rem;
`;

export const SocialIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  font-size: 1.25rem;

  svg {
    font-size: 1.75rem;
    height: 1.75rem;
    width: 1.75rem;
  }

  @media only screen and (${media('xs')}) {
    margin-right: 0.75rem;
  }

  @media only screen and (${media('md')}) {
    margin-right: 1rem;
  }
`;
