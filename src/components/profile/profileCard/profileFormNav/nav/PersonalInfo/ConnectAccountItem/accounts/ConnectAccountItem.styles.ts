import styled, { css } from 'styled-components';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';
import { BaseAvatar } from '@app/components/common/BaseAvatar/BaseAvatar';

/** 
 * Extra small styling for a dark, neumorphic effect.
 * Replace hard-coded #2f2f2f, #1c1c1c, #444444 with your theme colors if desired.
 */

interface CardProps {
  $connected?: boolean;
}

/** Wrapper around the avatar icon (Google/Github) */
export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0.5rem; 
`;

/** Minimal “title” text under the icon */
export const Title = styled(BaseTypography.Text)`
  margin-top: 0.25rem;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: #fff; /* or theme.textLight, etc. */
`;

/** The entire card to show the provider (Google, GitHub). */
export const Card = styled(BaseCard)<CardProps>`
  position: relative;
  width: 45px;     /* small, fixed width */
  height: 45px;    /* small, fixed height */
  background: #2f2f2f;
  border-radius: 8px;
  overflow: hidden;
  margin: 0.5rem 0;
  cursor: ${({ $connected }) => ($connected ? 'default' : 'pointer')};

  // .ant-card-body {
  //   padding: 0; /* remove default padding */
  // }

  /* Dark neumorphic shadow */
  box-shadow:
    4px 4px 8px #1c1c1c, 
    -4px -4px 8px #444444;

  /* If connected, use a green border highlight or something subtle */
  ${(p) =>
    p.$connected &&
    css`
      border: 2px solid #30af5b; /* or theme.success */
    `}

  /* If NOT connected => grayscale the entire card  */
  ${(p) =>
    !p.$connected &&
    css`
      filter: grayscale(1);
    `}
  
  /* Hover effect for non-connected cards only */
  &:hover {
    ${({ $connected }) =>
      !$connected &&
      css`
        box-shadow:
          5px 5px 10px #1c1c1c,
          -5px -5px 10px #444444;
        filter: grayscale(0.7);
      `}
  }
`;

/** A small, circular avatar for the provider icon */
export const ProviderAvatar = styled(BaseAvatar)`
  width: 40px !important;
  height: 40px !important;
  border-radius: 50%;
`;
