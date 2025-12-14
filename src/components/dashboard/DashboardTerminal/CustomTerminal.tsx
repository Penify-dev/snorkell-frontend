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
  FullscreenExitOutlined,
  CloseOutlined,
  BugOutlined,
  StopOutlined,
  BorderlessTableOutlined
} from '@ant-design/icons';
import { Button, Tooltip, Typography, message, Modal } from 'antd';
import styled from 'styled-components';
import { DocGenStatusReponse } from '@app/api/docgen.api';
import { v4 as uuidv4 } from 'uuid';
import { AnalysisReport, getGitApp } from '@app/api/git.api';
import { LroJobState } from '@app/api/lro.api';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

// Register the language
SyntaxHighlighter.registerLanguage('json', json);

export enum MessageType {
  INFO = 'info',
  ERROR = 'error',
  WARNING = 'warning',
  SUCCESS = 'success',
  SYSTEM = 'system',
  START = 'start',
  COMMAND = 'command',
  JSON = 'json',
  CODE = 'code',
  URL = 'url',
  DEBUG = 'debug',
  FAILED = 'failed',
  TERMINATED = 'terminated',
  COMPLETE = 'complete',
  TIMEOUT = 'timeout',
}

export interface TerminalMessage {
  content: string;
  type: MessageType;
  jobState?: LroJobState;
  timestamp: Date;
  id: string;
  lroJobId?: string;
  percentageCompleted?: number;
}

interface CustomTerminalProps {
  messages: TerminalMessage[];
  title?: string;
  height?: string;
  onClear?: () => void;
  isModal?: boolean;
  visible?: boolean;
  onClose?: () => void;
  onTerminate: (
    lro_job_id: string
  ) => Promise<Record<string, string>>;
  isProcessing?: boolean; // New prop to determine if a process is running
  percentageCompleted?: number; // Add percentageCompleted prop with default of 0
  terminalKey: string; // key prop for React
  jobId: string; // jobId prop for React
  orgName: string; // orgName prop for React
  repoName: string; // repoName prop for React
  vendor: string; // vendor prop for React
  statusCheckFn: (
    org_name: string,
    repo_name: string,
    vendor: string,
    doc_type: string,
    lro_job_id: string
  ) => Promise<DocGenStatusReponse>;
  onStatusUpdate?: (percentage: number, response?: AnalysisReport, currentStatus?: MessageType) => void; // New prop to handle status updates
  onFullscreenChange?: (isFullscreen: boolean) => void; // New prop to notify fullscreen changes
}

