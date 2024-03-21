import { BaseTabs } from '@app/components/common/BaseTabs/BaseTabs';
import { TabsProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { DashboardTerminal } from '../DashboardTerminal/DashboardTerminal';
import { DashboardChart } from '../DashboardChart/DashboardChart';

export const DashboardTabs: React.FC = () => {
  const { t } = useTranslation();

  const items: TabsProps['items'] = [
    {
      key: '1',
      label: t('dashboard.tabs.docGenerator'),
      children: <DashboardTerminal />,
    },
    {
      key: '2',
      label: t('dashboard.tabs.usageChart'),
      children: <DashboardChart />,
    },
  ];

  return <BaseTabs defaultActiveKey="1" tabPosition="top" items={items}></BaseTabs>;
};
