import { BaseModal } from '@app/components/common/BaseModal/BaseModal';
import styled from 'styled-components';

export const StyledBaseModal = styled(BaseModal)`
  background: #1a1a1a;
  border-radius: 20px;
  box-shadow: 20px 20px 60px #151515, -20px -20px 60px #1f1f1f;
  padding-bottom: 0px !important;
  

  .modal-header {
    padding: 20px;
    color: #ffffff;
    font-size: 24px;
    font-weight: 600;
  }

  .progress-bar {
    margin-top: 12px;
    .ant-progress-bg {
      background: linear-gradient(45deg, #2196f3, #1a237e);
    }
  }

  .intro-text {
    color: #e0e0e0;
    padding: 20px;
    background: #1d1d1d;
    border-radius: 12px;
    box-shadow: inset 5px 5px 10px #161616, inset -5px -5px 10px #242424;
    margin-bottom: 24px;
  }

  .github-app-link {
    margin-top: 12px;
    a {
      color: #2196f3;
      text-decoration: none;
      padding: 4px 8px;
      border-radius: 6px;
      background: #1d1d1d;
      box-shadow: 3px 3px 6px #161616, -3px -3px 6px #242424;
      transition: all 0.3s ease;

      &:hover {
        background: #2196f3;
        color: #ffffff;
      }
    }
  }

  .feature-carousel {
    padding: 24px 24px 5px 24px;
    background: #1d1d1d;
    border-radius: 16px;
    box-shadow: -18px 17px 16px #161616, inset -8px -8px 16px #161616;
    position: relative;

    .slick-arrow {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #1d1d1d;
      box-shadow: 5px 5px 10px #161616, -5px -5px 10px #242424;
      transition: all 0.3s ease;

      &:hover {
        background: #2196f3;
      }
    }

    .slick-dots {
      bottom: -30px;

      li {
        margin: 0 6px;
        
        button {
          width: 12px !important;
          height: 12px !important;
          border-radius: 50%;
          background: rgb(221, 233, 235) !important;
          transition: all 0.3s ease;

          &:before {
            display: none; // Remove default dot styling
          }
        }

        &.slick-active {
          button {
            width: 24px !important;
            border-radius: 6px;
            background: #1890ff !important;
          }
        }

        &:hover button {
          background: rgba(255, 255, 255, 0.5) !important;
        }
      }
    }

    :where(.css-dev-only-do-not-override-5ktdta).ant-carousel .slick-dots,
    .ant-carousel .slick-dots {
      bottom: -24px !important;
      
      li {
        margin: 0 4px !important;
        width: auto !important;
        height: auto !important;
        
        button {
          width: 6px !important;
          height: 6px !important;
          border-radius: 3px !important;
          background: #d1d5db !important;
          transition: all 0.3s ease !important;
          opacity: 1 !important;

          &:before {
            display: none !important;
          }
        }

        &.slick-active {
          width: auto !important;
          
          button {
            width: 20px !important;
            background: #1890ff !important;
          }
        }

        &:hover button {
          opacity: 0.8 !important;
        }
      }
    }

    .custom-arrow {
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    &:hover {
      .custom-arrow {
        opacity: 1;
      }
    }

    .content {
      padding: 0 40px; // Add padding to prevent content overlap with arrows
    }
  }

  .feature-title {
    color: #ffffff;
    font-size: 20px;
    margin-bottom: 16px;
    text-shadow: 2px 2px 4px #161616;
  }

  .description {
    color: #e0e0e0;
    font-size: 16px;
    line-height: 1.6;
    margin-bottom: 24px;
  }

  .image-container {
    padding: 16px;
    background: #1d1d1d;
    border-radius: 12px;
    box-shadow: inset 5px 5px 10px #161616, inset -5px -5px 10px #242424;

    .ant-image {
      width: 100%;
      .ant-image-img {
        max-height: 285px;
        border-radius: 8px;
        object-fit: contain;
      }
    }
  }
`;
