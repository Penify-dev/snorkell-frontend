import styled, { css } from 'styled-components';
import { media, normalizeProp } from '@app/utils/utils';
import { defaultPaddings } from '@app/interfaces/interfaces';

interface ContentWrapperProps {
  isEmptyHistory: boolean;
}

export const ContentWrapper = styled.div<ContentWrapperProps>`
  ${(props) =>
    !props.isEmptyHistory &&
    css`
      margin: ${normalizeProp([0, 0, -defaultPaddings.xs[0], 0])};
    `}

  @media only screen and (${media('md')}) {
    ${(props) =>
      !props.isEmptyHistory &&
      css`
        margin: ${normalizeProp([0, -defaultPaddings.md[1], -defaultPaddings.md[0], -defaultPaddings.md[1]])};
      `}
  }

  @media only screen and (${media('xl')}) {
    margin: 0;
  }
`;
