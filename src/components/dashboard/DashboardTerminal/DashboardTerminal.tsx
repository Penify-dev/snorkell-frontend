import React from 'react';
import DocumentationCard from './DocumentationCard'; // Import the reusable component
import { getArchDocStatus, getDocStringForEntireRepositoryStatus, triggerArchDoc, triggerDocStringForEntireRepository } from '@app/api/docgen.api';

export const DashboardTerminal: React.FC = () => {
  return (
    <>
      <DocumentationCard
        title="Generate Docstrings"
        docType="docstrings"
        docBackendFn={triggerDocStringForEntireRepository}
        docBackendFnStatus={getDocStringForEntireRepositoryStatus}
      />
      <DocumentationCard
        title="Generate Architecture Documentation"
        docType="architecture"
        docBackendFn={triggerArchDoc}
        docBackendFnStatus={getArchDocStatus}
      />
      {/* <DocumentationCard
        title="Generate API Documentation"
        docType="api"
        docBackendFn={triggerDocStringForEntireRepository}
        docBackendFnStatus={getDocStringForEntireRepositoryStatus}
      /> */}
    </>
  );
};
