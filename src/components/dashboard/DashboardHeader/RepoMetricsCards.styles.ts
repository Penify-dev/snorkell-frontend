import styled from 'styled-components';
import { Card, Button, Typography } from 'antd';

const { Text, Title } = Typography;

// Theme constants for consistent styling
export const theme = {
  colors: {
    primary: '#1890ff',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    purple: '#722ed1',
    inactive: '#d9d9d9',
    textSecondary: 'rgba(0, 0, 0, 0.6)',
    textMuted: 'rgba(0, 0, 0, 0.45)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '20px',
  },
  borderRadius: {
    default: '10px',
    sm: '4px',
  },
  shadows: {
    card: '0 2px 8px rgba(0, 0, 0, 0.08)',
    cardHover: '0 4px 12px rgba(0, 0, 0, 0.12)',
  },
  transitions: {
    default: 'all 0.3s',
    fast: 'all 0.2s',
  },
};

// Map of language to color - common GitHub language colors
export const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  // Add more languages as needed
  default: '#8257e5'
};

// Card components
export const MetricCard = styled(Card)`
  height: 100%;
  border-radius: ${theme.borderRadius.default};
  box-shadow: ${theme.shadows.card};
  transition: ${theme.transitions.default};
  overflow: hidden;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${theme.shadows.cardHover};
  }

  .ant-card-body {
    padding: ${theme.spacing.lg};
  }
`;

export const NoAnalysisContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  height: 100%;
  padding: ${theme.spacing.lg} ${theme.spacing.sm};
`;

// Card element components
export const IconWrapper = styled.div`
  font-size: 32px;
  margin-bottom: ${theme.spacing.sm};
  display: flex;
  align-items: center;
  
  .anticon {
    opacity: 0.8;
  }
`;

export const RefreshButton = styled(Button)`
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  opacity: 0.6;
  transition: ${theme.transitions.fast};
  
  &:hover {
    opacity: 1;
  }
`;

export const MetricValue = styled(Title)`
  margin: 0 !important;
  line-height: 1.1 !important;
`;

export const MetricLabel = styled(Text)`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
  display: block;
  margin-bottom: ${theme.spacing.sm};
`;

export const AnalysisPlaceholder = styled(Text)`
  color: ${theme.colors.textMuted};
  font-size: 12px;
  margin-top: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.sm};
`;

// Language visualization components
export const LanguageBar = styled.div`
  display: flex;
  height: 8px;
  border-radius: ${theme.borderRadius.sm};
  overflow: hidden;
  margin-top: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
`;

export const LanguageSegment = styled.div<{ color: string; width: string }>`
  background-color: ${props => props.color};
  width: ${props => props.width};
  height: 100%;
`;

export const LanguageList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};
`;

export const LanguageItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const LanguageDot = styled.div<{ color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => props.color};
`;
