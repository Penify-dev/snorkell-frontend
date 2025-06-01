import mixpanel from 'mixpanel-browser';

interface UserModel {
  id: number;
  firstName: string;
  lastName: string;
  email?: {
    name: string
  };
  githubLoginId?: string;
  googleLoginId?: string
}

interface Dict {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

const MIXPANEL_TOKEN = '3cc6dbdcb34ee3957202eda8395b58aa';

let isInitialized = false;

const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

const initMixPanel = () => {
  if (isLocalhost) {
    console.log('Mixpanel disabled on localhost');
    return;
  }

  try {
    mixpanel.init(MIXPANEL_TOKEN, {
      track_pageview: false,
      persistence: 'localStorage',
      ignore_dnt: true,
    });

    isInitialized = true;

    console.log('Mixpanel initialized');
  } catch (err) {
    console.log('Error initializing Mixpanel', err);
  }
};

const ensureInit = () => {
  if (isLocalhost) return;
  if (!isInitialized) {
    console.warn('Mixpanel not initialized. Initializing now.');
    initMixPanel();
  }
};

const createUserProperties = (user?: UserModel | null) => {
  if (!user) return {};

  return {
    distinct_id: user.email?.name ?? user.id,
    user_id: user.id,
    user_email: user.email?.name,
    user_fullName: `${user.firstName} ${user.lastName}`,
    github_id: user.githubLoginId,
    google_id: user.googleLoginId
  }
}

/**
 * Tracks an event with optional properties and user information.
 *
 * This function checks if the environment is localhost and skips tracking if true.
 * It ensures that the tracking system is initialized, combines provided properties
 * with user-specific properties, and then sends the event to Mixpanel.
 * If any error occurs during this process, it logs an error message.
 */
export const trackEvent = (event_name: string, properties?: Dict, user?: UserModel | null) => {
  
  if (isLocalhost) return;
  try {
    ensureInit();
    const eventProperties = {
      ...properties,
      ...createUserProperties(user),
    }
    mixpanel.track(event_name, eventProperties);
  } catch (err) {
    console.error('Error tracking event: ', err);
  }
};

export const trackPageView = (url: string, user: UserModel | null) => {
  if (isLocalhost) return;
  try {
    ensureInit();
    const properties = {
      url,
      ...createUserProperties(user)
    }
    mixpanel.track('page_view', properties);
  } catch (err) {
    console.error('Error tracking page view: ', err);
  }
};

export const trackClicks = (event: MouseEvent, user: UserModel | null) => {
  if (isLocalhost) return;
  const target = event.target as HTMLElement;

  // check for anchor tags
  const anchor = target.closest('a');
  if (anchor instanceof HTMLAnchorElement) {
    const href = anchor.getAttribute('href');
    const linkText = anchor.textContent || 'Non-text link';
    trackEvent('Link Clicked', {
      destination: href,
      linkText: linkText,
      ...createUserProperties(user)
    });
    return;
  }

  // check for buttons
  const btn = target.closest('button');
  if (btn instanceof HTMLButtonElement) {
    const btnText = btn.textContent || 'Non-text button';
    const btnAction = btn.type || 'button';
    trackEvent('Button Clicked', {
      btnText,
      btnAction,
      ...createUserProperties(user)
    });
    return;
  }
};
