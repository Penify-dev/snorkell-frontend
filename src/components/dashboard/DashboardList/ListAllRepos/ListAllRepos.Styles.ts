// ListAllRepos.Styles.ts
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';
import styled from 'styled-components';

export const OuterBaseCard = styled(BaseCard)`
  background: #2a2a2a;
  border: none;
  background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
  border-radius: 20px;
  border: none;
  box-shadow: 
    8px 8px 16px rgba(0, 0, 0, 0.2),
    -8px -8px 16px rgba(255, 255, 255, 0.05);
  
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  
  &:hover {
    box-shadow: 
      12px 12px 24px rgba(0, 0, 0, 0.25),
      -12px -12px 24px rgba(255, 255, 255, 0.08);
    transform: translateY(-2px);
  }

  .ant-card-head {
    border-bottom: none;
    padding: 16px 24px;
    font-size: 1.25rem;
    color: #e0e0e0;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  .ant-card-body {
    padding: 24px;
    @media only screen and (${media('xl')}) {
      padding: 32px 48px !important;
    }
  }
`;

export const InnerBaseCard = styled(BaseCard)`
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  border: none;

  /* A dark-ish base color with a subtle gradient */
  background-color: #2a2a2a;
  background: linear-gradient(145deg, #292929, #2e2e2e);

  /* Outer + inset shadows for a “soft pillow” look */
  box-shadow:
    /* Outer, bottom-right shadow (darker) */
    10px 10px 22px rgba(0, 0, 0, 0.6),
    /* Outer, top-left highlight */
    -10px -10px 22px rgba(60, 60, 60, 0.06),
    /* Inset shadow to give a velvety dip */
    inset 0 0 10px rgba(0, 0, 0, 0.3);
  
  transition: all 0.3s ease;

  /* 
   * Subtle texture overlay.
   * You can swap this out for your own pattern, 
   * or remove it if you prefer a clean look.
   */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    /* Very subtle radial highlights in corners */
    background: 
      radial-gradient(circle at top left, rgba(255, 255, 255, 0.02), transparent 60%), 
      radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.02), transparent 60%);
    background-repeat: no-repeat;
    pointer-events: none;
    z-index: 1;
    /* Mix-blend or overlay can enhance the “soft” effect */
    mix-blend-mode: overlay;
  }

  /* Position content above the texture layer */
  .ant-card-body {
    position: relative;
    z-index: 2;
    padding: 16px;
  }

  span {
    color: #ffffff;
    opacity: 0.9;
    font-weight: 500;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  }

  /* Hover: slightly scale up & adjust shadow for “lift” */
  &:hover {
    transform: scale(1.02);
    box-shadow:
      12px 12px 28px rgba(0, 0, 0, 0.65),
      -12px -12px 28px rgba(60, 60, 60, 0.06),
      inset 0 0 12px rgba(0, 0, 0, 0.35);
  }

  /* Active: pop it “inward” to simulate a pressed state */
  &:active {
    transform: scale(0.98);
    box-shadow: 
      inset 10px 10px 20px rgba(0, 0, 0, 0.5),
      inset -10px -10px 20px rgba(60, 60, 60, 0.05);
  }

  /* Premium style overrides: keep your existing logic */
  &.premium-card {
    border: 1px solid rgba(252, 180, 68, 0.3) !important;
    box-shadow:
      0 0 15px rgba(252, 180, 68, 0.3),
      10px 10px 22px rgba(0, 0, 0, 0.6),
      -10px -10px 22px rgba(60, 60, 60, 0.06),
      inset 0 0 10px rgba(0, 0, 0, 0.3);

    &::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(
        45deg,
        rgba(252, 180, 68, 0.1) 0%,
        rgba(252, 180, 68, 0) 50%
      );
      z-index: 1;
      /* uncomment if you want an animated "shine" 
      animation: shine 3s infinite;
      */
    }
  }

  @keyframes shine {
    0% {
      transform: translate(0, 0);
    }
    100% {
      transform: translate(100%, 100%);
    }
  }
`;

export const TransparentCard = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  background: rgba(51, 156, 253, 0.1);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
  z-index: 2;

  &:hover {
    opacity: 1;
  }

  &.premium-card {
    background: rgba(252, 180, 68, 0.15);
    
    .anticon {
      color: #fcb444 !important;
      filter: drop-shadow(0 0 8px rgba(252, 180, 68, 0.6));
    }
  }

  .anticon {
    color: #ffffff !important;
    filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.2));
  }
`;