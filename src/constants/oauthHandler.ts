// Constants
const POPUP_WIDTH = 600;
const POPUP_HEIGHT = 600;
const POPUP_CHECK_INTERVAL = 500;
const BASE_URL = import.meta.env.VITE_BASE_URL
// URLs
export const BITBUCKET_OAUTH2_URL =
  'https://bitbucket.org/site/oauth2/authorize?client_id=aVJr7bcsrbJ83ZefDP&response_type=code';
export const GITHUB_OAUTH_URL = '/oauth/github/login';
export const GOOGLE_OAUTH_URL = '/oauth/google/login';
export const GITHUB_CONNECTOR_URL = '/api/oauth/github/connect';
export const GOOGLE_CONNECTOR_URL = '/api/oauth/google/connect';
export const GITLAB_OAUTH_URL = `${BASE_URL}/v1/gitlab/install`;
export const BITBUCKET_OAUTH_URL = `${BASE_URL}/v2/bitbucket/install`;
export const AZURE_DEVOPS_OAUTH_URL = `${BASE_URL}/v1/azure/install`;

// Types
type OAuthParams = Record<string, string>;

// Helper Functions
const centerPopup = (width: number, height: number) => {
  const left = (screen.width - width) / 2;
  const top = (screen.height - height) / 4;
  return { left, top };
};

const openPopup = (url: string, name: string, width: number, height: number) => {
  const { left, top } = centerPopup(width, height);
  return window.open(url, name, `resizable=yes, width=${width}, height=${height}, top=${top}, left=${left}`);
};

const handleRedirect = (url: string) => {
  window.location.href = url;
};

// Main Functions
const handleOAuthModal = (loginUrl: string, isDesktop: boolean): void => {
  if (!isDesktop) {
    handleRedirect(loginUrl);
    return;
  }

  const popup = openPopup(loginUrl, 'popup', POPUP_WIDTH, POPUP_HEIGHT);

  if (!popup || popup.closed || typeof popup.closed === 'undefined') {
    // Popup blocked, fallback to redirect
    handleRedirect(loginUrl);
    return;
  }

  const checkPopup = setInterval(() => {
    if (!popup || popup.closed || typeof popup.closed === 'undefined') {
      clearInterval(checkPopup);
      handleRedirect('/');
    }
  }, POPUP_CHECK_INTERVAL);
};

export const handleOauthSubmit = (params: OAuthParams, providerLoginUrl: string, isDesktop = true): void => {
  const searchParams = new URLSearchParams(window.location.search);
  const queryParams = new URLSearchParams(params);
  const CLIENT_ORIGIN = import.meta.env.VITE_BASE_URL;

  let loginUrl = `${CLIENT_ORIGIN}${providerLoginUrl}`;
  loginUrl += `?${searchParams}${queryParams.toString() ? `&${queryParams}` : ''}`;

  handleOAuthModal(loginUrl, isDesktop);
};

export const handleOauth2Submit = (loginUrl: string, isDesktop = true): void => handleOAuthModal(loginUrl, isDesktop);
