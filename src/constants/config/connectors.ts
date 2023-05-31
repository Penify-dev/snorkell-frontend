import { FC } from 'react';
import { ReactComponent as IntellijIcon } from '@app/assets/icons/intellij.svg';
import { ReactComponent as GoogleColoredIcon } from '@app/assets/icons/googlecolored.svg';
import { GithubIcon } from '@app/components/header/components/GithubButton/GitHubButton';

export type ConnectorColor = 'primary' | 'error' | 'secondary' | 'success';

interface ConfigConnector {
  id: number;
  name: string;
  title: string;
  color: ConnectorColor;
  Icon: FC;
}

export const connectors: ConfigConnector[] = [
  {
    id: 1,
    name: 'google',
    title: 'snorkell-dashboard.google',
    color: 'success',
    Icon: GoogleColoredIcon,
  },
  {
    id: 2,
    name: 'github',
    title: 'snorkell-dashboard.github',
    color: 'success',
    Icon: GithubIcon,
  },
  {
    id: 3,
    name: 'intellij',
    title: 'snorkell-dashboard.intellij',
    color: 'success',
    Icon: IntellijIcon,
  },
];
