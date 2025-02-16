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
  color: #ccc;
  background: #2e2e2e;
  border-radius: 12px;
  box-shadow: 8px 8px 16px #1e1e1e, -8px -8px 16px #3a3a3a;

  @media only screen and (${media('md')}) {
    right: unset;
    left: 0;
  }

  &.ant-layout-sider {
    position: fixed;
    background: #2e2e2e;
    box-shadow: 8px 8px 16px #1e1e1e, -8px -8px 16px #3a3a3a;

    @media only screen and (${media('xl')}) {
      position: unset;
    }
  }
`;

interface Collapse {
  $isCollapsed: boolean;
}

export const CollapseButton = styled(BaseButton)<Collapse>`
  background: #2e2e2e;
  border: none;
  border-radius: 50%;
  box-shadow: 4px 4px 8px #1e1e1e, -4px -4px 8px #3a3a3a;
  transition: all 0.2s ease;
  position: absolute;
  right: 0.5rem;
  color: #ccc;
  padding: 0.5rem;

  ${(props) =>
    props.$isCollapsed &&
    css`
      right: -1rem;
    `}

  &:hover,
  &:focus {
    color: #fff;
    background: #2e2e2e;
    box-shadow: inset 4px 4px 8px #1e1e1e, inset -4px -4px 8px #3a3a3a;
  }
`;

export const SiderContent = styled.div`
  overflow-y: auto;
  overflow-x: hidden;
  max-height: calc(100vh - ${LAYOUT.mobile.headerHeight});
  padding: 1rem;
  background: #2e2e2e;
  border-radius: 12px;
  box-shadow: inset 8px 8px 16px #1e1e1e, inset -8px -8px 16px #3a3a3a;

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
  padding: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2e2e2e;
  border-radius: 12px;
  box-shadow: 4px 4px 8px #1e1e1e, -4px -4px 8px #3a3a3a;

  @media only screen and (${media('md')}) {
    height: ${LAYOUT.desktop.headerHeight};
    padding: 1rem 1.5rem;
  }
`;

export const BrandSpan = styled.span`
  margin: 0 1rem;
  font-weight: bold;
  font-size: 1.25rem;
  color: #fff;
`;
