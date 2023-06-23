export const handleOauthSubmit = (params: Record<string, string>, providerLoginUrl: string, isDesktop = true) => {
  const searchParams = new URLSearchParams(window.location.search);
  const queryParams = new URLSearchParams(params);
  const CLIENT_ORIGIN = window.location.origin;
  let loginUrl = `${CLIENT_ORIGIN}${providerLoginUrl}`;
  if (searchParams) {
    loginUrl = `${loginUrl}?${searchParams}`;
  }

  if (queryParams) {
    loginUrl = `${loginUrl}&${queryParams}`;
  }

  console.log('loginUrl', loginUrl);
  if (!isDesktop) {
    window.location.href = loginUrl;
    return;
  }

  const popupWinWidth = 600;
  const popupWinHeight = 600;
  const left = (screen.width - popupWinWidth) / 2;
  const top = (screen.height - popupWinHeight) / 4;
  const popup = window.open(
    loginUrl,
    'popup',
    'resizable=yes, width=' + popupWinWidth + ', height=' + popupWinHeight + ', top=' + top + ', left=' + left,
  );
  if (!popup || popup.closed || typeof popup.closed == 'undefined') {
    //POPUP BLOCKED
    window.location.href = loginUrl;
  }
  const checkPopup = setInterval(() => {
    console.log('synan ', popup?.window.location.href, CLIENT_ORIGIN);
    if (popup?.window.location.href === CLIENT_ORIGIN + '/') {
      popup.close();
      window.location.href = '/';
    }
    if (!popup || !popup.closed) return;
    clearInterval(checkPopup);
  }, 500);
};

export const GITHUB_OAUTH_URL = '/api/oauth/github/login';
export const GITHUB_CONNECTOR_URL = '/api/oauth/github/connect';
export const GOOGLE_CONNECTOR_URL = '/api/oauth/google/connect';
export const GOOGLE_OAUTH_URL = '/api/oauth/google/login';
