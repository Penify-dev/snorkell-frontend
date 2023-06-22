export const handleOauthSubmit = (provider: string, isDesktop = true) => {
  const callbackUrl = `${window.location.origin}/oauth/${provider}`;
  const loginMechanism: Record<string, string> = {
    google: `/api/google/login?next=${callbackUrl}`,
    github: `api/github/login?next=${callbackUrl}`,
  };

  const CLIENT_ORIGIN = window.location.origin + '/';
  const loginUrl: string = CLIENT_ORIGIN + loginMechanism[provider];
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
    if (popup?.window.location.href === CLIENT_ORIGIN) {
      popup.close();
      window.location.reload();
    }
    if (!popup || !popup.closed) return;
    clearInterval(checkPopup);
  }, 500);
};
