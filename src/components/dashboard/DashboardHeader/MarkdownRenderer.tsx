import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styled from 'styled-components';
import { Typography, Divider, Tabs } from 'antd';

const { Title, Paragraph, Text } = Typography;
const { TabPane } = Tabs;

interface MarkdownRendererProps {
  markdown: string;
}

const MarkdownContainer = styled.div`
  background-color: #ffffff;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  max-height: 60vh;
  overflow-y: auto;

  h1, h2, h3, h4, h5, h6 {
    margin-top: 1.5em;
    margin-bottom: 0.5em;
  }
  
  h1 {
    font-size: 2em;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #eaecef;
  }
  
  h2 {
    font-size: 1.5em;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #eaecef;
  }
  
  p {
    margin-bottom: 16px;
    line-height: 1.6;
  }
  
  ul, ol {
    padding-left: 2em;
    margin-bottom: 16px;
  }
  
  li {
    margin-bottom: 0.25em;
  }
  
  blockquote {
    padding: 0 1em;
    color: #6a737d;
    border-left: 0.25em solid #dfe2e5;
    margin-bottom: 16px;
  }
  
  pre {
    padding: 16px;
    overflow: auto;
    font-size: 85%;
    line-height: 1.45;
    background-color: #f6f8fa;
    border-radius: 6px;
    margin-bottom: 16px;
  }
  
  code {
    padding: 0.2em 0.4em;
    margin: 0;
    font-size: 85%;
    background-color: rgba(27, 31, 35, 0.05);
    border-radius: 3px;
  }
  
  pre code {
    background-color: transparent;
    padding: 0;
  }
  
  table {
    border-collapse: collapse;
    width: 100%;
    margin-bottom: 16px;
  }
  
  table th, table td {
    padding: 6px 13px;
    border: 1px solid #dfe2e5;
  }
  
  table tr {
    background-color: #fff;
    border-top: 1px solid #c6cbd1;
  }
  
  table tr:nth-child(2n) {
    background-color: #f6f8fa;
  }
  
  img {
    max-width: 100%;
    box-sizing: content-box;
  }
`;

const RawContainer = styled.div`
  background-color: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  max-height: 60vh;
  overflow-y: auto;
`;

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ markdown }) => {
  const [activeTab, setActiveTab] = useState<string>('rendered');

  return (
    <div>
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Rendered" key="rendered">
          <MarkdownContainer>
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={tomorrow}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                }
              }}
            >
              {markdown}
            </ReactMarkdown>
          </MarkdownContainer>
        </TabPane>
        <TabPane tab="Raw Markdown" key="raw">
          <RawContainer>
            <SyntaxHighlighter
              language="markdown"
              style={tomorrow}
              customStyle={{
                borderRadius: '6px',
                fontSize: '14px',
                lineHeight: '1.6',
              }}
              showLineNumbers
            >
              {markdown}
            </SyntaxHighlighter>
          </RawContainer>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default MarkdownRenderer;
