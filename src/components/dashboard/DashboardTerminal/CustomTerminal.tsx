import React, { useEffect, useRef, useState } from 'react';
import {
  ClearOutlined, 
  CopyOutlined, 
  DownOutlined, 
  UpOutlined,
  CheckCircleFilled,
  CloseCircleFilled,
  InfoCircleFilled,
  WarningFilled,
  CodeFilled,
  LinkOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined
} from '@ant-design/icons';
import { Button, Tooltip, Typography, message } from 'antd';
import styled from 'styled-components';

export enum MessageType {
  INFO = 'info',
  ERROR = 'error',
  WARNING = 'warning',
  SUCCESS = 'success',
  SYSTEM = 'system',
  COMMAND = 'command',
  CODE = 'code',
  URL = 'url',
}

export interface TerminalMessage {
  content: string;
  type: MessageType;
  timestamp: Date;
  id: string;
}

interface CustomTerminalProps {
  messages: TerminalMessage[];
  title?: string;
  height?: string;
  onClear?: () => void;
}

// Update the TerminalWrapper styled component to use a string or undefined instead of a boolean
const TerminalWrapper = styled.div<{ height?: string; fullscreen?: string }>`
  font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
  background-color: #1e1e1e;
  border-radius: ${props => props.fullscreen === 'true' ? '0' : '8px'};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: ${props => props.fullscreen === 'true' ? '100vh' : props.height || '300px'};
  margin: ${props => props.fullscreen === 'true' ? '0' : '16px'};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 1px solid #333;
  position: ${props => props.fullscreen === 'true' ? 'fixed' : 'relative'};
  top: ${props => props.fullscreen === 'true' ? '0' : 'auto'};
  left: ${props => props.fullscreen === 'true' ? '0' : 'auto'};
  right: ${props => props.fullscreen === 'true' ? '0' : 'auto'};
  bottom: ${props => props.fullscreen === 'true' ? '0' : 'auto'};
  z-index: ${props => props.fullscreen === 'true' ? '9999' : 'auto'};
  width: ${props => props.fullscreen === 'true' ? '100%' : 'auto'};
`;

const TerminalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #2d2d2d;
  padding: 8px 16px;
  border-bottom: 1px solid #444;
`;

const TerminalTitle = styled(Typography.Text)`
  color: #e0e0e0;
  font-weight: 600;
  font-size: 14px;
`;

const HeaderButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const TerminalContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  color: #e0e0e0;
  font-size: 13px;
  line-height: 1.5;

  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #2d2d2d;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #555;
    border-radius: 3px;
  }
`;

const TerminalFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #2d2d2d;
  padding: 6px 16px;
  border-top: 1px solid #444;
  font-size: 12px;
  color: #888;
`;

const MessageRow = styled.div<{ type: MessageType }>`
  padding: 4px 0;
  display: flex;
  margin-bottom: 2px;
  border-left: 2px solid 
    ${props => {
      switch(props.type) {
        case MessageType.ERROR: return '#ff4d4f';
        case MessageType.WARNING: return '#faad14';
        case MessageType.SUCCESS: return '#52c41a';
        case MessageType.INFO: return '#1890ff';
        case MessageType.SYSTEM: return '#722ed1';
        case MessageType.COMMAND: return '#eb2f96';
        case MessageType.CODE: return '#13c2c2';
        // case MessageType.URL: return '#2f54eb';
        default: return 'transparent';
      }
    }};
  padding-left: 8px;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const MessageIcon = styled.span`
  margin-right: 8px;
  display: flex;
  align-items: center;
  color: ${props => props.color || 'inherit'};
`;

const MessageContent = styled.div<{ type: MessageType }>`
  flex: 1;
  white-space: pre-wrap;
  word-break: break-word;
  color: ${props => {
    switch(props.type) {
      case MessageType.ERROR: return '#ff7875';
      case MessageType.WARNING: return '#ffd666';
      case MessageType.SUCCESS: return '#95de64';
      case MessageType.SYSTEM: return '#d3adf7';
      case MessageType.COMMAND: return '#ffadd2';
      case MessageType.CODE: return '#87e8de';
      // case MessageType.URL: return '#2f54eb';
      default: return '#e0e0e0';
    }
  }};
  
  ${props => props.type === MessageType.CODE && `
    font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
    background-color: #2d2d2d;
    padding: 6px 8px;
    border-radius: 4px;
    margin-top: 4px;
    display: block;
  `}
`;

const MessageTimestamp = styled.span`
  color: #777;
  font-size: 11px;
  margin-left: 8px;
  flex-shrink: 0;
`;

