// ApiKeyTable.styles.ts (example filename)
import styled from 'styled-components';

export const ActionRowContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center; /* center in the column */
  gap: 1rem; /* space between buttons */
  padding: 0.5rem 1rem;
  border-radius: 8px;

  /* Eye-catching gradient for the action area */
  background: linear-gradient(135deg, #7e7e81, #595b5d);

  /* Optional subtle shadow for a “raised” look */
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);

  /* A small vertical divider between activate/deactivate and delete */
  .divider {
    width: 1px;
    height: 24px;
    background-color: rgba(255, 255, 255, 0.5);
  }

  /* Style the buttons to match the gradient background */
  .action-btn {
    color: #fff;
    border: none;
    transition: background-color 0.2s, color 0.2s;

    &:hover {
      background-color: rgba(255, 255, 255, 0.15);
      color: #fff;
    }

    /* For “danger” or “delete” buttons, you might want a slight
       variation in color or an icon. (Example: a red accent.)
    */
    &.delete-btn {
      background-color: rgba(255, 0, 0, 0.2);
      &:hover {
        background-color: rgba(255, 0, 0, 0.3);
      }
    }
  }
`;
