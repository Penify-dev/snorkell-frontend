import { BaseRadio } from '@app/components/common/BaseRadio/BaseRadio';
import styled from 'styled-components';

export const SettingsOverlayMenu = styled.div`
  width: 15rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
`;

export const SettingsHeader = styled.div`
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--heading-color);
  border-bottom: 1px solid var(--border-color);
  background-color: var(--background-color);
`;

export const RadioBtn = styled(BaseRadio)`
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;