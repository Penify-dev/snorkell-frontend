import styled from 'styled-components';

export const TutorialWrapper = styled.div`
  .react-joyride__tooltip {
    background: #1a1a1a !important;
    border-radius: 12px !important;
    box-shadow: 5px 5px 15px rgba(0, 0, 0, 0.3),
                -5px -5px 15px rgba(255, 255, 255, 0.05) !important;
  }

  .react-joyride__button {
    background: #2a2a2a !important;
    border-radius: 8px !important;
    box-shadow: 3px 3px 8px rgba(0, 0, 0, 0.2),
                -3px -3px 8px rgba(255, 255, 255, 0.05) !important;
    &:hover {
      background: #333 !important;
    }
  }
`;

export const LargeTutorialContent = styled.div`
  color: #fff;
  padding: 20px;
  
  .feature-carousel {
    background: #1a1a1a;
    border-radius: 12px;
    padding: 20px;
    
    .ant-image {
      width: 100%;
      margin: 20px 0;
      img {
        max-height: 50vh;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2);
      }
    }

    .feature-title {
      color: #fff;
      font-size: 24px;
      margin-bottom: 16px;
      text-align: center;
    }

    .description {
      color: #ccc;
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 24px;
      text-align: center;
    }

    .ant-carousel .slick-dots li button {
      background: #444;
      box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.2);
    }

    .ant-carousel .slick-dots li.slick-active button {
      background: #1890ff;
    }
  }
`;

export const SmallTutorialContent = styled.div`
  color: #fff;
  font-size: 16px;
  padding: 16px;
  background: #1a1a1a;
  border-radius: 8px;
  box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.2);
`;