// Update the TerminalWrapper styled component to handle modal mode
const TerminalWrapper = styled.div<{ height?: string; fullscreen?: string; $isModal?: string; visible?: string }>`
  font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
  background-color: #1e1e1e;
  border-radius: ${props => props.fullscreen === 'true' ? '0' : '8px'};
  overflow: hidden;
  display: ${props => props.$isModal === 'true' && props.visible !== 'true' ? 'none' : 'flex'};
  flex-direction: column;
  height: ${props => {
    if (props.fullscreen === 'true') return '100vh';
    if (props.$isModal === 'true') return props.height || '500px';
    return props.height || '300px';
  }};
  margin: ${props => props.fullscreen === 'true' ? '0' : props.$isModal === 'true' ? '0' : '16px'};
  box-shadow: ${props => props.$isModal === 'true' ? '0 4px 25px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(0, 0, 0, 0.15)'};
  border: 1px solid #333;
  position: ${props => {
    if (props.fullscreen === 'true' && props.$isModal === 'true') return 'relative';
    if (props.fullscreen === 'true') return 'fixed';
    if (props.$isModal === 'true') return 'fixed';
    return 'relative';
  }};
  top: ${props => {
    if (props.fullscreen === 'true' && props.$isModal === 'true') return 'auto';
    if (props.fullscreen === 'true') return '0';
    if (props.$isModal === 'true') return '50%';
    return 'auto';
  }};
  left: ${props => {
    if (props.fullscreen === 'true' && props.$isModal === 'true') return 'auto';
    if (props.fullscreen === 'true') return '0';
    if (props.$isModal === 'true') return '50%';
    return 'auto';
  }};
  right: ${props => props.fullscreen === 'true' && props.$isModal !== 'true' ? '0' : 'auto'};
  bottom: ${props => props.fullscreen === 'true' && props.$isModal !== 'true' ? '0' : 'auto'};
  z-index: ${props => {
    if (props.fullscreen === 'true') return '9999';
    if (props.$isModal === 'true') return '1000';
    return 'auto';
  }};
  width: ${props => {
    if (props.fullscreen === 'true') return '100%';
    if (props.$isModal === 'true' && props.fullscreen !== 'true') return '800px';
    return 'auto';
  }};
  transform: ${props => props.$isModal === 'true' && props.fullscreen !== 'true' ? 'translate(-50%, -50%)' : 'none'};
  max-height: ${props => props.$isModal === 'true' && props.fullscreen !== 'true' ? '90vh' : 'none'};
  max-width: ${props => props.$isModal === 'true' && props.fullscreen !== 'true' ? '90vw' : 'none'};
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

const ProgressIndicator = styled.div<{ $percentage: number }>`
  height: 2px;
  background-color: #1890ff;
  position: absolute;
  bottom: 0;
  left: 0;
  width: ${props => `${props.$percentage}%`};
  transition: width 0.3s ease;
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
        case MessageType.DEBUG: return '#8c8c8c';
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
      case MessageType.DEBUG: return '#a6a6a6';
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

const AnimatedDots = styled.span`
  @keyframes dotAnimation {
    0% { content: '.'; }
    25% { content: '..'; }
    50% { content: '...'; }
    75% { content: '....'; }
    100% { content: '.....'; }
  }
  
  &::after {
    content: '.';
    animation: dotAnimation 1.5s infinite;
    display: inline-block;
  }
`;

