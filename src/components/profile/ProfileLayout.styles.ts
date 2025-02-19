// ProfileLayout.styles.ts
import styled from 'styled-components';

/**
 * This container ensures the entire page has a black/gray gradient background,
 * giving a consistent "dark" theme behind your neumorphic cards.
 */
export const ProfileLayoutContainer = styled.div`
  /* Make the container fill the entire view height to show the gradient fully */
  min-height: 100vh;
  border-radius: 16px; /* Optional rounded corners */
  
  /* Black/gray gradient background */
  
  /* Optional subtle "noise" or pattern can be overlayed if you wish */
  /* background-image: url('/path/to/noise.png'); */

  /* Since everything is dark, let's ensure the default text is lighter */
  color: #eeeeee;

  /* If you want a default padding around the page content */
  padding: 1rem;

  /* Let children manage their own spacing, or you can do more here */
`;
