import GoogleColoredIcon from '@app/assets/icons/googleColored.svg';
import GithubOutlined from '@app/assets/icons/githubColored.svg';
import googleBackground from '@app/assets/images/google-background.jpg';
import githubBackground from '@app/assets/images/github-background.png';

export type ConnectorColor = 'primary' | 'error' | 'secondary' | 'success';

export interface ConfigConnector {
  id: number;
  name: string;
  title: string;
  color: ConnectorColor;
  Icon: string;
  image: string;
}

const connectors: ConfigConnector[] = [
  {
    id: 1,
    name: 'google',
    title: 'auth.login.googleTitle',
    color: 'success',
    Icon: GoogleColoredIcon,
    image: googleBackground,
  },
  {
    id: 2,
    name: 'github',
    title: 'auth.login.githubTitle',
    color: 'success',
    Icon: GithubOutlined,
    image: githubBackground,
  },
];

export const getAllConnectors = (): Promise<ConfigConnector[]> => {
  return new Promise((res) => {
    setTimeout(() => {
      res(connectors);
    }, 0);
  });
};
