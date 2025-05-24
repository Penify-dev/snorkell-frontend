import styled from 'styled-components';

export const StyledFooter = styled.footer`
  font-size: 8px;
  margin-top: 8px;
  padding: 5px 0;

  &.personal {
    margin-top: 5px;
    p,
    a {
      display: inline-block;
      margin-right: 2px;
    }

    a {
      margin-left: 2px;
    }
  }
  @media screen and (min-width: 768px) {
    font-size: 9px;
  }

  @media screen and (min-width: 1280px) {
    font-size: 10px;
  }
`;
