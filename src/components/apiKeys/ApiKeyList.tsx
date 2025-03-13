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
  const { isTablet } = useResponsive();
  
  // Animation variants for list items
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };
  
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
    >
      <BaseRow gutter={[16, 16]}>
        {apiKeys.map((apiKey) => (
          <BaseCol key={apiKey.id} xs={24} md={isTablet ? 12 : 24}>
            <motion.div variants={item}>
              <ApiKeyCard apiKey={apiKey} onUpdate={onUpdate} />
            </motion.div>
          </BaseCol>
        ))}
      </BaseRow>
    </motion.div>
  );
};
