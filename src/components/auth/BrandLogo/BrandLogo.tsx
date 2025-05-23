import React from 'react';
import styled from 'styled-components';
import darkLogo from '@app/assets/penify-dark-logo.png';
import lightLogo from '@app/assets/penify-light-logo.png';

interface BrandLogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'light' | 'dark';
}

const LogoContainer = styled.div<{$size: string}>`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${props => props.$size === 'small' ? '1rem' : props.$size === 'medium' ? '1.5rem' : '2rem'};
`;

const LogoImage = styled.img<{$size: string}>`
  height: ${props => props.$size === 'small' ? '32px' : props.$size === 'medium' ? '42px' : '52px'};
  width: auto;
  object-fit: contain;
`;

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'medium', variant = 'dark' }) => {
  const logoSrc = variant === 'light' ? lightLogo : darkLogo;
  
  return (
    <LogoContainer $size={size}>
      <LogoImage src={logoSrc} alt="Penify Logo" $size={size} />
    </LogoContainer>
  );
};

export default BrandLogo;
