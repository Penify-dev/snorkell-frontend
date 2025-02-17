import styled, { css } from 'styled-components';
import { Card as AntCard } from 'antd';
import { normalizeProp } from '@app/utils/utils';
import { media } from '@app/utils/utils';

interface CardInternalProps {
  $padding: string | number | readonly [number, number];
  $autoHeight: boolean;
}

export const Card = styled(AntCard)<CardInternalProps>`
  display: flex;
  flex-direction: column;

  /* 
    ————————————————————————
    NEUMORPHIC BACKGROUND & SHADOW
    ————————————————————————  
    1) Subtle gradient background for a soft effect.
    2) Outward box-shadows for a raised look.
    3) Rounded corners to match typical neumorphic designs.
  */
  background: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.02) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
  border-radius: 16px;
  border: none;
  box-shadow:
    8px 8px 20px rgba(0, 0, 0, 0.2),
    -8px -8px 20px rgba(255, 255, 255, 0.08);

  /* 
    Smooth hover transition that slightly lifts the card 
    and emphasizes shadows.
  */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  &:hover {
    transform: translateY(-3px);
    box-shadow:
      12px 12px 30px rgba(0, 0, 0, 0.25),
      -12px -12px 30px rgba(255, 255, 255, 0.12);
  }

  /* Adjust height if $autoHeight prop is used */
  ${(props) =>
    props.$autoHeight &&
    css`
      height: 100%;
    `}

  /* 
    ————————————————————————
    ANT DESIGN OVERRIDES
    ————————————————————————  
  */
  .ant-card-head {
    background-color: transparent; /* let the gradient show through */
    border-bottom: 0;
    font-weight: ${({ theme }) => theme.fontWeights.bold};
    padding-top: 15px;
    padding-bottom: 15px;
    min-height: 36px;

    @media only screen and (${media('md')}) {
      padding-top: 20px;
      padding-bottom: 0;
      min-height: 48px;
    }

    @media only screen and (${media('xl')}) {
      font-size: ${({ theme }) => theme.fontSizes.xxl};
    }

    /* Title area styles */
    .ant-card-head-title {
      white-space: unset;
      overflow: unset;
      padding-bottom: 0;

      @media only screen and (${media('xl')}) {
        padding-bottom: 0.25rem;
      }
    }
  }

  .ant-card-body {
    flex-grow: 1;
    background-color: transparent; /* keep the gradient consistent */
    padding: ${(props) => props.$padding && normalizeProp(props.$padding)};
  }

  /* Remove the default bordered styles from AntD if present */
  .ant-card-bordered {
    border: none !important;
  }
`;
