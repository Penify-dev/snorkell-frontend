import styled from 'styled-components';
import { BurgerIcon } from '@app/components/common/Burger/BurgerIcon';
import { BaseCollapse } from '../common/BaseCollapse/BaseCollapse';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { media } from '@app/utils/utils';

export const HeaderActionWrapper = styled.div`
  cursor: pointer;

  & > .ant-btn span[role='img'],
  .ant-badge {
    font-size: ${({ theme }) => theme.fontSizes.xl};

    @media only screen and (${media('md')}) {
      font-size: ${({ theme }) => theme.fontSizes.xxxl};
    }
  }

  & .ant-badge {
    display: inline-block;
  }
`;

export const DropdownCollapse = styled(BaseCollapse)`
  & > .ant-collapse-item > .ant-collapse-header {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-size: ${({ theme }) => theme.fontSizes.xs};
    color: ${({ theme }) => theme.primary};

    @media only screen and (${media('md')}) {
      font-size: ${({ theme }) => theme.fontSizes.md};
    }
  }

  & > .ant-collapse-item-disabled > .ant-collapse-header {
    cursor: default;

    & > span[role='img'] {
      display: none;
    }
  }
`;

export const BurgerCol = styled(BaseCol)`
  z-index: 999;
  display: flex;
`;

export const MobileBurger = styled(BurgerIcon)<{ isCross: boolean }>`
  width: 1.75rem;
  height: 1.75rem;
  margin-right: -0.5rem;
  color: ${(props) => (props.isCross ? props.theme.textSecondary : props.theme.textMain)};
`;

export const TitleColumn = styled(BaseCol)`
  padding: ${({ theme }) => `${theme.paddings.md} ${theme.paddings.xl}`};
`;

export const ProfileColumn = styled(BaseCol)`
  @media only screen and (${media('md')}) {
    padding: ${({ theme }) => `${theme.paddings.md} ${theme.paddings.xl}`};
  }
`;

export const HeaderAction = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 0.5rem;
  background: #2a2a2a;
  box-shadow: 5px 5px 10px #1f1f1f,
             -5px -5px 10px #353535;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: inset 5px 5px 10px #1f1f1f,
               inset -5px -5px 10px #353535;
  }

  svg {
    color: #e0e0e0;
    font-size: 1.25rem;
  }
`;