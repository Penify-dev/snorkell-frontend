import React, { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Tooltip, Space } from 'antd';
import { PlayCircleOutlined, LoadingOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { LroJob, LroJobState, getLroJobLogs, getLroJobs, getMultipleLroJobStatus } from '@app/api/lro.api';
import { useParams } from 'react-router-dom';
import CustomTerminal, { MessageType, TerminalMessage } from '../dashboard/DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import { DocGenStatusReponse, terminateDocGen } from '@app/api/docgen.api';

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
  const handleTerminateJob = async (
    org_name: string,
    repo_name: string,
    doc_class: string,
    lro_job_id: string
  ): Promise<DocGenStatusReponse> => {
    // This is a placeholder - implement actual termination logic
    console.log(`Terminating job with ID: ${lro_job_id}`);
    const doc_gen_context_map: Record<string, string> = {
      "DiffDocGenContext": "diff",
      "DocAnalysisContext": "analysis",
      "RepoCodeDocGenContext": "repo",
      "ApiDocGenContext": "api",
      "RepoArchDocGenContext": "arch",
  }

  const doc_type = doc_gen_context_map[doc_class];

    
    
    // Add a message to the terminal
    const terminateMessage: TerminalMessage = {
      content: `Attempting to terminate job...`,
      type: MessageType.WARNING,
      timestamp: new Date(),
      id: uuidv4(),
      lroJobId: lro_job_id
    };
    
    setTerminalMessages(prev => [...prev, terminateMessage]);
    
    try{
      const response = await terminateDocGen(org_name, repo_name, doc_type, lro_job_id);
      const successMessage: TerminalMessage = {
        content: `Job termination requested. It may take a moment to complete.`,
        type: MessageType.SUCCESS,
        timestamp: new Date(),
        id: uuidv4(),
        lroJobId: lro_job_id
      };
      setTerminalMessages(prev => [...prev, successMessage]);
      fetchJobs()
      return response;
    }
    catch (error) {
      console.log('Error terminating job:', error);
      let errorMsg = error || 'Unknown error';
      if (errorMsg === 'LRO job is not in a cancellable state') {
        errorMsg = 'This job cannot be cancelled because it is not in a cancellable state.';
      }
      const errorMessage: TerminalMessage = {
        content: `Failed to terminate job: ${errorMsg}`,
        type: MessageType.ERROR,
        timestamp: new Date(),
        id: uuidv4(),
        lroJobId: lro_job_id
      };
      setTerminalMessages(prev => [...prev, errorMessage]);
      // throw error;
    }    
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
      render: (time: number, record: LroJob) => {
        // Check if time is greater than or equal to 24 hours (86400 seconds)
        if (time && time >= 86400) {
          // Update job state to TIMEOUT if it's not already FAILED, CANCELLED or TIMEOUT
          if (record.state === LroJobState.RUNNING || record.state === LroJobState.QUEUED || record.state === LroJobState.VALIDATING) {
            // This doesn't change the job in the backend, just updates the UI
            record.state = LroJobState.TIMEOUT;
            record.message = "Job automatically cancelled after 24 hours";
          }
          return (
            <Tooltip title="Job timed out after 24 hours">
              <Tag color="orange">{`>${time / 3600} hrs (Timed out)`}</Tag>
            </Tooltip>
          );
        }
        return time ? `${time} s` : 'N/A';
      },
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
