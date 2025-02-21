// MainLayout.styles.ts
import styled from 'styled-components';
import { media } from '@app/utils/utils';
import { BaseLayout } from '@app/components/common/BaseLayout/BaseLayout';

export const LayoutMaster = styled(BaseLayout)`
  background: #1a1a1a;
  position: relative;
  display: flex;
`;

export const LayoutMain = styled(BaseLayout)`
  flex: 1;
  position: relative;
  z-index: 2;
  background: #1c1c1b;
  height: max-content;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  min-height: 100vh;
  box-shadow: -8px 0 24px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(12px);
  border-left: 1px solid rgba(255, 255, 255, 0.05);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -2px;
    height: 100%;
    width: 4px;
    background: linear-gradient(
      180deg,
      rgba(224, 224, 224, 0.1) 0%,
      rgba(64, 64, 64, 0.4) 50%,
      rgba(224, 224, 224, 0.1) 100%
    );
  }

`;

export const MainContent = styled.div`
  // background: rgba(42, 42, 42, 0.6);
  border-radius: 16px;
  // box-shadow: 8px 8px 24px #1a1a1a,
             -8px -8px 24px #2a2a2a;

  @media only screen and (${media('md')}) {
    margin: 24px;
    padding: 0px 32px 32px 65px;
  }

  @media only screen and (${media('xl')}) {
    margin: 24px;
    padding: 0px 32px 32px 32px;
  }
`;