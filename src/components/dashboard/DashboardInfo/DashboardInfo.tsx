import React from 'react';
import { useTranslation } from 'react-i18next';
import { Carousel, Image, Progress } from 'antd';
import { StyledBaseModal } from './DashboardInfo.Styles';
import { featureList } from './DashboardInfoList/DashboardInfoList';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DashboardInfoProps {
  isModal?: boolean;
}

export const DashboardInfo: React.FC<DashboardInfoProps> = ({ isModal = true }) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(isModal);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<any>(null);
  localStorage.setItem('watchedOnce', 'true');

  const handleSlideChange = (prev: number, current: number) => {
    console.log("prev",prev, "next: ",current);
    setCurrentSlide(current);
  };

  const content = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Carousel
        ref={carouselRef}
        arrows={true}
        dots={true}
        infinite={true}
        beforeChange={handleSlideChange}
        className="feature-carousel"
      >
        {featureList.map((item, index) => (
          <motion.div
            className="content"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="title-section">
              <h3 className="feature-title">{item.title}</h3>
            </div>
            
            <div className="description-section">
              <div className="description" dangerouslySetInnerHTML={{ __html: item.description }} />
            </div>
            
            <div className="image-section">
              <Image src={item.image} alt={`${item.title} illustration`} />
            </div>
          </motion.div>
        ))}
      </Carousel>
    </motion.div>
  );

  if (!isModal) {
    return content;
  }

  return (
    <StyledBaseModal
      title={
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="modal-header"
        >
          {t('dashboard.welcomeTitle')}
          <Progress percent={((currentSlide+1) / (featureList.length)) * 100} showInfo={false} className="progress-bar" />
        </motion.div>
      }
      open={isModalOpen}
      footer={null}
      onCancel={() => setIsModalOpen(false)}
    >
      {content}
    </StyledBaseModal>
  );
};
