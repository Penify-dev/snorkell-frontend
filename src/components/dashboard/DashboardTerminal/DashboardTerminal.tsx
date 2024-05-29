import React from 'react';
import DocumentationCard from './DocumentationCard'; // Import the reusable component

export const DashboardTerminal: React.FC = () => {
  return (
    <>
      <DocumentationCard title="Generate Docstrings" docType="docstrings" />
      <DocumentationCard title="Generate Architecture Documentation" docType="architecture" />
      <DocumentationCard title="Generate API Documentation" docType="api" />
    </>
  );
};