const NoMessagesIndicator = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #777;
  font-style: italic;
`;

const CustomTerminal: React.FC<CustomTerminalProps> = ({
  messages,
  title = "Terminal",
  height,
  onClear
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (contentRef.current && isAutoScroll) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [messages, isAutoScroll]);

  // Add event listener for ESC key to exit full screen
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  const handleCopy = () => {
    const text = messages.map(msg => `[${msg.timestamp.toLocaleTimeString()}] [${msg.type.toUpperCase()}] ${msg.content}`).join('\n');
    navigator.clipboard.writeText(text)
      .then(() => message.success('Terminal content copied to clipboard'))
      .catch(() => message.error('Failed to copy terminal content'));
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
  };

  const toggleAutoScroll = () => {
    setIsAutoScroll(!isAutoScroll);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getMessageIcon = (type: MessageType) => {
    switch (type) {
      case MessageType.ERROR:
        return <CloseCircleFilled style={{ color: '#ff4d4f' }} />;
      case MessageType.WARNING:
        return <WarningFilled style={{ color: '#faad14' }} />;
      case MessageType.SUCCESS:
        return <CheckCircleFilled style={{ color: '#52c41a' }} />;
      case MessageType.INFO:
        return <InfoCircleFilled style={{ color: '#1890ff' }} />;
      case MessageType.SYSTEM:
        return <InfoCircleFilled style={{ color: '#722ed1' }} />;
      case MessageType.CODE:
        return <CodeFilled style={{ color: '#13c2c2' }} />;
      case MessageType.URL:
          return <LinkOutlined style={{ color: '#13c2c2' }} />;
      default:
        return <InfoCircleFilled style={{ color: '#1890ff' }} />;
    }
  };

  const formatTime = (date: Date) => {
    try {
        if(!date) return '';
        // Ensure date is a Date object
        // if date is a number, convert it to Date object
        if (typeof date === 'number') {
        date = new Date(date);
        }
        // if date is a string, convert it to Date object
        if (typeof date === 'string') {
        date = new Date(date);
        }
        if (isNaN(date.getTime())) return '';


        // Format the date to a readable string
        // Adjust the locale and options as needed

        return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
  };

  return (
    <TerminalWrapper height={height} fullscreen={isFullscreen ? 'true' : 'false'}>
      <TerminalHeader>
        <TerminalTitle>{title}</TerminalTitle>
        <HeaderButtons>
          <Tooltip title="Copy all content">
            <Button 
              type="text" 
              icon={<CopyOutlined />} 
              size="small" 
              onClick={handleCopy}
              style={{ color: '#e0e0e0' }}
            />
          </Tooltip>
          <Tooltip title={isAutoScroll ? 'Disable auto-scroll' : 'Enable auto-scroll'}>
            <Button 
              type="text" 
              icon={isAutoScroll ? <DownOutlined /> : <UpOutlined />} 
              size="small"
              onClick={toggleAutoScroll}
              style={{ color: isAutoScroll ? '#1890ff' : '#e0e0e0' }}
            />
          </Tooltip>
          <Tooltip title={isFullscreen ? 'Exit full screen' : 'Full screen mode'}>
            <Button 
              type="text" 
              icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />} 
              size="small"
              onClick={toggleFullscreen}
              style={{ color: '#e0e0e0' }}
            />
          </Tooltip>
          <Tooltip title="Clear terminal">
            <Button 
              type="text" 
              icon={<ClearOutlined />} 
              size="small"
              onClick={handleClear}
              style={{ color: '#e0e0e0' }}
            />
          </Tooltip>
        </HeaderButtons>
      </TerminalHeader>
      
      <TerminalContent ref={contentRef}>
        {messages.length > 0 ? (
          messages.map((msg, idx) => (
            <MessageRow key={idx} type={msg.type}>
              <MessageIcon>
                {getMessageIcon(msg.type)}
              </MessageIcon>
              <MessageContent type={msg.type} dangerouslySetInnerHTML={{ __html: msg.content }} />
              <MessageTimestamp>
                {formatTime(msg.timestamp)}
              </MessageTimestamp>
            </MessageRow>
          ))
        ) : (
          <NoMessagesIndicator>
            No terminal output yet.
          </NoMessagesIndicator>
        )}
      </TerminalContent>
      
      <TerminalFooter>
        <div>
          {messages.length} message{messages.length !== 1 ? 's' : ''}
        </div>
        <div>
          {isAutoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
        </div>
      </TerminalFooter>
    </TerminalWrapper>
  );
};

export default CustomTerminal;
