import { theme } from 'antd';

/**
 * This file provides typography overrides for Ant Design components
 * to ensure consistent typography across the enterprise application
 */
export const getAntdTypographyOverrides = () => {
  return {
    algorithm: theme.defaultAlgorithm,
    token: {
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
      fontFamilyCode: '"SF Mono", SFMono-Regular, ui-monospace, Menlo, Consolas, Monaco, monospace',
      fontSize: 16,
      fontSizeIcon: 16,
      fontWeightStrong: 600,
      lineHeight: 1.5,
      lineHeightHeading1: 1.25,
      lineHeightHeading2: 1.25,
      lineHeightHeading3: 1.25,
      lineHeightHeading4: 1.25,
      lineHeightHeading5: 1.25,
    },
    components: {
      Typography: {
        titleMarginBottom: 16,
        titleMarginTop: 0,
      },
    }
  };
};
