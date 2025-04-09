import React, { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Tooltip, Space } from 'antd';
import { PlayCircleOutlined, LoadingOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { LroJob, LroJobState, getLroJobLogs, getLroJobs, getMultipleLroJobStatus } from '@app/api/lro.api';
import { useParams } from 'react-router-dom';
import CustomTerminal, { MessageType, TerminalMessage } from '../dashboard/DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import { DocGenStatusReponse } from '@app/api/docgen.api';

const StyledCard = styled(Card)`
  border-radius: 0.625rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.05);
`;

export const LroJobsContent: React.FC = () => {
  const { repoName, orgName } = useParams();
  if (!repoName || !orgName) {
    throw new Error('Repository name and organization name are required');
  }
  const [jobs, setJobs] = useState<LroJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<LroJob | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  
  // Added state variables for terminal
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [percentageCompleted, setPercentageCompleted] = useState<number>(0);

  const fetchJobs = async () => {
    try {
      const data = await getLroJobs(orgName, repoName);
      // sort based on timeCreated in descending order
      data.sort((a, b) => new Date(b.timeCreated).getTime() - new Date(a.timeCreated).getTime());
      setJobs(data);
    } catch (error) {
      console.error('Failed to fetch LRO jobs:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const refreshRunningJobs = async () => {
    try {
      // Find jobs in running state
      const runningJobIds = jobs
        .filter(job => job.state === LroJobState.RUNNING || job.state === LroJobState.QUEUED || job.state === LroJobState.VALIDATING || job.state === LroJobState.START)
        .map(job => job.id)
        .filter((id): id is number => id !== null);
      
      // Only make API call if there are running jobs
      if (runningJobIds.length > 0) {
        const updatedJobs = await getMultipleLroJobStatus(runningJobIds);
        
        // Update only the running jobs in the state
        setJobs(prevJobs => prevJobs.map(job => {
          const updatedJob = updatedJobs.find(uj => uj.id === job.id);
          return updatedJob || job;
        }));
      }
    } catch (error) {
      console.error('Failed to refresh running LRO jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();

    // Refresh only running jobs every 30 seconds
    const intervalId = setInterval(() => {
      refreshRunningJobs();
    }, 30000);

    return () => clearInterval(intervalId);
  }, []);

  const handleOpenTerminal = async (job: LroJob) => {
    setSelectedJob(job);
    setIsModalVisible(true);
    
    // Initialize terminal with job information
    const initialMessage: TerminalMessage = {
      content: `Viewing logs for ${job.jobType} job #${job.id}`,
      type: MessageType.SYSTEM,
      timestamp: new Date(),
      id: uuidv4(),
      lroJobId: job.id?.toString(),
      percentageCompleted: job.progress || 0
    };
    
    setTerminalMessages([initialMessage]);

    const {logs: logs} = await getLroJobLogs(job.id || -1)
    for (const log of logs.split('\n')) {
      const [logType,ts, msg ] = log.split('::');
      const message: TerminalMessage = {
        content: msg,
        type: logType,
        timestamp: new Date(ts),
        id: uuidv4(),
        lroJobId: job.id?.toString()
      };
      setTerminalMessages(prev => [...prev, message]);
    }

    
  };

  // Close terminal modal
  const handleCloseTerminal = () => {
    setIsModalVisible(false);
    setSelectedJob(null);
  };
  
  // Clear terminal messages
  const handleClearTerminal = () => {
    setTerminalMessages([]);
  };
  
  // Handle job termination
  /**
   * Asynchronously handles the termination of a job for a specific document type in a given organization and repository.
   *
   * @param {string} org_name - The name of the organization.
   * @param {string} repo_name - The name of the repository within the organization.
   * @param {string} doc_type - The type of document associated with the job.
   * @param {string} lro_job_id - The ID of the long-running operation (LRO) job to terminate.
   * @returns {Promise<DocGenStatusReponse>} A promise that resolves with a status response indicating the termination result.
   *
   * @example
   * handleTerminateJob('myOrg', 'myRepo', 'myDocType', '12345')
   *   .then(response => {
   *     console.log(response);
   *   })
   *   .catch(error => {
   *     console.error(error);
   *   });
   */
  const handleTerminateJob = async (
    org_name: string,
    repo_name: string,
    doc_type: string,
    lro_job_id: string
  ): Promise<DocGenStatusReponse> => {
    // This is a placeholder - implement actual termination logic
    
    // Add a message to the terminal
    const terminateMessage: TerminalMessage = {
      content: `Attempting to terminate job...`,
      type: MessageType.WARNING,
      timestamp: new Date(),
      id: uuidv4(),
      lroJobId: lro_job_id
    };
    
    setTerminalMessages(prev => [...prev, terminateMessage]);
    
    // Mock response - replace with actual API call
    return Promise.resolve({ 
      percentage: 100,
      messages: ["TERMINATED"],
      lroJobId: lro_job_id
    });
  };

  const getStateTag = (state: LroJobState) => {
    const stateConfig = {
      [LroJobState.START]: { color: 'blue', label: 'Start' },
      [LroJobState.VALIDATING]: { color: 'processing', label: 'Validating' },
      [LroJobState.QUEUED]: { color: 'purple', label: 'Queued' },
      [LroJobState.RUNNING]: { color: 'geekblue', label: 'Running' },
      [LroJobState.COMPLETE]: { color: 'success', label: 'Complete' },
      [LroJobState.FAILED]: { color: 'error', label: 'Failed' },
      [LroJobState.CANCELLED]: { color: 'warning', label: 'Cancelled' },
      [LroJobState.TIMEOUT]: { color: 'orange', label: 'Timeout' },
    };

    const config = stateConfig[state];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a: LroJob, b: LroJob) => a.id - b.id,
    },
    {
      title: 'Job Type',
      dataIndex: 'jobType',
      key: 'jobType',
      width: 180,
      sorter: (a: LroJob, b: LroJob) => a.jobType.localeCompare(b.jobType),
    },
    {
      title: 'Status',
      dataIndex: 'state',
      key: 'state',
      width: 120,
      render: (state: LroJobState, record: LroJob) => (
        <Tooltip title={record.message || 'No additional information'}>
          {getStateTag(state)}
        </Tooltip>
      ),
      sorter: (a: LroJob, b: LroJob) => a.state.localeCompare(b.state),
    },
    {
      title: 'Created At',
      dataIndex: 'timeCreated',
      key: 'timeCreated',
      width: 180,
      // Format the date to a more readable format in Month/Day/Year Hour:Minute
      render: (date: string) => new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      sorter: (a: LroJob, b: LroJob) => new Date(a.timeCreated).getTime() - new Date(b.timeCreated).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Total Time',
      dataIndex: 'totalTime',
      key: 'totalTime',
      width: 80,
      render: (time: number) => time ? `${time} s` : 'N/A',
      sorter: (a: LroJob, b: LroJob) => (a.totalTime || 0) - (b.totalTime || 0),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      render: (_: any, record: LroJob) => (
        <Space>
          <Tooltip title="Check Logs">
            <Button
              type="primary"
              shape="circle"
              icon={
                record.state === LroJobState.RUNNING ? <LoadingOutlined /> : <PlayCircleOutlined />
              }
              size="small"
              onClick={() => handleOpenTerminal(record)}
              disabled={record.state === LroJobState.RUNNING}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <>
      <StyledCard>
        <Table
          dataSource={jobs}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          sortDirections={['ascend', 'descend']}
        />
      </StyledCard>

      {selectedJob && (
        <CustomTerminal
          messages={terminalMessages}
          title={`Job #${selectedJob.id}: ${selectedJob.jobType}`}
          onClear={handleClearTerminal}
          isModal={true}
          visible={isModalVisible}
          onClose={handleCloseTerminal}
          onTerminate={handleTerminateJob}
          isProcessing={isProcessing}
          percentageCompleted={percentageCompleted}
          terminalKey={selectedJob.jobType}
          jobId={selectedJob.id?.toString() || ''}
          orgName={orgName}
          repoName={repoName}
          statusCheckFn={(org_name, repo_name, doc_type, lro_job_id) => {
            // Mock status check function - implement with actual API
            return Promise.resolve({
              percentage: selectedJob.progress || 0,
              messages: [],
              lroJobId: lro_job_id
            });
          }}
          onStatusUpdate={(percentage) => {
            setPercentageCompleted(percentage);
          }}
        />
      )}
    </>
  );
};
