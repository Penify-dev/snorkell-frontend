import ReactGA from 'react-ga4';

interface Dict {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

const GA_MEASUREMENT_ID = 'G-EPMJ1PXMZH';
let isInitialized = false;

const initGA = () => {
  try {
    ReactGA.initialize(GA_MEASUREMENT_ID);
    isInitialized = true;
    console.log('Google Analytics initialized');
  } catch (err) {
    console.log('Error initializing Google Analytics', err);
  }
};

const ensureInit = () => {
  if (!isInitialized) {
    console.warn('Google Analytics not initialized. Initializing now.');
    initGA();
  }
};

export const trackGAEvent = (event_name: string, properties?: Dict) => {
  try {
    ensureInit();
    ReactGA.event(event_name, properties);
  } catch (err) {
    console.error('Error tracking event: ', err);
  }
};

export const trackGAPageView = (url: string) => {
  try {
    ensureInit();
    ReactGA.send({ hitType: 'pageview', page: url });
  } catch (err) {
    console.error('Error tracking page view: ', err);
  }
};

export const trackGAClicks = (event: MouseEvent) => {
  const target = event.target as HTMLElement;

  // check for anchor tags
  const anchor = target.closest('a');
  if (anchor instanceof HTMLAnchorElement) {
    const href = anchor.getAttribute('href');
    const linkText = anchor.textContent || 'Non-text link';
    trackGAEvent('link_click', {
      link_url: href,
      link_text: linkText,
    });
    return;
  }

  // check for buttons
  const btn = target.closest('button');
  if (btn instanceof HTMLButtonElement) {
    const btnText = btn.textContent || 'Non-text button';
    const btnAction = btn.type || 'button';
    trackGAEvent('button_click', {
      button_text: btnText,
      button_type: btnAction,
    });
    return;
  }
};
