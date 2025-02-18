// ConnectAccountItem.styles.ts
import styled from 'styled-components';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';

/** 
 * If you have theme-based colors (like theme.neumorphicDark, etc.),
 * replace #2f2f2f, #1c1c1c, and #444444 with your theme variables.
 */

/** Slightly smaller image (e.g., 60px tall) **/
export const AccountImage = styled.img`
  width: 100%;
  height: 60px;
  object-fit: cover;
  border-top-left-radius: ${({ theme }) => theme.borderRadius};
  border-top-right-radius: ${({ theme }) => theme.borderRadius};
`;

/** Container for info text and the avatar, with reduced padding **/
export const AccountInfo = styled.div`
  position: relative;
  padding: 0.5rem 0.75rem; /* smaller padding */
`;

/** Row for the “title” or any sub-items side-by-side **/
export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

/** Smaller heading **/
export const Title = styled(BaseTypography.Title)`
  margin-bottom: 0 !important;
  font-size: ${({ theme }) => theme.fontSizes.xs}; /* smaller text */
  color: #ffffff; /* or theme.textMain, etc. */
`;

/** Position the avatar in the top-right or top-left corner **/
export const IconAvatarWrapper = styled.div`
  position: absolute;
  top: -18px;
  right: 0.75rem;
  border-radius: 50%;
`;

/** The connect button is also smaller with subtle inset shadows **/
export const ConnectButton = styled(BaseButton)`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem 0.5rem;
  font-size: ${({ theme }) => theme.fontSizes.xxs};
  border: none;
  background: #2f2f2f;
  color: #ffffff;

  box-shadow:
    inset 1px 1px 3px #1c1c1c,
    inset -1px -1px 3px #444444;
  
  transition: all 0.2s ease;

  &:hover {
    box-shadow:
      inset 1px 1px 3px #1c1c1c,
      inset -1px -1px 3px #444444,
      0 0 0 2px #00509a; /* small highlight ring */
  }
`;

/** Small, dark, neumorphic card **/
export const Card = styled(BaseCard)`
  background: #2f2f2f;
  border-radius: 8px;
  overflow: hidden;
  border: none;
  margin: 0.5rem 0; /* spacing between items */

  /* Slightly smaller, softer shadow: */
  box-shadow:
    4px 4px 8px #1c1c1c, 
    -4px -4px 8px #444444;

  &.ant-card-bordered {
    border: 2px solid #30af5b; /* highlight if “connected” */
  }

  /* Optional subtle hover effect: intensify shadow slightly */
  &:hover {
    box-shadow:
      5px 5px 10px #1c1c1c,
      -5px -5px 10px #444444;
  }
`;

/** The wrapper for the entire “Connect Account” section **/
export const SectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem; /* smaller gap between cards */
`;
