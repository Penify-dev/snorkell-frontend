import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

interface BeforeAfterDocSliderProps {
  beforeCode: string;
  afterCode: string;
  beforeLabel?: string;
  afterLabel?: string;
}

const Container = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  margin: 20px 0;
  user-select: none;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #21252b;
  color: #abb2bf;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
  font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
`;

const Instructions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 11px;

  svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
  }
`;

const CodeContainer = styled.div`
  position: relative;
  height: 350px;
  background-color: #282c34;
`;

const CodePanel = styled.pre`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 16px;
  color: #abb2bf;
  font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  overflow: auto;
  background-color: #282c34;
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
  width: 2px;
  background-color: #61afef;
  left: var(--position);
  transform: translateX(-1px);
  z-index: 3;
  cursor: ew-resize;
  
  &:hover {
    width: 4px;
    transform: translateX(-2px);
  }

  &::after {
    content: '';
    position: absolute;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: #61afef;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.8;
  }

  &::before {
    content: '↔';
    position: absolute;
    font-size: 18px;
    color: white;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
  }
`;

const Label = styled.div<{ isRight?: boolean }>`
  position: absolute;
  top: 16px;
  ${props => props.isRight ? 'right: 16px;' : 'left: 16px;'}
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-family: system-ui, -apple-system, sans-serif;
  z-index: 4;
`;

const BeforeAfterDocSlider: React.FC<BeforeAfterDocSliderProps> = ({
  beforeCode,
  afterCode,
  beforeLabel = "Before Documentation",
  afterLabel = "After Documentation"
}) => {
  const [position, setPosition] = useState(50); // Default to middle (50%)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
        <span>Documentation Comparison</span>
        <Instructions>
          <svg viewBox="0 0 24 24">
            <path d="M6,8 L18,8 M6,12 L18,12 M6,16 L18,16" strokeWidth="2" stroke="currentColor" fill="none"/>
          </svg>
          Drag the slider to compare
        </Instructions>
      </Header>

      <CodeContainer>
        <AfterPanel>{afterCode}</AfterPanel>
        <BeforePanel style={{ '--position': `${position}%` } as React.CSSProperties}>
          {beforeCode}
        </BeforePanel>
        <DividerHandle 
          style={{ '--position': `${position}%` } as React.CSSProperties}
          onMouseDown={startDrag}
        />
        <Label>{beforeLabel}</Label>
        <Label isRight>{afterLabel}</Label>
      </CodeContainer>
    </Container>
  );
};

export default BeforeAfterDocSlider;
