import { FC } from 'react';
import { ReactComponent as IntellijIcon } from '@app/assets/icons/intellij.svg';
import { ReactComponent as GoogleColoredIcon } from '@app/assets/icons/googlecolored.svg';
import { ReactComponent as GithubOutlined } from '@app/assets/icons/customgithub.svg';
import googleBackground from '@app/assets/images/google-background.jpg';
import githubBackground from '@app/assets/images/github-background.png';
import intellijBackground from '@app/assets/images/intellij-background.png';

export type ConnectorColor = 'primary' | 'error' | 'secondary' | 'success';

export interface ConfigConnector {
  id: number;
  name: string;
  title: string;
  color: ConnectorColor;
  Icon: FC;
  image: string;
}

export const connectors: ConfigConnector[] = [
  {
    id: 1,
    name: 'google',
    title: 'snorkell-dashboard.google',
    color: 'success',
    Icon: GoogleColoredIcon,
    image: googleBackground,
  },
  {
    id: 2,
    name: 'github',
    title: 'snorkell-dashboard.github',
    color: 'success',
    Icon: GithubOutlined,
    image: githubBackground,
  },
  {
    id: 3,
    name: 'intellij',
    title: 'snorkell-dashboard.intellij',
    color: 'success',
    Icon: IntellijIcon,
    image: intellijBackground,
  },
];

export const getConnectors = (): Promise<ConfigConnector[]> => {
  return new Promise((res) => {
    setTimeout(() => {
      res(connectors);
    }, 0);
  });
};
