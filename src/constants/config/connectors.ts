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
    name: 'protein',
    title: 'medical-dashboard.protein',
    color: 'success',
    Icon: GoogleColoredIcon,
  },
  {
    id: 2,
    name: 'fat',
    title: 'medical-dashboard.fat',
    color: 'success',
    Icon: GithubIcon,
  },
  {
    id: 3,
    name: 'bones',
    title: 'medical-dashboard.bones',
    color: 'success',
    Icon: IntellijIcon,
  },
];
