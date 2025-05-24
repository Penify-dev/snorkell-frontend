import Icon from '@ant-design/icons';
import { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon';

export const BitBucketOutlined = (props: Partial<CustomIconComponentProps>) => (
  <Icon
    component={() => (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 70 64" width="1em" height="1em">
        <path d="M69.9693 2.50373c.0524-.30806.0376-.62402-.0433-.92566-.081-.30164-.2261-.58163-.4252-.820272-.1991-.238642-.4473-.43014-.7272-.561023-.28-.1308834-.5847-.1979725-.893-.1965477H2.14051c-.31-.00458267-.61718.0601823-.89969.1896877C.958307.319421.707409.510484.505977.749509.304545.988533.15753 1.26965.0753912 1.57284c-.0821384.3032-.0973806.62104-.0446428.93089L9.63016 62.2026c.08033.5027.33477.9598.71764 1.2892.3828.3295.8689.5097 1.371.5082h46.6257c1.0549 0 1.941-.7489 2.1098-1.7974l9.515-59.69887ZM42.3314 42.4742H27.7108l-3.9453-20.9695h22.1103l-3.5444 20.9695Z" />
      </svg>
    )}
    {...props}
  />
);

export const AzureOutlined = (props: Partial<CustomIconComponentProps>) => (
  <Icon
    component={() => (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 64 64" width="1em" height="1em">
        <path d="M64 11.9863v38.912L48 64l-24.8-9.0286v8.9509L9.16114 45.5771l40.91886 3.2v-35.04L64 11.9863Zm-13.6411 1.9566L27.4011 0v9.14743L6.31771 15.3417 0 23.4514v18.4183l9.04229 3.9909V22.2583l41.31661-8.3154Z" />
        <defs>
          <linearGradient id="a" x1="32" x2="32" y1="63.7989" y2=".118856" gradientUnits="userSpaceOnUse">
            <stop />
            <stop offset=".16" />
            <stop offset=".53" />
            <stop offset=".82" />
            <stop offset="1" />
          </linearGradient>
        </defs>
      </svg>
    )}
    {...props}
  />
);

// Adding GitOutlined component for generic Git repositories
export const GitOutlined = (props: Partial<CustomIconComponentProps>) => (
  <Icon
    component={() => (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 92 92" width="1em" height="1em">
        <path d="M90.156 41.965 50.036 1.848a5.918 5.918 0 0 0-8.372 0l-8.328 8.332 10.566 10.566a7.03 7.03 0 0 1 7.23 1.684 7.034 7.034 0 0 1 1.669 7.277l10.187 10.184a7.028 7.028 0 0 1 7.278 1.672 7.04 7.04 0 0 1 0 9.957 7.05 7.05 0 0 1-9.965 0 7.044 7.044 0 0 1-1.528-7.66l-9.5-9.497V59.36a7.04 7.04 0 0 1 1.86 11.29 7.04 7.04 0 0 1-9.957 0 7.04 7.04 0 0 1 0-9.958 7.06 7.06 0 0 1 2.304-1.539V33.926a7.049 7.049 0 0 1-3.82-9.234L29.242 14.272 1.73 41.777a5.925 5.925 0 0 0 0 8.371L41.852 90.27a5.925 5.925 0 0 0 8.368 0l39.934-39.934a5.925 5.925 0 0 0 .002-8.371z" />
      </svg>
    )}
    {...props}
  />
);
