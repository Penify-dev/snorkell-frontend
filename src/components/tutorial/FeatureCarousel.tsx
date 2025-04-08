import React, { useState, useEffect } from 'react';
import { Button, Typography, Space, Progress, Card } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import parse from 'html-react-parser';
import { useAppSelector } from '@app/hooks/reduxHooks';

const { Title, Paragraph } = Typography;

interface Feature {
  title: string;
  description: string;
  image: string;
}

interface FeatureCarouselProps {
  features: Feature[];
}

/**
 * A React functional component that renders a carousel of features.
 *
 * @param {Object} props - The properties for the FeatureCarousel component.
 * @param {Array<Object>} props.features - An array of feature objects to be displayed in the carousel.
 * @returns {React.ReactElement} A React element representing the carousel.
 */
export const FeatureCarousel: React.FC<FeatureCarouselProps> = ({ features }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const theme = useAppSelector((state) => state.theme.theme);
  const totalFeatures = features.length;
  
  /**
   * Advances the current index to the next item in a circular manner.
   *
   * @returns {void} - This function does not return any value.
   */
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalFeatures);
  };
  
  /**
   * Navigates to the previous item in a circular array of features.
   * If the current index is at the first position, it wraps around to the last position.
   *
   * @returns {void}
   */
  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? totalFeatures - 1 : prevIndex - 1));
  };
  
  // Auto-advance the carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 5000);
    
    return () => clearInterval(timer);
  }, []);
  
  const currentFeature = features[currentIndex];
  
  return (
    <div style={{ 
      width: '100%', 
      maxWidth: '100%', 
      overflow: 'hidden',
      margin: '0 auto'
    }}>
      <Title level={3} style={{ textAlign: 'center', marginBottom: '16px' }}>
        Welcome to Penify!
      </Title>
      
      <Paragraph style={{ textAlign: 'center', marginBottom: '24px' }}>
        Let us show you around our powerful features.
      </Paragraph>
      
      <Card 
        style={{ 
          backgroundColor: 'transparent', 
          border: `1px solid ${theme === 'dark' ? '#303030' : '#e6e6e6'}`,
          marginBottom: '16px',
          width: '100%'
        }}
      >
        <div style={{ position: 'relative' }}>
          <img 
            src={currentFeature.image} 
            alt={currentFeature.title.replace(/^\d+\.\s/, '')} 
            style={{ 
              width: '100%', 
              height: 'auto', 
              maxHeight: '280px',
              objectFit: 'contain',
              display: 'block',
              margin: '0 auto',
              borderRadius: '4px'
            }} 
          />
          
          <Button 
            type="primary" 
            shape="circle" 
            icon={<LeftOutlined />} 
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }} 
            style={{ 
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: 0.8,
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 2
            }} 
          />
          
          <Button 
            type="primary" 
            shape="circle" 
            icon={<RightOutlined />} 
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }} 
            style={{ 
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: 0.8,
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 2
            }} 
          />
        </div>
        
        <div style={{ padding: '20px 16px 0' }}>
          <Title level={4} style={{ marginBottom: '12px' }}>
            {currentFeature.title.replace(/^\d+\.\s/, '')}
          </Title>
          
          <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
            {parse(currentFeature.description)}
          </div>
        </div>
      </Card>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
        <Progress 
          percent={(currentIndex + 1) / totalFeatures * 100} 
          showInfo={false} 
          strokeWidth={4}
          style={{ width: '75%', margin: '0 10px' }}
        />
        <span style={{ fontSize: '14px', fontWeight: 500 }}>
          {currentIndex + 1} of {totalFeatures}
        </span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px', gap: '8px' }}>
        {features.map((_, index) => (
          <Button 
            key={index} 
            type={index === currentIndex ? 'primary' : 'default'} 
            size="small" 
            shape="circle"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(index);
            }}
            style={{ 
              margin: '0 2px', 
              minWidth: 'unset',
              width: '12px',
              height: '12px',
              padding: 0,
              opacity: index === currentIndex ? 1 : 0.6
            }} 
          />
        ))}
      </div>
    </div>
  );
};
