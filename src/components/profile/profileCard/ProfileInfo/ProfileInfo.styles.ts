/* ProfileInfo.styles.ts */
import styled from 'styled-components';
import { media } from '@app/utils/utils';
import { BaseTypography } from '@app/components/common/BaseTypography/BaseTypography';

interface FullnessLineProps {
  width: number;
}

export const Wrapper = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
`;

/**
 * Container for the avatar circle (with a subtle 3D ring).
 */
export const ImgWrapper = styled.div`
  width: 6.9375rem;
  margin: 0 auto 1.25rem auto;
  display: flex;
  justify-content: center;
  border-radius: 50%;
  
  /* 
    Dark, neumorphic background with subtle highlights/shadows 
    to give the ring a 3D feeling.
  */
  background: linear-gradient(145deg, #2d2d2d, #1a1a1a);
  box-shadow:
    8px 8px 16px rgba(0, 0, 0, 0.3),
    -8px -8px 16px rgba(255, 255, 255, 0.02);

  @media only screen and (${media('xl')}) {
    width: 11.125rem;
    margin: 0 auto 2rem auto;
  }

  & > span {
    /* 
      The <BaseAvatar> container. We center it with some margin 
      so the ring effect is visible around it.
    */
    margin: 5px;
    width: calc(100% - 10px);
    height: calc(100% - 10px);

    @media only screen and (${media('xl')}) {
      margin: 7px;
      width: calc(100% - 14px);
      height: calc(100% - 14px);
    }

    /* 
      (Optional) Additional styles if you want the avatar itself 
      to appear “pushed in.”  The .ant-avatar is the container 
      around the <img> in antd. 
    */
    .ant-avatar {
      background: linear-gradient(#333, #222);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow:
        inset 3px 3px 6px rgba(0, 0, 0, 0.5),
        inset -3px -3px 6px rgba(255, 255, 255, 0.02);
      border-radius: 50%;
    }

    /* If you want the actual <img> inside the avatar to have an inset shadow */
    .ant-avatar img {
      border-radius: 50%;
      box-shadow:
        inset 1px 1px 2px rgba(0, 0, 0, 0.5),
        inset -1px -1px 2px rgba(255, 255, 255, 0.03);
    }
  }
`;

/**
 * Engraved-looking text:
 *  - One darker shadow (bottom-right).
 *  - One lighter shadow (top-left).
 */
export const Title = styled(BaseTypography.Text)`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  margin-bottom: 0.5rem;
  color: #e2e2e2; /* Slightly lighter than pure white */

  /* The key: layering “dark + light” shadows to simulate an inset (engraved) look. */
  text-shadow:
    1px 1px 2px rgba(0, 0, 0, 0.7),     /* bottom-right darker shadow */
    -1px -1px 2px rgba(255, 255, 255, 0.1); /* top-left subtle highlight */

  @media only screen and (${media('xl')}) {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    margin-bottom: 1rem;
  }
`;

export const Subtitle = styled(BaseTypography.Text)`
  margin-bottom: 2rem;
  color: #a5a5a5; /* Lighter text color for dark backgrounds */

  @media only screen and (${media('xl')}) {
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    font-size: ${({ theme }) => theme.fontSizes.md};
    margin-bottom: 2.5rem;
  }
`;

/**
 * If you want the fullness bar also to be neumorphic, keep it consistent.
 */
export const FullnessWrapper = styled.div`
  border-radius: 50px;
  background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
  box-shadow:
    inset 3px 3px 6px rgba(0, 0, 0, 0.2),
    inset -3px -3px 6px rgba(255, 255, 255, 0.05);
  /* Just set a fixed height or place children that define height. */
  height: 1.875rem;
  margin-bottom: 0.625rem;
`;

export const FullnessLine = styled.div<FullnessLineProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center; /* center text if needed */
  height: 100%;
  border-radius: 50px;
  width: ${(props) => props.width}%;
  background: ${({ theme }) => `linear-gradient(90deg, ${theme.warning} 0%, ${theme.error} 100%)`};
  box-shadow: 
    inset 3px 3px 6px rgba(0, 0, 0, 0.2),
    inset -3px -3px 6px rgba(255, 255, 255, 0.05);

  @media only screen and (${media('xl')}) {
    font-size: ${({ theme }) => theme.fontSizes.md};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    padding-right: 0.875rem;
  }
`;

export const Text = styled(BaseTypography.Text)`
  font-size: ${({ theme }) => theme.fontSizes.xxs};
  text-align: left;
  color: ${({ theme }) => theme.textMain};

  @media only screen and (${media('md')}) {
    text-align: center;
  }

  @media only screen and (${media('xl')}) {
    font-size: ${({ theme }) => theme.fontSizes.xs};
    text-align: left;
  }
`;
