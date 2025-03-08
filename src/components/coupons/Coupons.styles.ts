import styled from 'styled-components';
import { BaseCard } from '../common/BaseCard/BaseCard';
import { BaseButton } from '../common/BaseButton/BaseButton';

export const NeumorphicContainer = styled.div`
  background: #2a2a2a;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 
    8px 8px 16px rgba(0, 0, 0, 0.4),
    -8px -8px 16px rgba(255, 255, 255, 0.05);
`;

export const StatsCard = styled(BaseCard)`
  background: linear-gradient(145deg, #2d2d2d, #262626);
  border: none;
  border-radius: 15px;
  
  /* Convex effect */
  box-shadow:
    6px 6px 12px rgba(0, 0, 0, 0.5),
    -6px -6px 12px rgba(255, 255, 255, 0.05);
  
  &:hover {
    transform: translateY(-2px);
  }
`;

export const RedeemButton = styled(BaseButton)`
  /* Concave effect when not pressed */
  background: linear-gradient(145deg, #262626, #2d2d2d);
  border: none;
  box-shadow: 
    inset 4px 4px 8px rgba(0, 0, 0, 0.5),
    inset -4px -4px 8px rgba(255, 255, 255, 0.05);
  
  /* Pressed state */
  &:active {
    background: linear-gradient(145deg, #2d2d2d, #262626);
    box-shadow:
      inset 6px 6px 12px rgba(0, 0, 0, 0.7),
      inset -6px -6px 12px rgba(255, 255, 255, 0.07);
  }
`;

export const StatsContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  /* Flat neumorphic effect */
  background: #2a2a2a;
  padding: 1.5rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 
    4px 4px 8px rgba(0, 0, 0, 0.2),
    -4px -4px 8px rgba(255, 255, 255, 0.03);
`;
