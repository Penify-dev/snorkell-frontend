// SecuritySettings.styles.ts
import styled from 'styled-components';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';

/**
 * A dark, gradient-based card with
 * a subtle raised (outward) box-shadow.
 */
export const NeumorphicSecurityCard = styled(BaseCard)`
  background: linear-gradient(145deg, #2a2a2a, #1f1f1f);
  border-radius: 10px;
  box-shadow:
    8px 8px 16px rgba(0, 0, 0, 0.4),
    -8px -8px 16px rgba(255, 255, 255, 0.02);
  border: none;

  /* Provide a consistent color for the text inside */
  color: #ffffff;
  
  /* Optional slight lift on hover (if you want):
  &:hover {
    transform: translateY(-3px);
    box-shadow:
      10px 10px 20px rgba(0, 0, 0, 0.5),
      -10px -10px 20px rgba(255, 255, 255, 0.03);
  }
  */
`;
