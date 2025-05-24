import styled, { css } from 'styled-components';

export const RepoSectionContainer = styled.div`
  margin: 0 0 8px 0;
  padding: 0;
`;

export const RepoHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  margin: 0 10px 8px;
  background-color: rgba(56, 189, 248, 0.1);
  border-left: 3px solid #38BDF8;
  overflow: hidden;
`;

export const RepoIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #1f2937;
  margin-right: 12px;
  flex-shrink: 0;
  
  svg {
    font-size: 16px;
    color: #38BDF8;
  }
`;

export const RepoInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const RepoName = styled.div`
  font-weight: 500;
  font-size: 13px;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RepoOrg = styled.div`
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RepoNavContainer = styled.div`
  margin: 0 10px;
`;

export const RepoNavItem = styled.div<{ isActive?: boolean }>`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  color: #e2e8f0;
  border-radius: 6px;
  margin-bottom: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 13px;
  height: 36px;
  line-height: 20px;
  
  ${props => props.isActive && css`
    background-color: rgba(56, 189, 248, 0.15);
    font-weight: 500;
    color: white;
    
    svg {
      color: #38BDF8;
    }
    
    &:hover {
      background-color: rgba(56, 189, 248, 0.2);
    }
  `}
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }
  
  svg {
    font-size: 16px;
    margin-right: 8px;
  }
`;
