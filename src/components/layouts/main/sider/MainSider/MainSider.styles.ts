import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import { media } from '@app/utils/utils';
import { LAYOUT } from '@app/styles/themes/constants';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseLayout } from '@app/components/common/BaseLayout/BaseLayout';

export const Sider = styled(BaseLayout.Sider)`
  overflow: visible;
  right: 0;
  z-index: 5;
  min-height: 100vh;
  max-height: 100vh;
  color: #fff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);

  @media only screen and (${media('md')}) {
    right: unset;
    left: 0;
  }

  &.ant-layout-sider {
    position: fixed;
    background: linear-gradient(180deg, #1E293B 0%, #0F172A 100%);
    border-right: 1px solid #2D3748;

    @media only screen and (${media('xl')}) {
      position: unset;
    }
  }
`;

interface Collapse {
  $isCollapsed: boolean;
}

export const CollapseButton = styled(BaseButton)<Collapse>`
  background: #0F172A;
  border: 1px solid #334155;
  transition: all 0.2s ease;
  position: absolute;
  right: 0.5rem;
  color: #38BDF8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  ${(props) =>
    props.$isCollapsed &&
    css`
      right: -1rem;
    `}

  &.ant-btn:not(:disabled):hover,
  &.ant-btn:not(:disabled):focus {
    color: #ffffff;
    background: #38BDF8;
    border: 1px solid #38BDF8;
    transform: scale(1.05);
    box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
  }
`;

export const SiderContent = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - ${LAYOUT.mobile.headerHeight});
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0;
  scrollbar-width: thin;
  position: relative;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #334155;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }

  @media only screen and (${media('md')}) {
    height: calc(100vh - ${LAYOUT.desktop.headerHeight});
    padding: 0;
  }
`;

export const SiderLogoLink = styled(Link)`
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
  
  span {
    color: #ffffff !important;
    font-weight: 600;
    letter-spacing: 0.5px;
    font-size: 18px;
    margin-left: 10px;
  }

  img {
    filter: brightness(1.1);
  }

  &:hover img {
    transform: scale(1.02);
    transition: transform 0.2s ease;
  }
`;

export const SiderLogoDiv = styled.div`
  height: ${LAYOUT.mobile.headerHeight};
  padding: ${({ theme }) => theme.paddings.sm};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0F172A;
  border-bottom: 1px solid #2D3748;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);

  @media only screen and (${media('md')}) {
    height: ${LAYOUT.desktop.headerHeight};
    padding: ${({ theme }) => theme.paddings.md} 1.5rem;
  }
`;

export const BrandSpan = styled.span`
  margin: 0 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.white};
`;
