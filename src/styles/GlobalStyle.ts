import * as styled from 'styled-components';
import { resetCss } from './resetCss';
import { colorTypeFrom } from '@app/utils/utils';

export default styled.createGlobalStyle`
  ${resetCss}

  :root {
    color-scheme: light dark;
  }

  [data-no-transition] * {
    transition: none !important;
  }

  body {
    font-family: ${({ theme }) => theme.fontFamilies.main}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    font-feature-settings: "liga", "kern";
    font-synthesis: none;
  }
  
  button,
  input {
    font-family: inherit;
  }

  .ant-menu-vertical {
    .ant-menu-item {
      .ant-menu-title-content {
        a {
          font-size: ${({ theme }) => theme.fontSizes.md};
          color: ${({ theme }) => theme.textMain};

          &:hover,
          :active {
            color: ${({ theme }) => theme.primary6};
          }
        }
      }
    }
    .ant-menu-item-selected {
      .ant-menu-title-content {
        a {
          color: inherit;
        }
      }
    }
  }

  .ant-tooltip {
    .ant-tooltip-content {
      .ant-tooltip-inner {
        min-width: 30px;
        min-height: 32px;
        font-size: ${({ theme }) => theme.fontSizes.md};
      }
    }
  }

  .ant-notification {
    ${({ theme }) =>
      (['info', 'success', 'warning', 'error'] as const).map(
        (notification) => styled.css`
          .ant-notification-notice-${notification} {
            border: 1px solid ${theme[colorTypeFrom(notification)]};
            background: ${theme.notification[colorTypeFrom(notification)]};
          }
        `,
      )}
  }
`;
