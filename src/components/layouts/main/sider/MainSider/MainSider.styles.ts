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
  background: #2a2a2a !important;
  border-right: none !important;
  box-shadow: 10px 10px 20px #1f1f1f, 
             -10px -10px 20px #353535;
  height: 100vh; // Set fixed viewport height

  @media only screen and (${media('md')}) {
    right: unset;
    left: 0;
  }

  &.ant-layout-sider {
    position: fixed;

    @media only screen and (${media('xl')}) {
      position: unset;
      height: unset; // Reset to 100% for desktop as it will follow container height
    }
  }
`;

interface Collapse {
  $isCollapsed: boolean;
}

export const CollapseButton = styled(BaseButton)<Collapse>`
  background: #2a2a2a;
  border: none;
  border-radius: 15px;
  box-shadow: 5px 5px 10px #1f1f1f, 
             -5px -5px 10px #353535;
  width: 40px;
  height: 40px;
  transition: all 0.2s ease;
  position: absolute;
  right: 0.5rem;
  color: #e0e0e0;

  ${(props) =>
    props.$isCollapsed &&
    css`
      right: -1rem;
      box-shadow: inset 5px 5px 10px #1f1f1f, 
                  inset -5px -5px 10px #353535;
    `}

  &.ant-btn:not(:disabled):hover,
  &.ant-btn:not(:disabled):focus {
    color: #ffffff;
    box-shadow: inset 5px 5px 10px #1f1f1f, 
                inset -5px -5px 10px #353535;
  }
`;

export const SiderContent = styled.div`
  overflow-y: auto;
  overflow-x: hidden;
  max-height: calc(100vh - ${LAYOUT.mobile.headerHeight});
  padding: 16px 8px;

  @media only screen and (${media('md')}) {
    max-height: calc(100vh - ${LAYOUT.desktop.headerHeight});
  }
`;

export const SiderLogoLink = styled(Link)`
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
`;

export const SiderLogoDiv = styled.div`
  height: ${LAYOUT.mobile.headerHeight};
  padding: ${({ theme }) => theme.paddings.sm};
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media only screen and (${media('md')}) {
    height: ${LAYOUT.desktop.headerHeight};
    padding: ${({ theme }) => theme.paddings.md} 1.5rem;
  }
`;

export const BrandSpan = styled.span`
  margin: 0 1rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: 1.5rem;
  color: #e0e0e0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3),
              -1px -1px 0 rgba(255, 255, 255, 0.1);
`;