const CustomTerminal: React.FC<CustomTerminalProps> = ({
  messages,
  title = "Terminal",
  height,
  onClear,
  isModal = false,
  visible = true,
  onClose,
  onTerminate,
  terminalKey,
  jobId,
  orgName,
  repoName,
  vendor,
  statusCheckFn,
  onStatusUpdate,
  onFullscreenChange,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [localMessages, setLocalMessages] = useState<TerminalMessage[]>(messages);
  const [localPercentage, setLocalPercentage] = useState<number>(0);
  const [localIsProcessing, setLocalIsProcessing] = useState<boolean>(true);

  
  // Use a ref to store the latest messages to avoid closure issues
  const messagesRef = useRef<TerminalMessage[]>(messages);
  const jobIdRef = useRef<string>(jobId);
  const onStatusUpdateRef = useRef<CustomTerminalProps['onStatusUpdate']>(onStatusUpdate);
  const statusCheckFnRef = useRef<CustomTerminalProps['statusCheckFn']>(statusCheckFn);

  // Update the ref when messages change
  useEffect(() => {
    messagesRef.current = messages;
    setLocalMessages(messages);
  }, [messages]);

  useEffect(() => {
    onStatusUpdateRef.current = onStatusUpdate;
  }, [onStatusUpdate]);

  useEffect(() => {
    statusCheckFnRef.current = statusCheckFn;
  }, [statusCheckFn]);


  // Status polling logic
  const failedStatusCountRef = useRef(0);
  useEffect(() => {
    jobIdRef.current = jobId;
    failedStatusCountRef.current = 0;

    if (!jobId || !statusCheckFnRef.current) {
      setLocalIsProcessing(false);
      return;
    }

    setLocalIsProcessing(true);
    const intervalId = setInterval(async () => {
      const latestMessages = messagesRef.current;
      if (latestMessages.length > 0) {
        const lastType = latestMessages[latestMessages.length - 1]?.type;
        if (
          lastType &&
          [MessageType.COMPLETE, MessageType.TERMINATED, MessageType.FAILED, MessageType.TIMEOUT].includes(lastType)
        ) {
          setLocalIsProcessing(false);
          clearInterval(intervalId);
          return;
        }
      }

      try {
        const response: DocGenStatusReponse = await statusCheckFnRef.current(
          orgName,
          repoName,
          vendor,
          terminalKey,
          jobId,
        );

        const nextPercentage = response.percentage || 0;
        setLocalPercentage(nextPercentage);
        onStatusUpdateRef.current?.(nextPercentage, undefined);

        if (response.messages && Array.isArray(response.messages)) {
          for (const message of response.messages) {
            const trimmed = message.trim();
            const isTerminalState = ['CANCELLED', 'COMPLETE', 'TIMEOUT', 'TERMINATED', 'FAILED'].includes(trimmed);

            if (!isTerminalState) {
              parseAndAddMessage(message);
              continue;
            }

            const type =
              trimmed === 'COMPLETE'
                ? MessageType.COMPLETE
                : trimmed === 'FAILED'
                  ? MessageType.FAILED
                  : trimmed === 'TIMEOUT'
                    ? MessageType.TIMEOUT
                    : MessageType.TERMINATED;

            addMessage(trimmed === 'CANCELLED' ? 'Cancelled' : trimmed, type);

            setLocalIsProcessing(false);
            clearInterval(intervalId);

            try {
              const gitData = await getGitApp(orgName, repoName, vendor);
              onStatusUpdateRef.current?.(100, gitData?.gitAppAdvancedMeta?.analysisReport, type);
            } catch (err) {
              console.error('Error fetching repo data after completion:', err);
              onStatusUpdateRef.current?.(100, undefined, type);
            }
            return;
          }
        }
      } catch (error) {
        console.error('Error checking status:', error);
        addMessage(`Error checking status: ${error}`, MessageType.ERROR);
        failedStatusCountRef.current += 1;
        if (failedStatusCountRef.current >= 5) {
          addMessage('Failed to check status after multiple attempts.', MessageType.FAILED);
          setLocalIsProcessing(false);
          clearInterval(intervalId);
        }
      }
    }, 3000);

    return () => {
      clearInterval(intervalId);
    };
  }, [jobId, orgName, repoName, vendor, terminalKey]);

  // Function to format JSON with syntax highlighting
  const formatJson = (jsonString: string): string => {
    try {
      const parsedJson = JSON.parse(jsonString);
      const formattedJson = JSON.stringify(parsedJson, null, 2);
      
      // Create a styled HTML representation of the JSON
      const highlighted = `<div class="syntax-highlight json">${formattedJson}</div>`;
      return highlighted;
    } catch (error) {
      console.error('Error formatting JSON:', error);
      return `<pre>${jsonString}</pre>`;
    }
  };

  const parseTimestamp = (timestamp: string): Date => {
    // Attempt to parse the timestamp string directly
    const date = new Date(timestamp);
    
    // If the date is invalid, return current date
    if (isNaN(date.getTime())) {
      console.error('Invalid timestamp format:', timestamp);
      return new Date();
    }
    
    return date;
  }

  // Parse messages from the status response
  const parseAndAddMessage = (message: string) => {
    // Skip empty messages
    if (!message || message.trim() === '') return;
    
    // Parse message format: "TYPE::TIMESTAMP::MESSAGE"
    const parts = message.split('::');
    
    // If we have at least 3 parts, we have a properly formatted message
    if (parts.length >= 3) {
      const messageType = parts[0];
      const timestamp = parseTimestamp(parts[1]); // Parse the timestamp from the second part
      const contentList = parts.slice(2).join('::').split('\n');
    
      for (let content of contentList) {
        if( !content || content.trim() === '') continue; // Skip empty lines
      
        // Determine message type
        let type = MessageType.INFO;
        
        switch (messageType) {
          case 'ERROR':
            type = MessageType.ERROR;
            break;
          case 'WARNING':
            type = MessageType.WARNING;
            break;
          case 'INFO':
            type = MessageType.INFO;
            break;
          case 'SUCCESS':
            type = MessageType.SUCCESS;
            break;
          case 'DEBUG':
            type = MessageType.DEBUG;
            break;
          case 'COMMAND':
            type = MessageType.COMMAND;
            break;
          case 'JSON':
            try {
              // Parse JSON to validate and then stringify for formatting
              const jsonContent = JSON.parse(content);
              // Instead of just adding <pre> tags, create a message with special JSON formatting
              addJsonMessage(jsonContent);
              return; // Return early as we're handling this message separately
            } catch (error) {
              console.error('Error parsing JSON:', error);
              content = `<pre>${content}</pre>`;
              type = MessageType.INFO;
            }
            break;
          case 'URL':
            // Make URLs clickable with HTML links
            const urlRegex = /(https?:\/\/[^\s]+)/g;
            content = content.replace(urlRegex, (url) => `<a href="${url}" target="_blank">${url}</a>`);
            type = MessageType.URL;
            break;
          default:
            type = MessageType.INFO;
        }
        
        addMessage(content, type, timestamp);
      }
    } else {
      // If the message doesn't match the expected format, add it as-is

      addMessage(message, MessageType.INFO);
    }
  };

  // Add a specialized JSON message with syntax highlighting
  const addJsonMessage = (jsonData: any, timestamp: Date = new Date()) => {
    const formattedJson = JSON.stringify(jsonData, null, 2);
    
    // Create a message with React component for rendering instead of HTML string
    const newMessage: TerminalMessage = {
      content: formattedJson, // Store raw formatted JSON
      type: MessageType.JSON,
      timestamp,
      id: uuidv4(),
      lroJobId: jobIdRef.current,
      percentageCompleted: localPercentage,
    };
    
    setLocalMessages(prev => [...prev, newMessage]);
    
    // Save to local storage with key including repo info
    const storageKey = `terminalMessages-${orgName}/${repoName}-${terminalKey}`;
    try {
      const updatedMessages = [...messagesRef.current, newMessage];
      localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
      
      // Also update the ref
      messagesRef.current = updatedMessages;
    } catch (error) {
      console.error('Error saving messages to local storage:', error);
    }
  };

  // Add a message to the local messages state
  const addMessage = (content: string, type: MessageType = MessageType.INFO, timestamp: Date = new Date()) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp,
      id: uuidv4(),
      lroJobId: jobIdRef.current,
      percentageCompleted: localPercentage
    };
    
    setLocalMessages(prev => [...prev, newMessage]);
    
    // Save to local storage with key including repo info
    const storageKey = `terminalMessages-${orgName}/${repoName}-${terminalKey}`;
    try {
      const updatedMessages = [...messagesRef.current, newMessage];
      localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
      
      // Also update the ref
      messagesRef.current = updatedMessages;
    } catch (error) {
      console.error('Error saving messages to local storage:', error);
    }
  };

  useEffect(() => {
    if (contentRef.current && isAutoScroll) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [localMessages, isAutoScroll]);

  // Add event listener for ESC key to exit full screen or close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
          if (onFullscreenChange) {
            onFullscreenChange(false);
          }
        } else if (isModal && onClose) {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, isModal, onClose, onFullscreenChange]);

  const handleCopy = () => {
    const text = localMessages.map(msg => `[${formatTime(msg.timestamp)}] [${msg.type.toUpperCase()}] ${msg.content}`).join('\n');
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
    const newFullscreenState = !isFullscreen;
    setIsFullscreen(newFullscreenState);
    if (onFullscreenChange) {
      onFullscreenChange(newFullscreenState);
    }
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
      case MessageType.COMMAND:
        return <CodeFilled style={{ color: '#eb2f96' }} />;
        case MessageType.JSON:
          return <BorderlessTableOutlined style={{ color: '#A5B68D' }} />;
      case MessageType.CODE:
        return <CodeFilled style={{ color: '#13c2c2' }} />;
      case MessageType.URL:
          return <LinkOutlined style={{ color: '#13c2c2' }} />;
      case MessageType.DEBUG:
        return <BugOutlined style={{ color: '#8c8c8c' }} />;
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

  // Add a backdrop click handler for modal mode
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (isModal && onClose && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Function to determine if a message is just dots for animation
  const isDotsOnlyMessage = (content: string) => {
    if (!content) return false;
    return /^\.+$/.test(content.trim());
  };

  const shouldShowMessage = (content: string, messages: TerminalMessage[], idx: number) => {
    // Check if the message is a dots-only message
    const isDotsOnly = isDotsOnlyMessage(content);


    // Check if the message is the last one in the array
    const isLastMessage = idx === messages.length - 1;

    // Show dots-only message only if it's the last one
    return !isDotsOnly || (isDotsOnly && isLastMessage);
  }

  // Show confirmation dialog before terminating a job
  const handleTerminate = () => {
    Modal.confirm({
      title: 'Terminate Process',
      content: 'Are you sure you want to stop this process? This action cannot be undone.',
      okText: 'Yes, Stop Process',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        if (jobIdRef.current) {
          await onTerminate(jobIdRef.current);
        }
      }
    });
  };

  return (
    <>
      {isModal && visible ? (
        <div 
          onClick={handleBackdropClick}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            zIndex: 999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div style={{ width: '80%', maxWidth: '800px' }}>
            <TerminalWrapper 
              height={height} 
              fullscreen={isFullscreen ? 'true' : 'false'}
              $isModal={isModal ? 'true' : 'false'}
              visible={visible ? 'true' : 'false'}
              onClick={(e) => e.stopPropagation()} // Prevent backdrop click when clicking on terminal
            >
              <TerminalHeader>
                <TerminalTitle>
                  {title} {localPercentage > 0 ? `(${localPercentage}%)` : ''}
                </TerminalTitle>
                <HeaderButtons>
                  {/* Force Stop Button - Only show when a process is running and onTerminate is provided */}
                  {localIsProcessing && localMessages.length > 0 && (
                    <Tooltip title="Force stop process">
                      <Button 
                        type="text" 
                        icon={<StopOutlined />} 
                        size="small" 
                        onClick={handleTerminate}
                        style={{ color: '#ff4d4f' }}
                      />
                    </Tooltip>
                  )}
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
                  {isModal && onClose && (
                    <Tooltip title="Close">
                      <Button 
                        type="text" 
                        icon={<CloseOutlined />} 
                        size="small"
                        onClick={onClose}
                        style={{ color: '#e0e0e0' }}
                      />
                    </Tooltip>
                  )}
                </HeaderButtons>
              </TerminalHeader>
              
              {localPercentage > 0 && (
                <ProgressIndicator $percentage={localPercentage} />
              )}
              
              <TerminalContent ref={contentRef}>
                {localMessages.length > 0 ? (
                  localMessages.map((msg, idx) => (
                    shouldShowMessage(msg.content, localMessages, idx) &&
                    <MessageRow key={idx} type={msg.type}>
                      <MessageIcon>
                        {getMessageIcon(msg.type)}
                      </MessageIcon>
                      {isDotsOnlyMessage(msg.content) ? (
                        <MessageContent type={msg.type}>
                          Processing<AnimatedDots/>
                        </MessageContent>
                      ) : msg.type === MessageType.JSON ? (
                        <MessageContent type={msg.type}>
                          <SyntaxHighlighter
                            language="json"
                            style={atomOneDark}
                            customStyle={{
                              background: 'transparent',
                              margin: 0,
                              padding: '6px 0',
                              borderRadius: '4px'
                            }}
                          >
                            {msg.content}
                          </SyntaxHighlighter>
                        </MessageContent>
                      ) : (
                        <MessageContent type={msg.type} dangerouslySetInnerHTML={{ __html: msg.content }} />
                      )}
                      <MessageTimestamp>
                        {formatTime(msg.timestamp)}
                      </MessageTimestamp>
                    </MessageRow>
                  ))
                ) : (
                  <NoMessagesIndicator>
                    Welcome to &apos;{title}&apos; terminal!<br />
                  </NoMessagesIndicator>
                )}
              </TerminalContent>
              
              <TerminalFooter>
                <div>
                  {localMessages.length} message{localMessages.length !== 1 ? 's' : ''}
                </div>
                <div>
                  {isAutoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
                </div>
              </TerminalFooter>
            </TerminalWrapper>
          </div>
        </div>
      ) : (
        <TerminalWrapper 
          height={height} 
          fullscreen={isFullscreen ? 'true' : 'false'}
          $isModal={isModal ? 'true' : 'false'}
          visible={visible ? 'true' : 'false'}
        >
          <TerminalHeader>
            <TerminalTitle>
              {title} {localPercentage > 0 ? `(${localPercentage}%)` : ''}
            </TerminalTitle>
            <HeaderButtons>
              {/* Force Stop Button - Only show when a process is running and onTerminate is provided */}
              {localIsProcessing && localMessages.length > 0 && (
                <Tooltip title="Force stop process">
                  <Button 
                    type="text" 
                    icon={<StopOutlined />} 
                    size="small" 
                    onClick={handleTerminate}
                    style={{ color: '#ff4d4f' }}
                  />
                </Tooltip>
              )}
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
              {isModal && onClose && (
                <Tooltip title="Close">
                  <Button 
                    type="text" 
                    icon={<CloseOutlined />} 
                    size="small"
                    onClick={onClose}
                    style={{ color: '#e0e0e0' }}
                  />
                </Tooltip>
              )}
            </HeaderButtons>
          </TerminalHeader>
          
          {localPercentage > 0 && (
            <ProgressIndicator $percentage={localPercentage} />
          )}
          
          <TerminalContent ref={contentRef}>
            {localMessages.length > 0 ? (
              localMessages.map((msg, idx) => (
                shouldShowMessage(msg.content, localMessages, idx) &&
                <MessageRow key={idx} type={msg.type}>
                  <MessageIcon>
                    {getMessageIcon(msg.type)}
                  </MessageIcon>
                  {isDotsOnlyMessage(msg.content) ? (
                    <MessageContent type={msg.type}>
                      Processing<AnimatedDots/>
                    </MessageContent>
                  ) : msg.type === MessageType.JSON ? (
                    <MessageContent type={msg.type}>
                      <SyntaxHighlighter
                        language="json"
                        style={atomOneDark}
                        customStyle={{
                          background: 'transparent',
                          margin: 0,
                          padding: '6px 0',
                          borderRadius: '4px'
                        }}
                      >
                        {msg.content}
                      </SyntaxHighlighter>
                    </MessageContent>
                  ) : (
                    <MessageContent type={msg.type} dangerouslySetInnerHTML={{ __html: msg.content }} />
                  )}
                  <MessageTimestamp>
                    {formatTime(msg.timestamp)}
                  </MessageTimestamp>
                </MessageRow>
              ))
            ) : (
              <NoMessagesIndicator>
                Welcome to &apos;{title}&apos; terminal!<br />
              </NoMessagesIndicator>
            )}
          </TerminalContent>
          
          <TerminalFooter>
            <div>
              {localMessages.length} message{localMessages.length !== 1 ? 's' : ''}
            </div>
            <div>
              {isAutoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
            </div>
          </TerminalFooter>
        </TerminalWrapper>
      )}
    </>
  );
};

export default CustomTerminal;
