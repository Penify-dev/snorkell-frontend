import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import { useTranslation } from 'react-i18next';
import { Carousel, Image } from 'antd';
import { StyledBaseModal } from './DashboardInfo.Styles';
import { featureList } from './DashboardInfoList/DashboardInfoList';
import { useState } from 'react';

/**
 * A React functional component that renders a modal with information about the dashboard.
 *
 * @returns {JSX.Element} - The rendered modal component.
 */
export const DashboardInfo: React.FC = () => {
  const { t } = useTranslation();

  const [isModalOpen, setIsModalOpen] = useState(true);
  localStorage.setItem('watchedOnce', 'true');

  return (
    <StyledBaseModal
      title={t('dashboard.welcomeTitle')}
      open={isModalOpen}
      footer={null}
      onCancel={() => setIsModalOpen(false)}
    >
      <>
        <Paragraph>{t('dashboard.welcomeDescStart')}</Paragraph>

        <Paragraph>
          If you haven't already installed our{' '}
          <a href="https://github.com/apps/penify-dev" target="_blank" rel="noopener noreferrer">
            {t('Github App')}
          </a>
          , now is a great time to start. Our app is packed with features that will make your life as a developer easier
          and more productive
        </Paragraph>
        <hr />
        <br></br>

        <Title level={4}>Features</Title>

        <Carousel arrows dots={false} infinite={false}>
          {featureList.map((item, index) => (
            <div key={index} className="content">
              <Title level={5}>{item.title}</Title>
              <div className="description" dangerouslySetInnerHTML={{ __html: item.description }} />
              <Image src={item.image} alt={`${item.title} illustration`} />
            </div>
          ))}
        </Carousel>
      </>
    </StyledBaseModal>
  );
};
