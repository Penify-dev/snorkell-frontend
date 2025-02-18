import styled from 'styled-components';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';

/** 
 * If you want these colors to come from your theme, 
 * replace #2f2f2f, #1c1c1c, and #444444 with theme variables. 
 */

/** Image at the top of the card **/
export const AccountImage = styled.img`
  width: 100%;
  height: 80px; /* smaller image */
  object-fit: cover;
  border-top-left-radius: ${({ theme }) => theme.borderRadius};
  border-top-right-radius: ${({ theme }) => theme.borderRadius};
`;

/** Card content container **/
export const AccountInfo = styled.div`
  position: relative;
  padding: 1rem;
`;

/** Simple row to align the text/title and any other action **/
export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

/** Slightly smaller title text **/
export const Title = styled(BaseTypography.Title)`
  margin-bottom: 0 !important;
  font-size: ${({ theme }) => theme.fontSizes.sm}; 
  color: #ffffff; /* or theme.textMain, etc. */
`;

/** Avatar container for provider icon (e.g. Google, GitHub) **/
export const IconAvatarWrapper = styled.div`
  position: absolute;
  top: -20px;
  right: 1rem;
  border-radius: 50%;
`;

/** Connect Button with a subtle inset shadow and smaller size **/
export const ConnectButton = styled(BaseButton)`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  padding: 0.5rem 0.75rem;
  border: none;
  background: #2f2f2f;
  color: #ffffff;

  /* Dark neumorphic effect */
  box-shadow:
    inset 2px 2px 4px #1c1c1c,
    inset -2px -2px 4px #444444;

  transition: all 0.3s ease;

  &:hover {
    box-shadow:
      inset 2px 2px 4px #1c1c1c,
      inset -2px -2px 4px #444444,
      0 0 0 2px #0085ff; /* slight highlight ring on hover */
  }
`;

/** The card container itself with a dark, raised neumorphic look **/
export const Card = styled(BaseCard)`
  background: #2f2f2f;
  border-radius: 10px;
  overflow: hidden;
  border: none; /* remove default antd border */
  margin: 0.5rem 0; /* some spacing */

  box-shadow:
    6px 6px 12px #1c1c1c,   /* dark drop shadow */
    -6px -6px 12px #444444; /* light “highlight” shadow */

  /* If "connected" => you can add a subtle border or highlight */
  &.ant-card-bordered {
    border: 2px solid #30af5b; /* or theme.success, or remove entirely */
  }

  /* On hover, simply intensify the shadow a bit (optional) */
  &:hover {
    box-shadow:
      8px 8px 16px #1c1c1c,
      -8px -8px 16px #444444;
  }
`;

/** Responsive container for the entire “Connect Account” section **/
export const SectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;
