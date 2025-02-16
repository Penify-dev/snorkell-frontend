import styled from 'styled-components';
import { Layout } from 'antd';

export const LayoutMaster = styled(Layout)`
  /* A subtle gradient background or any color you prefer */
  background: linear-gradient(to right, #f7f9fc, #e2eaf3);
  min-height: 100vh;

  /* If you want a more pronounced gradient, try something like:
     background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
   */
`;

export const LayoutMain = styled(Layout)`
  background: transparent; /* Inherit from LayoutMaster’s gradient */
  padding: 1rem;
  overflow: auto;
  
  /* Add a subtle shadow to help the content area appear lifted */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  margin: 1rem;
  
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  
  /* For smaller devices, reduce padding for better responsiveness */
  @media (max-width: 768px) {
    margin: 0.5rem;
    padding: 0.5rem;
  }
`;

export const HeaderWrapper = styled.div`
  /* Keep some spacing under the header if needed (especially if user not verified) */
  margin-bottom: 24px;
`;

export const ContentWrapper = styled.div`
  /* This wraps your main Outlet content */
  background: #fff; /* White card-like area */
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  /* For smaller devices */
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const NavWrapper = styled.nav`
  /* If you have extra navs under the header */
  margin: 1rem 0;
  background: #ffffffaa;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  
  /* Subtle shadow */
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
`;
