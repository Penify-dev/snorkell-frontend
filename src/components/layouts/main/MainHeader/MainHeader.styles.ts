// MainHeader.styles.ts
import { BaseLayout } from '@app/components/common/BaseLayout/BaseLayout';
import { LAYOUT } from '@app/styles/themes/constants';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const Header = styled(BaseLayout.Header)`
  line-height: 1.5;
  background: #2a2a2a;
  padding: 1rem 2rem;
  box-shadow: 5px 5px 15px #1f1f1f,
             -5px -5px 15px #353535;
  border-bottom: none;
  position: relative;
  z-index: 1;

  @media only screen and (${media('md')}) {
    height: ${LAYOUT.desktop.headerHeight};
    padding: 0 3rem;
  }

  @media only screen and (${media('xl')}) {
    padding: 0 4rem;
  }
`;

export const TitleColumn = styled.div`
  display: flex;
  align-items: center;
  padding-left: 1rem;
  border-radius: 12px;
  background: #2a2a2a;
  box-shadow: inset 5px 5px 10px #1f1f1f,
             inset -5px -5px 10px #353535;
`;

export const ProfileColumn = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-right: 1rem;
`;

export const MobileBurger = styled.div<{ isCross: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #2a2a2a;
  box-shadow: ${({ isCross }) => 
    isCross 
      ? 'inset 5px 5px 10px #1f1f1f, inset -5px -5px 10px #353535' 
      : '5px 5px 10px #1f1f1f, -5px -5px 10px #353535'};
  position: relative;
  transition: all 0.2s ease;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background: #e0e0e0;
    height: 2px;
    width: 24px;
    left: 8px;
    transition: all 0.3s ease;
  }

  &::before {
    top: ${({ isCross }) => (isCross ? '19px' : '13px')};
    transform: ${({ isCross }) => (isCross ? 'rotate(45deg)' : 'none')};
  }

  &::after {
    top: ${({ isCross }) => (isCross ? '19px' : '25px')};
    transform: ${({ isCross }) => (isCross ? 'rotate(-45deg)' : 'none')};
  }
`;