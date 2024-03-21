import styled from 'styled-components';

export const StyledFooter = styled.footer`
  font-size: 8px;
  margin-top: 12px;

  &.personal {
    margin-top: 8px;
    p,
    a {
      display: inline-block;
      margin-right: 4px;
    }

    a {
      margin-left: 4px;
    }
  }
  @media screen and (min-width: 768px) {
    font-size: 10px;
  }

  @media screen and (min-width: 1280px) {
    font-size: 12px;
  }
`;
