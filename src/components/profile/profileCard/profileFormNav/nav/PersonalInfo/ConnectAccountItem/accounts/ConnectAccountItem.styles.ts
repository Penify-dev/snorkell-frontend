import styled from 'styled-components';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { media } from '@app/utils/utils';

interface CardInternalProps {
  $img: string;
  $isCompact?: boolean;
}

export const AccountImage = styled.img<{ $isCompact?: boolean }>`
  animation: imgOut 0.5s;
  width: 100%;
  height: ${props => props.$isCompact ? '90px' : '120px'};
  object-fit: cover;
  border-top-left-radius: ${({ theme }) => theme.borderRadius};
  border-top-right-radius: ${({ theme }) => theme.borderRadius};
`;

export const AccountInfo = styled.div<{ $isCompact?: boolean }>`
  position: relative;
  padding: ${props => props.$isCompact ? '1.5rem 1rem 1rem' : '2rem 1.25rem 1.5rem'};
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  &:not(:last-of-type) {
    margin-bottom: 0.1rem;
  }
`;

export const Title = styled(BaseTypography.Title)`
  transition: all 0.5s ease;

  &.ant-typography {
    margin-bottom: 0;
    font-size: ${({ theme }) => theme.fontSizes.md};
  }
`;

export const IconAvatarWrapper = styled.div<{ $isCompact?: boolean }>`
  transition: all 0.5s ease;
  position: absolute;
  top: ${props => props.$isCompact ? '-35px' : '-45px'};
  border-radius: 50%;
`;

export const ConnectButton = styled(BaseButton)<{ $isCompact?: boolean }>`
  transition: all 0.5s ease;
  position: absolute;
  top: ${props => props.$isCompact ? '30px' : '40px'};
  right: ${props => props.$isCompact ? '30px' : '40px'};
  padding: ${props => props.$isCompact ? '8px 12px' : '10px 14px'};
  font-size: ${({ theme }) => theme.fontSizes.md};
  border-style: solid;
`;

export const Card = styled(BaseCard)<CardInternalProps>`
  overflow: hidden;
  border-width: 3px;
  &.ant-card-bordered {
    border-color: green;
  }

  &:hover {
    & {
      background: ${(props) => `url(${props.$img})`};
      background-repeat: no-repeat;
      background-size: cover;
      background-position: center;
      position: relative;
    }

    ${AccountImage} {
      animation: imgIn 0.5s;
      animation-fill-mode: forwards;
    }

    ${Title} {
      color: ${({ theme }) => theme.textSecondary};
    }

    ${IconAvatarWrapper} {
      transform: translateY(-70px) scale(1.1);
    }

    ${ConnectButton} {
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(1.1);
      position: absolute;
    }
  }

  @keyframes imgIn {
    99% {
      transform: scale(2);
    }

    100% {
      opacity: 0;
    }
  }

  @keyframes imgOut {
    0% {
      transform: scale(2);
    }

    100% {
      transform: scale(1);
    }
  }
`;

export const SectionWrapper = styled.div`
  @media only screen and (${media('md')}) {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 1.25rem;
    margin-bottom: 1.5rem;
  }
`;
