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
    border-radius: 16px;
    padding: 30px;
    box-shadow: 8px 8px 16px rgba(0, 0, 0, 0.4),
                -8px -8px 16px rgba(255, 255, 255, 0.05);
    
    .content {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .title-section {
      background: #212121;
      border-radius: 12px;
      padding: 20px;
      box-shadow: inset 3px 3px 6px rgba(0, 0, 0, 0.2),
                  inset -3px -3px 6px rgba(255, 255, 255, 0.05);
    }

    .feature-title {
      color: #fff;
      font-size: 28px;
      font-weight: 600;
      margin: 0;
      text-align: center;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }

    .description-section {
      background: #242424;
      border-radius: 12px;
      padding: 24px;
      margin: 0;
      box-shadow: inset 3px 3px 6px rgba(0, 0, 0, 0.2),
                  inset -3px -3px 6px rgba(255, 255, 255, 0.05);
    }

    .description {
      color: #e0e0e0;
      font-size: 16px;
      line-height: 1.6;
      margin: 0;
      text-align: center;

      a {
        color: #1890ff;
        text-decoration: none;
        position: relative;
        padding: 2px 4px;
        border-radius: 4px;
        background: rgba(24, 144, 255, 0.1);
        transition: all 0.3s ease;

        &:hover {
          background: rgba(24, 144, 255, 0.2);
        }
      }
    }

    .image-section {
      background: #1e1e1e;
      border-radius: 12px;
      padding: 20px;
      margin: 0;
      box-shadow: 8px 8px 16px rgba(0, 0, 0, 0.2),
                  -8px -8px 16px rgba(255, 255, 255, 0.05);
    }

    .ant-image {
      width: 100%;
      img {
        max-height: 45vh;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
    }

    .ant-carousel {
      .slick-dots {
        bottom: -30px;
        
        li {
          margin: 0 6px;
          
          button {
            width: 8px;
            height: 8px;
            border-radius: 4px;
            background: #333;
            transition: all 0.3s ease;
            box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.3),
                        inset -2px -2px 4px rgba(255, 255, 255, 0.05);
          }

          &.slick-active button {
            width: 24px;
            background: #1890ff;
            box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.2);
          }
        }
      }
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
