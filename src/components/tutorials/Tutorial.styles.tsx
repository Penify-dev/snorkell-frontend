import styled from 'styled-components';

export const TutorialWrapper = styled.div`
  .react-joyride__tooltip {
    background: #ffffff !important;
    border-radius: 8px !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
  }

  .react-joyride__button {
    background: #1890ff !important;
    border-radius: 4px !important;
    border: none !important;
    color: white !important;
    padding: 8px 16px !important;
    transition: all 0.2s !important;

    &:hover {
      background: #40a9ff !important;
      transform: translateY(-1px) !important;
    }
  }
`;

export const LargeTutorialContent = styled.div`
  color: white;
  max-width: 800px;
  margin: 0 auto;
  
  .feature-carousel {
    background: #1a1a1a;
    border-radius: 12px;
    
    .content {
      padding-top: 10px;
      padding-bottom: 10px;
      padding-left: 5px;
      padding-right: 5px;
      display: grid;
      gap: 24px;
      grid-template-rows: auto auto 1fr;
    }

    .title-section {
      text-align: center;
      margin-bottom: 8px;
    }

    .feature-title {
      color: #f3f4f6;
      font-size: 24px;
      font-weight: 600;
      margin: 0;
      letter-spacing: -0.02em;
    }

    .description-section {
      background: #f3f4f6;
      border-radius: 8px;
      padding: 16px;
    }

    .description {
      color: #4b5563;
      font-size: 16px;
      line-height: 1.6;
      margin: 0;

      a {
        color: #1890ff;
        text-decoration: none;
        font-weight: 500;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }

    .image-section {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 16px;
      background: #f9fafb;
      border-radius: 8px;
    }

    .ant-image {
      width: 100%;
      img {
        max-height: 40vh;
        object-fit: contain;
        border-radius: 4px;
        border: 1px solid #e5e7eb;
      }
    }

    .ant-carousel {
      .slick-dots {
        bottom: -24px;
        
        li {
          margin: 0 4px;
          
          button {
            width: 6px;
            height: 6px;
            border-radius: 3px;
            background: #d1d5db;
            transition: all 0.3s ease;
          }

          &.slick-active button {
            width: 20px;
            background: #1890ff !important;
          }
        }
      }

      .slick-prev, .slick-next {
        z-index: 1;
        width: 40px;
        height: 40px;
        background: rgba(0, 0, 0, 0.5) !important;
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        transition: all 0.2s;
        opacity: 0.7;

        &:hover {
          background: rgba(0, 0, 0, 0.8) !important;
          opacity: 1;
          transform: scale(1.1);
        }

        &::before {
          color: white;
          font-size: 18px;
          line-height: 1;
          opacity: 1;
          font-family: 'Arial';
        }
      }

      .slick-prev {
        left: 10px;
        &::before {
          content: '‹';
        }
      }

      .slick-next {
        right: 10px;
        &::before {
          content: '›';
        }
      }
    }
  }
`;

export const SmallTutorialContent = styled.div`
  color: #111827;
  font-size: 14px;
  padding: 10px 10px;
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;
