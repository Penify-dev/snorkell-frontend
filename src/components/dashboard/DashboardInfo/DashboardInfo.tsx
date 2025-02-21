import { useTranslation } from 'react-i18next';
import { Carousel, Image, Progress } from 'antd';
import { StyledBaseModal } from './DashboardInfo.Styles';
import { featureList } from './DashboardInfoList/DashboardInfoList';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export const DashboardInfo: React.FC = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<any>(null);

  const handleSlideChange = (current: number, next: number) => {
    console.log("slide-chanet to ",current, "next: ",next);
    if(current < next){
    setCurrentSlide(current+1);
    }
    else{
      setCurrentSlide(current-1);
    }
  };

  return (
    <StyledBaseModal
      title={
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="modal-header"
        >
          {t('dashboard.welcomeTitle')}
          <Progress percent={((currentSlide + 1) / (featureList.length)) * 100} showInfo={false} className="progress-bar" />
        </motion.div>
      }
      open={isModalOpen}
      footer={null}
      onCancel={() => setIsModalOpen(false)}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >

        <Carousel
          ref={carouselRef}
          arrows
          dots={true}
          infinite={false}
          beforeChange={handleSlideChange}
          className="feature-carousel"
        >
          {featureList.map((item, index) => (
            <motion.div
              className="content"
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="feature-title">{item.title}</h3>
              <div className="description" dangerouslySetInnerHTML={{ __html: item.description }} />
                <Image src={item.image} alt={`${item.title} illustration`} />
            </motion.div>
          ))}
        </Carousel>
      </motion.div>
    </StyledBaseModal>
  );
};
