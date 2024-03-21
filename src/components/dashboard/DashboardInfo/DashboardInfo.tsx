import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useTheme } from 'styled-components';

export const DashboardInfo: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <BaseCard>
      <Title level={3}>{t('dashboard.welcomeTitle')}</Title>
      <Paragraph>
        {t('dashboard.welcomeDescStart')}
        <a href="https://github.com/apps/snorkell-ai" target="_blank" rel="noopener noreferrer">
          {t('dashboard.docGenLink')}.{' '}
        </a>
        {t('dashboard.welcomeDescEnd')}
      </Paragraph>

      <br />

      <Title level={4}>{t('dashboard.subtitle01')}</Title>

      <ul style={{ listStyle: 'none' }}>
        <li style={{ margin: '.5rem 0' }}>
          ✔ <strong>{t('dashboard.featureList.list01.title')}</strong>
          <span>{t('dashboard.featureList.list01.desc')}</span>
        </li>

        <li style={{ margin: '.5rem 0' }}>
          ✔ <strong>{t('dashboard.featureList.list02.title')}</strong>
          <span>{t('dashboard.featureList.list02.desc')}</span>
        </li>
      </ul>

      <br />

      <Title level={4}>{t('dashboard.subtitle02')}</Title>

      <ul style={{ listStyle: 'none' }}>
        <li style={{ margin: '.5rem 0' }}>
          <strong>{t('dashboard.helpList.list01.title')}</strong>
          <span>
            {t('dashboard.helpList.list01.descStart')}{' '}
            <span style={{ color: theme.primary8 }}>&quot;{t('dashboard.helpList.list01.element')}&quot; </span>
            {t('dashboard.helpList.list01.descEnd')}
          </span>
        </li>

        <li style={{ margin: '.5rem 0' }}>
          <strong>{t('dashboard.helpList.list02.title')}</strong>
          <span>
            {t('dashboard.helpList.list02.descStart')}{' '}
            <span style={{ color: theme.primary8 }}>{t('dashboard.helpList.list02.element')}</span>
            {t('dashboard.helpList.list02.descEnd')}
          </span>
        </li>
      </ul>

      <br />

      <Title level={4}>{t('dashboard.subtitle03')}</Title>

      <ul style={{ listStyle: 'none' }}>
        <li style={{ margin: '.5rem 0' }}>
          <span>
            {t('dashboard.referralList.list01Start')}
            $1
            {t('dashboard.referralList.list01End')}
          </span>
        </li>

        <li style={{ margin: '.5rem 0' }}>
          <span>
            {t('dashboard.referralList.list02Start')}
            <Link to="/redeem-coupon">{t('sidebar.coupons')}</Link>
            {t('dashboard.referralList.list02End')}
          </span>
        </li>
      </ul>
    </BaseCard>
  );
};
