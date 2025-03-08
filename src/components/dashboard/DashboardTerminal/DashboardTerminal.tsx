import React from 'react';
import styled from 'styled-components';
import DocumentationCard from './DocumentationCard'; // Import the reusable component
import {
  getAPIDocStatus,
  getArchDocStatus,
  getDocStringForEntireRepositoryStatus,
  triggerAPIDoc,
  triggerArchDoc,
  triggerDocStringForEntireRepository,
} from '@app/api/docgen.api';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { GitAppUsageType, PlanType } from '@app/api/analytics.api';
import { useAppSelector } from '@app/hooks/reduxHooks';

const PremiumDocCard = styled(DocumentationCard)`
  /* Background gradient and subtle rounded corners */
  background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
  border: none;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  /* Shadow and hover effect */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  &:hover {
    transform: scale(1.02);
    box-shadow: 0 6px 30px rgba(0, 0, 0, 0.15);
  }

  /* Style the card header for a premium look */
  .ant-card-head {
    background-color: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);
    padding: 1rem;
  }

  .ant-card-head-title {
    color: #fff;
    font-size: 1.5rem;
    font-weight: bold;
  }

  /* Style the card body */
  .ant-card-body {
    background-color: rgba(255, 255, 255, 0.1);
    color: #fff;
    padding: 1.5rem;
  }

  /* Add a diagonal 'PREMIUM' badge */
  &::after {
    content: 'PREMIUM';
    position: absolute;
    top: 15px;
    right: -25px;
    background: rgba(0, 0, 0, 0.3);
    color: #fff;
    padding: 0px 20px;
    transform: rotate(45deg);
    font-weight: bold;
    letter-spacing: 1px;
    font-size: 0.5rem;
  }
`;

interface DashboardTerminalProps {

  repoDetails: GitAppUsageType;

}



export const DashboardTerminal: React.FC<DashboardTerminalProps> = ({ repoDetails }) => {
  const user = useAppSelector((state) => state.user.user);
  if (!user) return null;
  let shouldShowPremium = [PlanType.PREMIUM, PlanType.PRO].includes(repoDetails.plan_type);
  shouldShowPremium = shouldShowPremium || user.countRepoGen > 0;

  let maxFilesForFreeRepo = 3;
    if(repoDetails.plan_type === PlanType.FREE) {
      if(repoDetails.is_private) {
        maxFilesForFreeRepo = 3;
      }
      else {
        maxFilesForFreeRepo = 10;
      }
    }

  let additionalMessage = `(Max of ${maxFilesForFreeRepo} files can be documented for ${repoDetails.is_private?"'private' repo":"'public'"} repo)`;

  if(repoDetails.plan_type != PlanType.FREE) {
    additionalMessage = ``;
  } else if(user.countRepoGen > 0) {
    additionalMessage = `FullRepo Documentation limit: ${user.countRepoGen}`;
  }

  additionalMessage = `[${additionalMessage}]`


  return (
    <BaseRow gutter={[16, 16]}>
      <BaseCol span={24}>
        {!shouldShowPremium ? (
          <PremiumDocCard
            title="Generate Docstrings"
            docType="docstrings"
            docBackendFn={triggerDocStringForEntireRepository}
            docBackendFnStatus={getDocStringForEntireRepositoryStatus}
            requiresPremiumAccess={true}
            repoDetails={repoDetails}
            additionalMessage={additionalMessage}
          />
        ) : (
          <DocumentationCard
            title="Generate Docstrings"
            docType="docstrings"
            docBackendFn={triggerDocStringForEntireRepository}
            docBackendFnStatus={getDocStringForEntireRepositoryStatus}
            repoDetails={repoDetails}
            additionalMessage={additionalMessage}
          />
        )}
      </BaseCol>

      <BaseCol span={24}>
        <DocumentationCard
          title="Generate Architecture Documentation"
          docType="architecture"
          docBackendFn={triggerArchDoc}
          docBackendFnStatus={getArchDocStatus}
          repoDetails={repoDetails}
        />
      </BaseCol>
      <BaseCol span={24}>
        <DocumentationCard
          title="Generate API Documentation"
          docType="api"
          docBackendFn={triggerAPIDoc}
          docBackendFnStatus={getAPIDocStatus}
          repoDetails={repoDetails}
        />
      </BaseCol>

      {/* 
          <BaseCol>
            <DocumentationCard
              title="Generate API Documentation"
              docType="api"
              docBackendFn={triggerDocStringForEntireRepository}
              docBackendFnStatus={getDocStringForEntireRepositoryStatus}
            />
          </BaseCol>
        */}
    </BaseRow>
  );
};
