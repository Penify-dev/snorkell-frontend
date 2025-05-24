import styled, { css } from 'styled-components';

interface ActiveProps {
  $isActive: boolean;
}

interface SelectedProps {
  $isSelected: boolean;
}

// Main wrapper for the currency picker
export const CurrencyWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0.5rem 0;
`;

// Title for the currency section
export const CurrencyTitle = styled.h4`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-main-color);
  margin: 0 0 0.75rem 0;
  padding: 0 0.5rem;
`;

// Container for currency options
export const CurrencyOptions = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

// Individual currency option row
export const CurrencyOption = styled.div<ActiveProps>`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-left: 3px solid transparent;
  
  ${props => props.$isActive && css`
    background-color: rgba(var(--primary-rgb), 0.08);
    border-left-color: var(--primary-color);
  `}
  
  &:hover {
    background-color: rgba(var(--primary-rgb), 0.05);
  }
`;

// Custom radio button indicator
export const CurrencyRadio = styled.div<SelectedProps>`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${props => props.$isSelected ? 'var(--primary-color)' : 'var(--border-color)'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  background: ${props => props.$isSelected ? 'var(--primary-color)' : 'transparent'};
  color: white;
  font-size: 0.75rem;
  transition: all 0.2s ease;
`;

// Wrapper for currency icon
export const CurrencyIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: rgba(var(--primary-rgb), 0.1);
  border-radius: 8px;
  margin-right: 12px;
  color: var(--primary-color);
  
  & span[role='img'] {
    font-size: 1rem;
  }
`;

// Container for currency details
export const CurrencyDetail = styled.div`
  display: flex;
  flex-direction: column;
`;

// Currency name styling
export const CurrencyName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-main-color);
`;

// Currency code styling
export const CurrencyCode = styled.span`
  font-size: 0.75rem;
  color: var(--text-light-color);
  margin-top: 2px;
`;

// For backward compatibility - hidden
export const ButtonGroup = styled.div`
  display: none;
`;

export const Btn = styled.button`
  display: none;
`;

export const ActiveMark = styled.span`
  display: none;
`;

export const CurrencyButton = styled.button`
  display: none;
`;

export const CurrencyButtonGroup = styled.div`
  display: none;
`;

export const CurrencyLabel = styled.div`
  display: none;
`;
