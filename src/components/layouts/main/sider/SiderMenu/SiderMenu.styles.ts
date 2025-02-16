import styled from 'styled-components';
import { BaseMenu } from '@app/components/common/BaseMenu/BaseMenu';

export const SidebarWrapper = styled.div`
  /* This is your outer sidebar container (blue background like your logo area). 
     Adjust the color or gradient to match your brand. */
  background: #0071e3;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  min-height: 100vh; /* ensure it spans the full viewport height */
  box-sizing: border-box;
`;

/* This container holds the actual menu with the neumorphic style */
export const NeoMenuContainer = styled.div`
  background: #e0e5ec; /* typical light gray for neumorphism */
  border-radius: 16px;
  box-shadow: 10px 10px 20px #bebebe, -10px -10px 20px #ffffff;
  padding: 1rem;
  width: 90%;
  max-width: 220px; /* set a max width if you like a fixed narrow sidebar */
`;

export const Menu = styled(BaseMenu)`
  background: transparent; /* we’re using the container’s background instead */
  border: none;

  /* Spacing and rounded corners for each item */
  .ant-menu-item,
  .ant-menu-submenu-title {
    border-radius: 12px;
    margin-bottom: 8px;
    transition: box-shadow 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    font-weight: 500;
    color: #555; /* typical text color in neumorphism */
    background: transparent;
  }

  /* Hover State: subtle inset shadow to mimic “pressed” effect */
  .ant-menu-item:hover,
  .ant-menu-submenu-title:hover {
    box-shadow: inset 2px 2px 5px #bebebe, inset -2px -2px 5px #ffffff;
    background-color: #e0e5ec;
    color: #222 !important;
  }

  /* Selected Item State: same pressed look, plus bolder text */
  .ant-menu-item-selected,
  .ant-menu-submenu-selected {
    box-shadow: inset 2px 2px 5px #bebebe, inset -2px -2px 5px #ffffff;
    background-color: #e0e5ec;
    color: #222 !important;
  }

  /* Remove the default highlighting bar on the right */
  .ant-menu-item::after {
    display: none;
  }

  /* Submenu arrow color */
  .ant-menu-submenu-arrow {
    color: #555;
  }

  /* Make sure anchors fill the item, and keep the text color consistent */
  a {
    width: 100%;
    display: block;
    color: inherit; /* Inherit from parent .ant-menu-item color */
    text-decoration: none;
  }

  a:hover {
    color: inherit; /* Keep hover color consistent */
  }
`;
