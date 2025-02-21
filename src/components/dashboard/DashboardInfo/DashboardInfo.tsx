import React from 'react';
import { useTranslation } from 'react-i18next';
import { Carousel, Image, Progress } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { StyledBaseModal } from './DashboardInfo.Styles';
import { featureList } from './DashboardInfoList/DashboardInfoList';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DashboardInfoProps {
  isModal?: boolean;
}

const CustomArrow = ({ 
  type, 
  onClick 
}: { 
  type: 'prev' | 'next';
  onClick?: React.MouseEventHandler<Element>;
}) => (
  <div
    className={`custom-arrow ${type}-arrow`}
    onClick={onClick}
    style={{
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      [type === 'prev' ? 'left' : 'right']: '10px',
      width: '40px',
      height: '40px',
      background: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 2,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 1)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
    }}
  >
    {type === 'prev' ? (
      <LeftOutlined style={{ fontSize: '16px', color: '#1890ff' }} />
    ) : (
      <RightOutlined style={{ fontSize: '16px', color: '#1890ff' }} />
    )}
  </div>
);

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
      transition={{ duration: 0.4 }}
    >
      <Carousel
        ref={carouselRef}
        arrows={true}
        dots={true}
        infinite={false}
        beforeChange={handleSlideChange}
        className="feature-carousel"
        prevArrow={<CustomArrow type="prev" />}
        nextArrow={<CustomArrow type="next" />}
      >
        {featureList.map((item, index) => (
          <motion.div
            className="content"
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div 
              className="title-section"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="feature-title">{item.title}</h3>
            </motion.div>
            
            <motion.div 
              className="description-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="description" dangerouslySetInnerHTML={{ __html: item.description }} />
            </motion.div>
            
            <motion.div 
              className="image-section"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Image 
                src={item.image} 
                alt={`${item.title} illustration`}
                preview={false}
              />
            </motion.div>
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
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="modal-header"
        >
          <div className="header-content">
            <h2>{t('dashboard.welcomeTitle')}</h2>
            <span className="progress-text">
              {currentSlide + 1} of {featureList.length}
            </span>
          </div>
          <Progress 
            percent={((currentSlide + 1) / featureList.length) * 100} 
            showInfo={false} 
            className="progress-bar"
            strokeColor="#1890ff"
            trailColor="#e5e7eb"
          />
        </motion.div>
      }
      open={isModalOpen}
      footer={null}
      onCancel={() => setIsModalOpen(false)}
      width={720}
    >
      {content}
    </StyledBaseModal>
  );
};
