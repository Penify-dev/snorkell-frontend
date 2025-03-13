import { BaseCard } from "@app/components/common/BaseCard/BaseCard";
import { media } from "@app/utils/utils";
import { Modal } from "antd";
import { styled } from "styled-components";

export const StyledBaseCard = styled(BaseCard)`
  .ant-card-body {
    padding: 1.25rem;

    @media only screen and (${media('sm')}) {
      padding: 1.5rem;
    }

    @media only screen and (${media('md')}) {
      padding: 1.75rem;
    }

    @media only screen and (${media('xl')}) {
      padding: 2.25rem;
    }
  }
`;

/**
 * Styled Modal for a clean “premium” feel:
 * - Gradient header
 * - White body with subtle text
 * - Centered icon and text
 * - Button row in footer
 */
export const StyledModal = styled(Modal)`
  width: auto !important;
  max-width: 600px;
  
  .ant-modal-content {
    border-radius: 12px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }

  /* Header with gradient background */
  .ant-modal-header {
    background: linear-gradient(45deg, #4a90e2, #5ac8fa);
    border-bottom: none;
    padding: 24px;
  }

  .ant-modal-title {
    color: #fff;
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
  }

  /* Close icon in the header */
  .ant-modal-close-x {
    line-height: 1;
    color: #fff;
    font-size: 16px;
  }

  /* Body styling */
  .ant-modal-body {
    color: #444;
    font-size: 1rem;
    padding: 24px;
    text-align: center;
  }

  /* Footer with button layout */
  .ant-modal-footer {
    border-top: none;
    padding: 16px 24px;
    background: #fafafa;
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* Button styling */
  .ant-modal-footer button {
    border-radius: 6px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 8px;
  }
  
  @media (max-width: 576px) {
    max-width: 95%;
    
    .ant-modal-footer {
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }
  }
`;