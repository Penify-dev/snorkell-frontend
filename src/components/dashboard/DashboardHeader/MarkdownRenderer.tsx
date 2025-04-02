import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styled from 'styled-components';
import { Typography, Divider } from 'antd';

const { Title, Paragraph, Text } = Typography;

interface MarkdownRendererProps {
  markdown: string;
}

const MarkdownContainer = styled.div`
  background-color: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  max-height: 60vh;
  overflow-y: auto;
`;

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ markdown }) => {
  return (
    <MarkdownContainer>
      <SyntaxHighlighter
        language="markdown"
        style={tomorrow}
        customStyle={{
          borderRadius: '6px',
          fontSize: '14px',
          lineHeight: '1.6',
          padding: '16px',
        }}
        showLineNumbers
      >
        {markdown}
      </SyntaxHighlighter>
    </MarkdownContainer>
  );
};

export default MarkdownRenderer;
