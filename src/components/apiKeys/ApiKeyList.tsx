import React from 'react';
import { BaseRow } from '../common/BaseRow/BaseRow';
import { BaseCol } from '../common/BaseCol/BaseCol';
import { ApiKeyCard } from './ApiKeyCard';
import { ApiTableRow } from '@app/api/apiToken.api';
import { useResponsive } from '@app/hooks/useResponsive';
import { motion } from 'framer-motion';

interface ApiKeyListProps {
  apiKeys: ApiTableRow[];
  onUpdate: () => void;
}

export const ApiKeyList: React.FC<ApiKeyListProps> = ({ apiKeys, onUpdate }) => {
  const { isTablet, isDesktop } = useResponsive();
  
  // Animation variants for list items
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.3 } 
    }
  };
  
  // Determine column width based on responsive state
  const getColumnWidth = () => {
    if (isDesktop) return 8; // 3 cards per row
    if (isTablet) return 12; // 2 cards per row
    return 24; // 1 card per row on mobile
  };
  
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
    >
      <BaseRow gutter={[16, 16]}>
        {apiKeys.map((apiKey) => (
          <BaseCol key={apiKey.id} xs={24} md={getColumnWidth()}>
            <motion.div variants={item}>
              <ApiKeyCard apiKey={apiKey} onUpdate={onUpdate} />
            </motion.div>
          </BaseCol>
        ))}
      </BaseRow>
    </motion.div>
  );
};
