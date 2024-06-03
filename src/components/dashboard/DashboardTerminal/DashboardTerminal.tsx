import React from 'react';
import DocumentationCard from './DocumentationCard'; // Import the reusable component
import {
  getArchDocStatus,
  getDocStringForEntireRepositoryStatus,
  triggerArchDoc,
  triggerDocStringForEntireRepository,
} from '@app/api/docgen.api';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';

export const DashboardTerminal: React.FC = () => {
  return (
    <BaseRow gutter={[16, 16]}>
      <BaseCol span={24}>
        <DocumentationCard
          title="Generate Docstrings"
          docType="docstrings"
          docBackendFn={triggerDocStringForEntireRepository}
          docBackendFnStatus={getDocStringForEntireRepositoryStatus}
        />
      </BaseCol>

      <BaseCol span={24}>
        <DocumentationCard
          title="Generate Architecture Documentation"
          docType="architecture"
          docBackendFn={triggerArchDoc}
          docBackendFnStatus={getArchDocStatus}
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
