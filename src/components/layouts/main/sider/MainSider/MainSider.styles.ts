import styled, { css } from 'styled-components';
import { Layout } from 'antd';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { LAYOUT } from '@app/styles/themes/constants';
import { media } from '@app/utils/utils';
import { Link } from 'react-router-dom';

/*
 * We’ll apply a subtle neumorphic-like style to the sider.
 * Feel free to tweak the colors and box-shadows to match your brand.
 */
export const Sider = styled(Layout.Sider)`
  background: #e0e5ec; /* typical light gray for a neumorphic feel */
  box-shadow: 10px 10px 20px #bebebe, -10px -10px 20px #ffffff;
  border-radius: 0 16px 16px 0; /* rounding right edge for a “soft” shape */

  /* By default, Ant Sider is position: relative; you can modify if needed: */
  position: relative;
  
  .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
  }
`;
interface Collapse {
  $isCollapsed: boolean;
}


export const CollapseButton = styled(BaseButton)<Collapse>`
  background: ${({ theme }) => theme.collapseBackground};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.2s ease;
  position: absolute;
  right: 0.5rem;
  color: ${({ theme }) => theme.textSecondary};

  ${(props) =>
    props.$isCollapsed &&
    css`
      right: -1rem;
    `}

  &.ant-btn:not(:disabled):hover,
  &.ant-btn:not(:disabled):focus {
    color: ${({ theme }) => theme.textSecondary};
    background: ${({ theme }) => theme.primary};
    border: 1px solid ${({ theme }) => theme.border};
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

/*
 * Container for Sider content, ensuring some padding and
 * a consistent background for the menu region
 */
export const SiderContent = styled.div`
  flex: 1;
  padding: 1rem;
  overflow: auto;
`;

/* Add an overlay for mobile view (when the sider is toggled open) */
export const Overlay = styled.div<{ show: boolean }>`
  display: ${({ show }) => (show ? 'block' : 'none')};
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 999; /* ensure it's above other elements */
`;

