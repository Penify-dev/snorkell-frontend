import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css'; // Dark theme for code
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-ruby';
import 'prismjs/components/prism-rust';

interface BeforeAfterDocSliderProps {
  beforeCode: string;
  afterCode: string;
  beforeLabel?: string;
  afterLabel?: string;
  language?: string; // Language for syntax highlighting
}

const Container = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  margin: 20px 0;
  user-select: none;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #1e1e2e;
  color: #cdd6f4;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 13px;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, Monaco, monospace;
`;

const Instructions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  background-color: rgba(255, 255, 255, 0.05);
  padding: 4px 8px;
  border-radius: 4px;

  svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
  }
`;

const CodeContainer = styled.div`
  position: relative;
  height: 400px;
  background-color: #282c34;
`;

const CodePanel = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: auto;
  background-color: #282c34;
  
  /* Customize the scrollbar */
  &::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 5px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.25);
  }
  
  /* Style for the code block inside */
  pre {
    margin: 0;
    padding: 16px;
    min-height: 100%;
    font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, Monaco, monospace;
    font-size: 14px;
    line-height: 1.5;
    tab-size: 2;
  }
  
  code {
    font-family: inherit;
  }
`;

const BeforePanel = styled(CodePanel)`
  z-index: 2;
  clip-path: polygon(0 0, var(--position) 0, var(--position) 100%, 0 100%);
`;

const AfterPanel = styled(CodePanel)`
  z-index: 1;
`;

const DividerHandle = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: #89b4fa; /* Catppuccin blue */
  left: var(--position);
  transform: translateX(-2px);
  z-index: 3;
  cursor: ew-resize;
  
  &:hover {
    background-color: #cba6f7; /* Catppuccin lavender on hover */
  }

  &::after {
    content: '';
    position: absolute;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: #89b4fa;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.9;
    box-shadow: 0 0 10px 2px rgba(137, 180, 250, 0.3);
    transition: background-color 0.2s;
  }
  
  &:hover::after {
    background-color: #cba6f7;
  }

  &::before {
    content: '⟷';
    position: absolute;
    font-size: 18px;
    color: #1e1e2e;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -60%);
    z-index: 1;
  }
`;

const Label = styled.div<{ $isRight?: boolean }>`
  position: absolute;
  top: 16px;
  ${props => props.$isRight ? 'right: 16px;' : 'left: 16px;'}
  background-color: rgba(30, 30, 46, 0.85);
  color: #cdd6f4;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
  z-index: 4;
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`;

const LanguageTag = styled.div`
  position: absolute;
  bottom: 16px;
  right: 16px;
  background-color: rgba(30, 30, 46, 0.7);
  color: #cdd6f4;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  z-index: 4;
  backdrop-filter: blur(4px);
`;

// Helper function to detect language
const detectLanguage = (code: string): string => {
  // Simple detection based on common patterns
  if (code.includes('function') || code.includes('const') || code.includes('let') || code.includes('=>')) {
    return 'javascript';
  }
  if (code.includes('interface') || code.includes('type ') || code.includes(':') || code.includes('<T>')) {
    return 'typescript';
  }
  if (code.includes('import React') || code.includes('className=')) {
    return 'jsx';
  }
  if (code.includes('def ') || code.includes('import ') || code.includes('#')) {
    return 'python';
  }
  if (code.includes('public class') || code.includes('private') || code.includes('void')) {
    return 'java';
  }
  return 'javascript'; // Default
};

const BeforeAfterDocSlider: React.FC<BeforeAfterDocSliderProps> = ({
  beforeCode,
  afterCode,
  beforeLabel = "Before Documentation",
  afterLabel = "After Documentation",
  language
}) => {
  const [position, setPosition] = useState(50); // Default to middle (50%)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const detectedLanguage = language || detectLanguage(beforeCode);

  useEffect(() => {
    // Highlight the code when component mounts or code changes
    Prism.highlightAll();
  }, [beforeCode, afterCode]);

  const startDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDrag = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - containerRect.left, containerRect.width));
    const positionPercent = (x / containerRect.width) * 100;
    
    setPosition(positionPercent);
  };

  const endDrag = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDrag);
      window.addEventListener('mouseup', endDrag);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleDrag);
      window.removeEventListener('mouseup', endDrag);
    };
  }, [isDragging]);

  return (
    <Container ref={containerRef}>
      <Header>
        <span>Code Documentation Comparison</span>
        <Instructions>
          <svg viewBox="0 0 24 24">
            <path d="M6,8 L18,8 M6,12 L18,12 M6,16 L18,16" strokeWidth="2" stroke="currentColor" fill="none"/>
          </svg>
          Drag slider to compare
        </Instructions>
      </Header>

      <CodeContainer>
        <AfterPanel>
          <pre className={`language-${detectedLanguage}`}>
            <code>{afterCode}</code>
          </pre>
        </AfterPanel>
        
        <BeforePanel style={{ '--position': `${position}%` } as React.CSSProperties}>
          <pre className={`language-${detectedLanguage}`}>
            <code>{beforeCode}</code>
          </pre>
        </BeforePanel>
        
        <DividerHandle 
          style={{ '--position': `${position}%` } as React.CSSProperties}
          onMouseDown={startDrag}
        />
        
        <Label>{beforeLabel}</Label>
        <Label $isRight>{afterLabel}</Label>
        
        <LanguageTag>{detectedLanguage}</LanguageTag>
      </CodeContainer>
    </Container>
  );
};

export default BeforeAfterDocSlider;
